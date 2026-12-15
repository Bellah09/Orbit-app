# Orbit app skeleton: setup guide

This folder holds the source files for the first version of the Orbit mobile app (Expo, React Native, TypeScript).
It is written to be dropped into a fresh Expo project. I could not run it myself (my workspace has no internet),
so expect to fix a small thing or two on the first run. Send me any error text and I will fix it.

## What you need
- A computer with **Node.js 22.13 or newer** (check with `node -v`), **Git**, and **VS Code**.
- Your Android phone with the **Expo Go** app, on the same Wi-Fi as the computer.
- A free account at expo.dev (only needed later for builds).

## Steps (about 30 minutes)

1. **Create the base project** (the standard Expo starter with Expo Router and TypeScript):

   ```
   npx create-expo-app@latest orbit
   cd orbit
   ```

2. **Clear the example screens** that come with the starter:

   ```
   npm run reset-project
   ```
   If it asks, choose to delete the example files.

3. **Copy our files in.** From this folder, copy these into the `orbit` project, replacing what is there:
   - the `app` folder
   - the `src` folder
   - `.env.example`, then copy it to `.env`

4. **Install the libraries** (`expo install` picks versions that match your Expo version):

   ```
   npx expo install @tanstack/react-query i18next react-i18next expo-localization expo-blur react-native-svg expo-font expo-splash-screen @expo-google-fonts/inter @expo-google-fonts/barlow-condensed
   ```

5. **Small settings in `app.json`:** set `"name": "Orbit"`, `"scheme": "orbit"`, and `"userInterfaceStyle": "dark"`.

6. **Check the path alias.** Our files import from `@/src/...`. The starter's `tsconfig.json` normally has
   `"paths": { "@/*": ["./*"] }`. If yours does not, add it.

7. **Run it:**

   ```
   npx expo start
   ```
   Open Expo Go on your phone and scan the QR code. If the phone cannot connect, try `npx expo start --tunnel`.

## What you should see
- **Home:** logo, search bar, and profile button; a sideways banner strip; the yesterday / today / tomorrow selector;
  matches grouped by country. Tap a match to open it, tap a country heading to open the league.
- **Watch:** filter chips, highlights, and live and upcoming streams (all sample data).
- A floating, rounded bottom bar with Home and Watch.
- **Search** opens as a full-screen layer. **Profile**, **Login**, and **Sign up** are placeholder pages.
- **Match, League, Team, and Player** open with their tabs. Details opens first. The tab contents are placeholders.

## How the project is organised
- `app/` holds the screens. Each file is one route (Expo Router).
- `src/theme/tokens.ts` holds the colours, radii, spacing, and fonts from the prototype.
- `src/components/ui/` holds the small building blocks (Text, Button, Badge, Card, Crest, SegmentedControl, TopTabs, Icon).
  They are written in plain React Native styles for now. Later they can be swapped for React Native Reusables components
  without changing the screens.
- `src/data/` is the data layer. Screens call hooks, hooks call a **provider**. Today the provider is `mockProvider.ts`
  (sample data). When the backend exists, we fill in `liveProvider.ts` and set `EXPO_PUBLIC_DATA_MODE=live`.
  The app never calls API-Football directly, so keys stay on the server.
- `src/i18n/` holds English, French, and Portuguese strings. The language follows the phone.

## Known limits of this first version
- All names, scores, and clubs are sample data. Crests are coloured circles.
- Fonts load from the Google Fonts packages. If a font looks wrong, restart with `npx expo start -c`.
- If TypeScript complains about routes, the starter has typed routes switched on. They generate on first start.
  If they still complain, set `"typedRoutes": false` under `experiments` in `app.json`.
- The blur on the bottom bar looks best on iPhone. On some Android phones it appears as a plain dark bar.
- Sign-in (Clerk), push alerts, ads (AdMob), and video (Scorebat) are not in this version. Some of them need a
  development build instead of Expo Go.

## What to build next, in order
1. Match Details: the Details tab (timeline and match info), then Stats, Lineups, and Standings.
2. League, Team, and Player tabs.
3. Search with recent and trending lists and grouped results.
4. Onboarding, Profile, and Notifications settings.
5. Sign-in with Clerk, then push alerts.
6. The Scorebat video section (needs the plan decision and the phone test).
7. The backend and `liveProvider.ts`.
