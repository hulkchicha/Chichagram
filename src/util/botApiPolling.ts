import type { ApiChat, ApiMessage, ApiUser } from '../api/types';
import type { RequiredGlobalActions } from '../global';

// Bot accounts cannot fetch the dialog list or history over MTProto
// (messages.getDialogs / getHistory are user-only), and MTProto update
// delivery to a bot session is unreliable when other sessions exist.
// As a dependable inbox, poll the Bot API `getUpdates` through the owner's
// backend proxy and feed each update into the normal update pipeline, which
// lists the chat and stores the message.
const BACKEND_URL = 'https://backend-api-indol-ten.vercel.app';
export const BOT_TOKEN_STORAGE_KEY = 'chichagramBotToken';
const OFFSET_STORAGE_KEY = 'chichagramBotApiOffset';
const POLL_INTERVAL_MS = 3000;
const ERROR_BACKOFF_MS = 10000;

type BotApiUser = {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
};

type BotApiChat = {
  id: number;
  type: 'private' | 'group' | 'supergroup' | 'channel';
  title?: string;
  first_name?: string;
  last_name?: string;
  username?: string;
};

type BotApiMessage = {
  message_id: number;
  from?: BotApiUser;
  chat: BotApiChat;
  date: number;
  text?: string;
  caption?: string;
  photo?: unknown;
  video?: unknown;
  document?: unknown;
  sticker?: unknown;
  voice?: unknown;
  audio?: unknown;
  animation?: unknown;
};

type BotApiUpdate = {
  update_id: number;
  message?: BotApiMessage;
  edited_message?: BotApiMessage;
  channel_post?: BotApiMessage;
};

let isStarted = false;

export function startBotApiPolling(actions: RequiredGlobalActions) {
  if (isStarted) return;

  const token = localStorage.getItem(BOT_TOKEN_STORAGE_KEY);
  if (!token) return;

  isStarted = true;
  void pollLoop(actions, token);
}

async function pollLoop(actions: RequiredGlobalActions, token: string) {
  for (;;) {
    try {
      const offset = localStorage.getItem(OFFSET_STORAGE_KEY);
      const url = `${BACKEND_URL}/api/telegram/updates${offset ? `?offset=${offset}` : ''}`;
      const response = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await response.json();
      const updates: BotApiUpdate[] = data?.result || [];

      updates.forEach((update) => {
        localStorage.setItem(OFFSET_STORAGE_KEY, String(update.update_id + 1));
        const message = update.message || update.edited_message || update.channel_post;
        if (message) {
          applyBotApiMessage(actions, message);
        }
      });

      await pause(POLL_INTERVAL_MS);
    } catch (err) {
      await pause(ERROR_BACKOFF_MS);
    }
  }
}

function pause(ms: number) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function buildApiUser(user: BotApiUser): ApiUser {
  return {
    id: String(user.id),
    isMin: false,
    type: user.is_bot ? 'userTypeBot' : 'userTypeRegular',
    firstName: user.first_name,
    lastName: user.last_name,
    usernames: user.username ? [{ username: user.username, isActive: true }] : undefined,
    hasUsername: Boolean(user.username),
    phoneNumber: '',
  };
}

function applyBotApiMessage(actions: RequiredGlobalActions, botMessage: BotApiMessage) {
  const { chat, from } = botMessage;
  const chatId = String(chat.id);

  const users: Record<string, ApiUser> = {};
  if (from) {
    users[String(from.id)] = buildApiUser(from);
  }
  if (chat.type === 'private' && !users[chatId]) {
    users[chatId] = buildApiUser({
      id: chat.id,
      first_name: chat.first_name,
      last_name: chat.last_name,
      username: chat.username,
    });
  }

  const chats: Record<string, ApiChat> = {};
  if (chat.type !== 'private') {
    chats[chatId] = {
      id: chatId,
      type: chat.type === 'group'
        ? 'chatTypeBasicGroup'
        : chat.type === 'supergroup' ? 'chatTypeSuperGroup' : 'chatTypeChannel',
      title: chat.title || '',
    };
  }

  actions.apiUpdate({
    '@type': 'updateEntities',
    users: Object.keys(users).length ? users : undefined,
    chats: Object.keys(chats).length ? chats : undefined,
  });

  const text = botMessage.text || botMessage.caption || mediaPlaceholder(botMessage);
  const message: ApiMessage = {
    id: botMessage.message_id,
    chatId,
    date: botMessage.date,
    isOutgoing: false,
    senderId: from ? String(from.id) : undefined,
    content: {
      text: { text },
    },
  };

  actions.apiUpdate({
    '@type': 'updateMessage',
    id: message.id,
    chatId,
    message,
    isFromNew: true,
    isFull: true,
  });
}

function mediaPlaceholder(message: BotApiMessage): string {
  if (message.photo) return '[Photo]';
  if (message.video) return '[Video]';
  if (message.document) return '[Document]';
  if (message.sticker) return '[Sticker]';
  if (message.voice) return '[Voice message]';
  if (message.audio) return '[Audio]';
  if (message.animation) return '[GIF]';
  return '[Message]';
}
