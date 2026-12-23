import type { ApiChat, ApiMessage, ApiUser } from '../api/types';
import { MAIN_THREAD_ID } from '../api/types';
import type { RequiredGlobalActions } from '../global';
import { getCurrentTabId } from './establishMultitabRole';

// Bot accounts cannot fetch the dialog list or history over MTProto
// (messages.getDialogs / getHistory are user-only), and MTProto update
// delivery to a bot session is unreliable when other sessions exist.
// As a dependable inbox, poll the Bot API `getUpdates` through the owner's
// backend proxy and feed each update into the normal update pipeline, which
// lists the chat and stores the message. Discovered users/chats/messages are
// persisted in localStorage and restored on load, so a page refresh (or app
// restart) does not lose the chat list; they are gone only when site/app
// data is cleared.
const BACKEND_URL = 'https://backend-api-indol-ten.vercel.app';
export const BOT_TOKEN_STORAGE_KEY = 'chichagramBotToken';
const OFFSET_STORAGE_KEY = 'chichagramBotApiOffset';
const INBOX_STORAGE_KEY = 'chichagramBotInbox';
const UNREAD_STORAGE_KEY = 'chichagramBotUnread';
const POLL_INTERVAL_MS = 3000;
const ERROR_BACKOFF_MS = 10000;
const MAX_STORED_MESSAGES = 1000;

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

type StoredInbox = {
  botId: string;
  users: Record<string, ApiUser>;
  chats: Record<string, ApiChat>;
  messages: ApiMessage[];
};

let isStarted = false;
let currentBotId: string | undefined;

export function startBotApiPolling(actions: RequiredGlobalActions) {
  if (isStarted) return;

  const token = localStorage.getItem(BOT_TOKEN_STORAGE_KEY);
  if (!token) return;

  isStarted = true;
  currentBotId = token.split(':')[0];
  restoreBotInbox(actions);
  requestNotificationPermission();
  void pollLoop(actions, token);
}

function loadInbox(): StoredInbox | undefined {
  try {
    const raw = localStorage.getItem(INBOX_STORAGE_KEY);
    if (!raw) return undefined;
    const inbox = JSON.parse(raw) as StoredInbox;
    if (!currentBotId || inbox.botId !== currentBotId) {
      // A different bot logged in: the old inbox and offset do not apply.
      localStorage.removeItem(INBOX_STORAGE_KEY);
      localStorage.removeItem(OFFSET_STORAGE_KEY);
      return undefined;
    }
    return inbox;
  } catch (err) {
    return undefined;
  }
}

function saveInbox(inbox: StoredInbox) {
  try {
    localStorage.setItem(INBOX_STORAGE_KEY, JSON.stringify(inbox));
  } catch (err) {
    // Storage full/unavailable: inbox simply will not persist.
  }
}

// Restores persisted chats/messages into global state. Called on polling
// start and again after sync finishes, because sync may reset message state
// (resetMessages) when a chat was open. Idempotent: already-known messages
// are deduped by the update pipeline.
export function restoreBotInbox(actions: RequiredGlobalActions) {
  const inbox = loadInbox();
  if (!inbox) return;

  actions.apiUpdate({
    '@type': 'updateEntities',
    users: Object.keys(inbox.users).length ? inbox.users : undefined,
    chats: Object.keys(inbox.chats).length ? inbox.chats : undefined,
  });

  inbox.messages.forEach((message) => {
    actions.apiUpdate({
      '@type': 'updateMessage',
      id: message.id,
      chatId: message.chatId,
      message,
      isFromNew: true,
      isFull: true,
    });
  });

  // Force chat entity creation + listing for every restored chat, even if
  // its messages were already in state (dedupe would skip the new-message
  // path that normally lists the chat).
  const chatIds = new Set(inbox.messages.map((message) => message.chatId));
  chatIds.forEach((chatId) => {
    const storedChat = inbox.chats[chatId];
    const user = inbox.users[chatId];
    actions.apiUpdate({
      '@type': 'updateChat',
      id: chatId,
      chat: storedChat || {
        id: chatId,
        type: 'chatTypePrivate',
        title: [user?.firstName, user?.lastName].filter(Boolean).join(' '),
      },
    });
  });

  const unread = loadUnread();
  Object.entries(unread).forEach(([chatId, count]) => {
    if (count > 0) {
      actions.apiUpdate({
        '@type': 'updateThreadReadState',
        chatId,
        threadId: MAIN_THREAD_ID,
        readState: { unreadCount: count },
      });
    }
  });
}

function loadUnread(): Record<string, number> {
  try {
    return JSON.parse(localStorage.getItem(UNREAD_STORAGE_KEY) || '{}');
  } catch (err) {
    return {};
  }
}

function saveUnread(unread: Record<string, number>) {
  try {
    localStorage.setItem(UNREAD_STORAGE_KEY, JSON.stringify(unread));
  } catch (err) {
    // Ignore storage failures.
  }
}

export function clearBotUnread(chatId: string) {
  const unread = loadUnread();
  if (unread[chatId]) {
    delete unread[chatId];
    saveUnread(unread);
  }
}

