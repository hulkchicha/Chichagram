# Clashgram
> Privacy-hardened client modification of the Telegram Web client.

Clashgram is an open-source client for Telegram designed to block telemetry, retain deleted/edited messages locally, and support hybrid server/local audio transcription.

---

## Features

### Zero-Telemetry Stealth
* **Read Receipts:** Discards outgoing read acknowledgements (`messages.readHistory`). Messages remain unread for the sender.
* **Typing Indicator:** Intercepts and discards outgoing typing/activity signals.
* **Presence status:** Discards outgoing status updates (`account.updateStatus`), keeping the account status offline.

### Local Message Retention
* **Anti-Delete:** Retains messages locally in IndexedDB after a remote deletion request (`UpdateDeleteMessages`).
* **Anti-Edit:** Preserves the original message text upon remote edits (`UpdateEditMessage`) and renders it as metadata.
* **Storage Pruner:** Cleans up local messages automatically after 1, 3, or 7 days.

### Hybrid Audio Transcription
* **Cloud API:** Routes transcription requests to a Cloud API proxy worker (`worker.js`) with an IP-based rate limit of 50 requests per day.
* **Local Fallback:** Routes requests to a local single-threaded `@huggingface/transformers` WASM model when the daily server limit is reached.
* **Limit Indicators:** Displays visual daily limit usage bars inside Settings and message boxes.

### Custom Emulations
* **Protected Media:** Bypasses copy and download restrictions in groups and channels.
* **Premium Emulation:** Simulates Premium badges and custom animated emojis locally.

---

## Installation & Setup

### Prerequisites
* Node.js v22.6+ / v24+
* npm v10.8+

### Setup
1. Clone the repository and copy the environment template:
   ```bash
   git clone https://github.com/ajisth69/clashgram.git
   cd clashgram
   copy .env.example .env
   ```
2. Configure credentials in `.env`:
   ```env
   CLASHGRAM_API_ID=your_api_id
   CLASHGRAM_API_HASH=your_api_hash
   ```
3. Run the development server:
   ```bash
   npm install
   npm run dev
   ```
   Access the server locally at `http://localhost:1111/`.

### Bot Login (no phone number)

This fork logs in with a **bot token only** — there is no phone-number, SMS-code,
password, QR-code or passkey login screen anymore.

1. In Telegram, open [@BotFather](https://t.me/BotFather), run `/mybots`, pick your bot,
   and copy its **API Token** (`123456789:AAE...`).
2. Open `http://localhost:1111/`, paste the token into the **Bot token** field and
   click **Log in as bot**.
3. The session is saved in the browser, so you only enter the token once —
   until you log out.

Login uses Telegram MTProto `auth.ImportBotAuthorization` with the app's own
API ID / API hash, so no extra credentials are needed besides the token.
All other Clashgram features (anti-delete / anti-edit retention, stealth
read receipts / typing / presence, transcription, protected-media bypass,
Premium emulation) work unchanged after login.

> **Bot limits (Telegram, not Clashgram):** a bot cannot start a chat with a
> user first, join a group by itself, make calls, or use secret chats. It can
> only reply in chats where a user messaged it first or added it. Keep the
> token secret — anyone with it can control your bot.
>
> Telegram also marks `messages.getDialogs` and `messages.getHistory` as
> user-only, so a bot session cannot fetch the dialog list or old chat
> history (`BOT_METHOD_INVALID`). Chats therefore appear in the list as
> messages arrive (including recent ones recovered via `updates.getDifference`
> after login), and a chat shows the messages received while logged in plus
> that recovered slice — not the full history.

---

## Local Development & Testing
* **CORS Restrictions:** The production worker whitelists `https://clashgram.pages.dev`.
* **Testing locally:** Local requests to the proxy from `localhost:1111` will fail due to CORS and automatically fall back to the offline local WASM model.

---

## Production Deployment
* **Worker:** Deploy the code inside `worker.js` directly to a Cloudflare Worker.
* **Frontend:** Compile the production assets and push commits to GitHub:
  ```bash
  npm run build:production
  git add -A
  git commit -m "Build: Release frontend"
  git push
  ```
  *(Do not add `worker.js` to Git as it contains your API keys).*
