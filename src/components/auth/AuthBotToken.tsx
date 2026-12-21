import {
  memo, useState,
} from '../../lib/teact/teact';
import { getActions, withGlobal } from '../../global';

import type { GlobalState } from '../../global/types';

import useLastCallback from '../../hooks/useLastCallback';
import { BOT_TOKEN_STORAGE_KEY } from '../../util/botApiPolling';

import Button from '../ui/Button';
import InputText from '../ui/InputText';
import Loading from '../ui/Loading';

type StateProps = {
  auth: GlobalState['auth'];
};

// BotFather token format: `<bot-id>:<35-char secret>`, e.g. `123456789:AAE...`
const BOT_TOKEN_PATTERN = /^\d+:[A-Za-z0-9_-]{30,}$/;

const AuthBotToken = ({
  auth,
}: StateProps) => {
  const {
    setAuthBotToken,
    clearAuthErrorKey,
  } = getActions();

  const {
    state, isLoading: authIsLoading, errorKey, errorCode,
  } = auth;

  const [botToken, setBotToken] = useState('');
  const [localError, setLocalError] = useState<string | undefined>();

  const token = botToken.trim();
  const canSubmit = BOT_TOKEN_PATTERN.test(token);

  const handleTokenChange = useLastCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (errorKey) {
      clearAuthErrorKey();
    }
    setLocalError(undefined);
    setBotToken(e.target.value.trim());
  });

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (authIsLoading) {
      return;
    }

    if (!canSubmit) {
      setLocalError('Invalid bot token. It should look like 123456789:AAE... — copy it from @BotFather.');
      return;
    }

    // Kept on this device only, so the Bot API inbox polling can run after
    // login (bot sessions cannot fetch dialogs/history over MTProto).
    localStorage.setItem(BOT_TOKEN_STORAGE_KEY, token);
    setAuthBotToken({ botToken: token });
  }

  const isAuthReady = state === 'authorizationStateWaitBotToken';
  const serverError = errorCode === 'BOT_TOKEN_INVALID' || errorCode === 'ACCESS_TOKEN_INVALID'
    ? 'Invalid bot token. It may have been revoked — copy the current token from @BotFather.'
    : errorCode
      ? `Login failed (${errorCode}). Try again, or check the token in @BotFather.`
      : 'Invalid bot token. Check it in @BotFather and try again.';
  const error = localError || (errorKey ? serverError : undefined);

  return (
    <div id="auth-bot-token-form" className="custom-scroll">
      <div className="auth-form">
        <div id="logo" />
        <h1>Bot Login</h1>
        <p className="note">
          Sign in with your bot token from @BotFather. No phone number needed.
          All Clashgram features work the same after login.
        </p>
        <form className="form" action="" onSubmit={handleSubmit}>
          <InputText
            id="sign-in-bot-token"
            label="Bot token"
            placeholder="123456789:AAE..."
            value={botToken}
            error={error}
            inputMode="text"
            autoComplete="off"
            onChange={handleTokenChange}
          />
          <p className="note">
            Get it from @BotFather in Telegram: /mybots → your bot → API Token.
            Keep it secret — anyone with it can control your bot.
          </p>
          {canSubmit && (
            isAuthReady ? (
              <Button
                className="auth-button"
                type="submit"
                ripple
                isLoading={authIsLoading}
              >
                Log in as bot
              </Button>
            ) : (
              <Loading />
            )
          )}
        </form>
      </div>
    </div>
  );
};

export default memo(withGlobal(
  (global): Complete<StateProps> => {
    return {
      auth: global.auth,
    };
  },
)(AuthBotToken));