// Deleting a chat must also drop it from the persisted inbox, otherwise the
// next restore would bring it back.
export function removeChatFromInbox(chatId: string) {
  const inbox = loadInbox();
  if (!inbox) return;
  inbox.messages = inbox.messages.filter((message) => message.chatId !== chatId);
  delete inbox.chats[chatId];
  saveInbox(inbox);
}

// Signing out removes the stored bot token and inbox from this device.
export function clearBotStorage() {
  localStorage.removeItem(BOT_TOKEN_STORAGE_KEY);
  localStorage.removeItem(OFFSET_STORAGE_KEY);
  localStorage.removeItem(INBOX_STORAGE_KEY);
  localStorage.removeItem(UNREAD_STORAGE_KEY);
}

export function hasBotToken() {
  return Boolean(localStorage.getItem(BOT_TOKEN_STORAGE_KEY));
}

export async function sendBotApiTextMessage(
  chatId: string,
  text: string,
  replyToMessageId?: number,
): Promise<{ messageId: number; date: number } | undefined> {
  const token = localStorage.getItem(BOT_TOKEN_STORAGE_KEY);
  if (!token) return undefined;

  try {
    const response = await fetch(`${BACKEND_URL}/api/telegram/send`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        chatId,
        text,
        ...(replyToMessageId ? { reply_to_message_id: replyToMessageId } : {}),
      }),
    });
    const data = await response.json();
    if (!data?.result?.message_id) return undefined;
    return { messageId: data.result.message_id, date: data.result.date };
  } catch (err) {
    return undefined;
  }
}

function persistMessage(
  message: ApiMessage,
  users: Record<string, ApiUser>,
  chats: Record<string, ApiChat>,
) {
  if (!currentBotId) return;

  const inbox = loadInbox() || {
    botId: currentBotId, users: {}, chats: {}, messages: [],
  };
  Object.assign(inbox.users, users);
  Object.assign(inbox.chats, chats);
  if (!inbox.messages.some((m) => m.chatId === message.chatId && m.id === message.id)) {
    inbox.messages.push({
      id: message.id,
      chatId: message.chatId,
      date: message.date,
      isOutgoing: message.isOutgoing,
      senderId: message.senderId,
      content: { text: message.content?.text },
    });
    if (inbox.messages.length > MAX_STORED_MESSAGES) {
      inbox.messages = inbox.messages.slice(-MAX_STORED_MESSAGES);
    }
  }
  saveInbox(inbox);
}

// Outgoing messages sent from this client are persisted too, so a refresh
// does not drop the bot's own replies from the restored history.
export function persistOutgoingMessage(message: ApiMessage) {
  persistMessage(message, {}, {});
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

  persistMessage(message, users, chats);

  const unread = loadUnread();
  unread[chatId] = (unread[chatId] || 0) + 1;
  saveUnread(unread);
  actions.apiUpdate({
    '@type': 'updateThreadReadState',
    chatId,
    threadId: MAIN_THREAD_ID,
    readState: { unreadCount: unread[chatId] },
  });

  actions.apiUpdate({
    '@type': 'updateMessage',
    id: message.id,
    chatId,
    message,
    isFromNew: true,
    isFull: true,
  });

  notifyNewMessage(actions, chat, from, text);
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

// Notifications: Capacitor local notifications inside the Android app,
// Web Notifications in the browser. Fires only while the app/page is alive
// in the background; a fully killed app needs server push (FCM).
type CapacitorLocalNotifications = {
  requestPermissions: () => Promise<unknown>;
  schedule: (options: {
    notifications: { id: number; title: string; body: string }[];
  }) => Promise<unknown>;
};

function getCapacitorLocalNotifications(): CapacitorLocalNotifications | undefined {
  const capacitor = (window as any).Capacitor;
  return capacitor?.Plugins?.LocalNotifications;
}

function requestNotificationPermission() {
  const localNotifications = getCapacitorLocalNotifications();
  if (localNotifications) {
    void localNotifications.requestPermissions().catch(() => undefined);
  } else if ('Notification' in window && Notification.permission === 'default') {
    void Notification.requestPermission().catch(() => undefined);
  }
}

function notifyNewMessage(
  actions: RequiredGlobalActions,
  chat: BotApiChat,
  from: BotApiUser | undefined,
  text: string,
) {
  const title = chat.type === 'private'
    ? [from?.first_name, from?.last_name].filter(Boolean).join(' ') || 'New message'
    : chat.title || 'New message';

  if (!document.hidden) {
    // In-app toast so it is obvious whose new message just arrived.
    actions.showNotification({
      title,
      message: text,
      tabId: getCurrentTabId(),
    });
    return;
  }

  const localNotifications = getCapacitorLocalNotifications();
  if (localNotifications) {
    void localNotifications.schedule({
      notifications: [{
        id: Math.floor(Math.random() * 2147483647),
        title,
        body: text,
      }],
    }).catch(() => undefined);
  } else if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body: text });
  }
}
