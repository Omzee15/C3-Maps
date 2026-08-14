# Play Store Listing — C3 Maps

Copy-paste reference for the Play Console store listing form.

## App details

- **App name**: C3 Maps
- **Package name**: com.c3maps.app
- **Category suggestion**: Maps & Navigation
- **Short description** (max 80 chars):
  > Never miss your stop. Share live location with friends while traveling.
- **Full description** (max 4000 chars):
  > C3 Maps is your travel companion for buses, trains, and group trips.
  >
  > TRAVEL MODE
  > Drop a pin on your destination and C3 Maps tracks your route in the
  > background, alerting you 10 minutes before you arrive — with a
  > notification, vibration, and in-app alert. Perfect for napping on the
  > bus or train without missing your stop.
  >
  > GROUP TRAVEL
  > Create a group and share an invite code or link with friends. See
  > everyone's live location on a shared map, set a common destination, and
  > get directions to the destination — or to any member of the group.
  >
  > FEATURES
  > • Live ETA and route tracking
  > • Arrival alerts before you reach your stop
  > • Group live-location sharing
  > • Simple invite-code group creation
  > • Directions to your destination or any group member

## Graphics checklist (you provide these)

- [ ] App icon — 512×512 PNG (you already have `assets/icon.png`; confirm it
      meets Play's 512×512 requirement, no transparency)
- [ ] Feature graphic — 1024×500 PNG/JPG
- [ ] Phone screenshots — at least 2, recommend 4-8 (e.g. Travel Mode map,
      arrival alert, Group Travel map, invite screen)
- [ ] Tablet screenshots — optional but recommended since `supportsTablet`
      is enabled on iOS

## Data Safety form answers

Based on the code (`src/profile.ts`, `src/config.ts`, `app.json` permissions):

| Data type | Collected? | Shared? | Purpose | Optional? |
|---|---|---|---|---|
| Precise location | Yes | Yes (with group members, via server, only during Group Travel) | App functionality (routing, alerts, live group map) | Required for core features |
| Approximate location | Yes | Yes (same as above) | App functionality | Required for core features |
| Name | Yes (local + shared with group during Group Travel) | Yes, with group members only | App functionality (identify you in a group) | Required for Group Travel |
| Email address | Yes (optional field, stored locally) | No | Account/profile | Optional |

Additional declarations:
- **Data encrypted in transit**: Yes, if your deployed server uses HTTPS/WSS
  (make sure it does before submitting — see note below)
- **Data collection is user-initiated**: Yes — location is only sent during
  an active Travel Mode or Group Travel session
- **Users can request data deletion**: Group data is ephemeral (cleared when
  group ends); local profile is clearable in-app. State this in the form.

## Content rating questionnaire

No user-generated content, no violence, no mature themes — should qualify
for the lowest rating tier (e.g. "Everyone" / PEGI 3). Answer questions
honestly in Play Console; this is just an expectation, not a guarantee.

## App access

If there's no login wall, mark "All functionality is available without
special access." (Guest mode appears to be supported per `Profile.guest`.)

## Ads

Declare "No, this app does not contain ads" (no ad SDKs found in
dependencies).
