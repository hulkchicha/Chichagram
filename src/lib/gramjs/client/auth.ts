import type ClashgramClient from './ClashgramClient';

import { getDisplayName } from '../Utils';
import Api from '../tl/api';

export interface BotAuthParams {
  // Bot token from @BotFather, e.g. `123456789:AAE...`.
  // Either a plain token or a function that asks the user for one
  // (shows the bot-token login screen and resolves with what they typed).
  botAuthToken: string | (() => Promise<string>);
  onError?: (err: Error) => void;
}

interface ApiCredentials {
  apiId: number;
  apiHash: string;
}

export async function authFlow(
  client: ClashgramClient,
  apiCredentials: ApiCredentials,
  authParams: BotAuthParams,
) {
  const me = await signInBot(client, apiCredentials, authParams);

  client._log.info(`Signed in successfully as ${getDisplayName(me)}`);
}

export async function checkAuthorization(client: ClashgramClient, shouldThrow = false) {
  try {
    await client.invoke(new Api.updates.GetState());
    return true;
  } catch (err: unknown) {
    if ((err instanceof Error && err.message === 'Disconnect') || shouldThrow) throw err;
    return false;
  }
}

async function signInBot(
  client: ClashgramClient,
  apiCredentials: ApiCredentials,
  authParams: BotAuthParams,
): Promise<Api.TypeUser> {
  const { apiId, apiHash } = apiCredentials;

  // Keep asking for a token until one works, so a typo / revoked token
  // shows an error on the login screen instead of crashing the app.
  // eslint-disable-next-line no-constant-condition
  while (true) {
    try {
      const botAuthToken = typeof authParams.botAuthToken === 'function'
        ? await authParams.botAuthToken()
        : authParams.botAuthToken;

      if (!botAuthToken) {
        throw new Error('Bot token is empty');
      }

      const { user } = await client.invoke(new Api.auth.ImportBotAuthorization({
        apiId,
        apiHash,
        botAuthToken: botAuthToken.trim(),
      })) as Api.auth.Authorization;

      return user;
    } catch (err: unknown) {
      // User pressed back / restarted auth while the token prompt was open.
      if (err instanceof Error && err.message === 'RESTART_AUTH') {
        throw err;
      }

      if (err instanceof Error) {
        authParams.onError?.(err);
      }

      // A fixed token (e.g. from config) that never works must not loop forever.
      if (typeof authParams.botAuthToken === 'string') {
        throw err;
      }
      // Otherwise the login screen is shown again for a new token.
    }
  }
}
