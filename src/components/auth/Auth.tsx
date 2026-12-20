import '../../global/actions/initial';

import { memo } from '../../lib/teact/teact';
import { withGlobal } from '../../global';

import type { GlobalState } from '../../global/types';

import { IS_TAURI } from '../../util/browser/globalEnvironment';
import { IS_MAC_OS } from '../../util/browser/windowEnvironment';

import Transition from '../ui/Transition';
import AuthBotToken from './AuthBotToken';

import './Auth.scss';

type StateProps = {
  authState: GlobalState['auth']['state'];
};

const Auth = ({ authState }: StateProps) => {
  // Bot-token login is the only login method. The token screen stays
  // up until the bot session is ready.
  return (
    <Transition
      activeKey={authState === 'authorizationStateReady' ? 1 : 0}
      name="fade"
      className="Auth"
      data-tauri-drag-region={IS_TAURI && IS_MAC_OS ? true : undefined}
    >
      <AuthBotToken />
    </Transition>
  );
};

export default memo(withGlobal(
  (global): Complete<StateProps> => {
    return {
      authState: global.auth.state,
    };
  },
)(Auth));
