import { UserAlreadyAuthorizedError } from '../../../lib/gramjs/errors';

import type {
  ApiUser,
  ApiUserFullInfo,
  ApiUpdateAuthorizationState,
  ApiUpdateAuthorizationStateType,
} from '../../types';

import { wrapError } from '../helpers/misc';
import { sendApiUpdate } from '../updates/apiUpdateEmitter';

const authController: {
  resolve?: AnyToVoidFunction;
  reject?: (error: Error) => void;
} = {};

export function onRequestBotToken() {
  sendApiUpdate(buildAuthStateUpdate('authorizationStateWaitBotToken'));

  return new Promise<string>((resolve, reject) => {
    authController.resolve = resolve;
    authController.reject = reject;
  });
}

export function onAuthError(err: Error) {
  if (err instanceof UserAlreadyAuthorizedError) {
    sendApiUpdate({
      '@type': 'updateUserAlreadyAuthorized',
      userId: err.userId,
    });
    return;
  }

  const { messageKey, errorMessage } = wrapError(err);

  sendApiUpdate({
    '@type': 'updateAuthorizationError',
    errorKey: messageKey,
    // Fall back to the raw message so non-RPC failures (network, timeout)
    // are visible on the login screen instead of a generic token error.
    errorCode: errorMessage || err.message,
  });
}

export function onAuthReady() {
  sendApiUpdate(buildAuthStateUpdate('authorizationStateReady'));
}

export function onCurrentUserUpdate(currentUser: ApiUser, currentUserFullInfo: ApiUserFullInfo) {
  sendApiUpdate({
    '@type': 'updateCurrentUser',
    currentUser,
    currentUserFullInfo,
  });
}

export function buildAuthStateUpdate(authorizationState: ApiUpdateAuthorizationStateType): ApiUpdateAuthorizationState {
  return {
    '@type': 'updateAuthorizationState',
    authorizationState,
  };
}

export function provideAuthBotToken(botToken: string) {
  if (!authController.resolve) {
    return;
  }

  authController.resolve(botToken);
}

export function restartAuth() {
  if (!authController.reject) {
    return;
  }

  authController.reject(new Error('RESTART_AUTH'));
}
