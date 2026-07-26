# C3 Maps 🗺️

A mobile app with two travel modes:

- **Travel Mode** — set your drop-off location on the map and get alerted
  **10 minutes before you arrive** (notification + vibration + in-app alert).
  Great for napping on buses and trains.
- **Group Travel** — create a group, share the invite code/link with friends,
  see everyone's **live location** on the map, set a shared **final
  destination**, and get **directions** to the destination *or to any member
  of the group*.

## Project layout

| Folder | What it is |
| --- | --- |
| `mobile/` | Expo (React Native + TypeScript) app |
| `server/` | Node.js + Socket.IO real-time group server (port **4100**) |

Routing/ETA comes from the free public [OSRM](https://project-osrm.org) demo
server — no API key needed. Group state lives in memory on the server.

## Running it

**1. Start the group server** (needed for Group Travel):

```sh
cd server
pnpm install
pnpm dev
```

**2. Start the app:**

```sh
cd mobile
pnpm install
pnpm start
```

Scan the QR code with **Expo Go** on your phone. The app automatically points
at the server on the same machine as Metro (port 4100), so your phone and
computer just need to be on the same Wi-Fi. To use a deployed server instead,
set `EXPO_PUBLIC_SERVER_URL`:

```sh
EXPO_PUBLIC_SERVER_URL=https://your-server.example.com pnpm start
```

## How to use

### Travel Mode
1. Long-press the map to drop your destination pin.
2. Tap **Start Trip** — you'll see the route and live ETA.
3. When you're ~10 minutes out you get an alert; another when you arrive.

### Group Travel
1. Enter your name, then **Create a new group** (or join with a friend's code).
2. Tap **Invite** to share the code / `c3maps://join?code=XXXXXX` link.
3. Everyone in the group appears as a colored pin, live.
4. Long-press the map to set the group's final destination.
5. Tap the **destination chip** or any **member chip** at the bottom to get
   directions and ETA to it.

## Notes

- Notifications: Expo Go on Android no longer supports local notifications
  (since SDK 53) — the app also vibrates and shows an in-app alert, so you
  won't miss your stop. For real notifications build a dev client:
  `pnpm exec expo run:android` / `run:ios`.
- The OSRM demo server is rate-limited and for development only; point
  `OSRM_URL` in `mobile/src/config.ts` at your own instance for production.
