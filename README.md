# Murmur

A messaging web app (chats, groups, status, channels, calls screen, notifications, alerts, Pro subscription and an admin dashboard).

## What this project is

| Item | Detail |
|---|---|
| Languages | HTML, CSS, JavaScript (no framework, no build step) |
| Entry point | `public/index.html` (the whole app is this one file) |
| Backend | **None in this project.** There is no Django, Node or Python server code. |
| Database | None you host. In the Claude-hosted version it uses Claude's built-in database (`db`). |
| npm packages | None at runtime. `jsdom` is used only by the test script. |
| External resources | Google Fonts (Bricolage Grotesque) |
| Browser APIs used | MediaRecorder, Notifications, Web Audio, Fullscreen, Clipboard |

## Two ways to run it

### 1. Claude-hosted (all features)
The accounts, live chat, direct messages, groups, presence, status, channels, notifications, Pro payments, admin dashboard and Murmur AI need the Claude page runtime (`claude.use("db" | "room" | "user" | "sample" | "desktop")`).
They only work when the page is published as a Claude artifact. `claude/capabilities.json` is the exact capability and database-rules declaration the page expects. Re-apply it if you re-publish the page on Claude.

### 2. Self-hosted static site (offline demo only)
On your own server the runtime does not exist, so the app starts in **offline demo mode**: local, in-memory only, nothing is saved or shared between users.
Sample login: `demo@murmur.app` / `murmur123`. The status, channels, accounts, AI, payments, presence and admin dashboard are **not** available in this mode.
To get those on your own host you need to build a real backend (authentication, WebSocket messaging, database, file storage, payment verification). That is not included here.

## Run locally
```bash
npm start            # serves ./public at http://localhost:3000
```
Or open `public/index.html` in a browser.

## Deploy
- **Netlify:** connect the repo (publish directory `public`, settings in `netlify.toml`).
- **Vercel:** import the repo (`vercel.json` sets the output folder and security headers).
- **Docker / any server:**
```bash
docker build -t murmur .
docker run -p 8080:80 murmur     # http://localhost:8080
```
- **nginx:** copy `public/` to your web root and use `nginx.conf`.

All configs send security headers, including a Content-Security-Policy. The CSP allows `'unsafe-inline'` scripts because the app is one inline file. Move the script to its own file and use a hash or nonce if you want a stricter policy.

## Test
```bash
npm install
npm test             # loads the app in a simulated browser, logs in with the demo account, opens every settings page
```

## Environment variables and secrets
**None are required.** The code contains no API keys, tokens or passwords. The only credential in the source is the demo login above, which exists only for offline demo mode.
If you later add your own backend, keep its secrets (database URL, session secret, payment provider keys, email credentials) in environment variables and never in `public/`.

## Known limitations (read before going live)
- Direct messages, groups and payment records are stored in a shared database that any signed-in user of the page can read, and any contributor can edit. Do not use it for sensitive conversations.
- Pro is activated by an admin after checking the bank transfer. There is no card processing and no receipt upload.
- No email, password reset, two-factor sign-in or real WebRTC calling. Sign-in is the Claude account.
- Photos, videos and voice notes work only in offline demo mode.
