# Fleet Management App

A mobile dashboard for fleet operations. Dispatch and maintenance teams can see fleet health at a glance, log fuel, report issues and track work orders from a phone.

It is the mobile client for [FleetManagementApi](https://github.com/kshitij406/FleetManagementApi), an ASP.NET Core API backed by MySQL.

## Features

- **Dashboard:** total and active vehicles, open work orders
- **Fleet:** vehicles with status, odometer and assigned driver
- **Work orders:** list and track maintenance tickets by priority and status
- **Fuel logging:** record fill-ups against a vehicle and driver
- **Issue reporting:** raise a problem from the field
- **Sign-in:** Firebase Authentication

## Tech stack

React Native, Expo (Expo Router), TypeScript and React Native Firebase on the client. The backend is C# / ASP.NET Core with MySQL.

## Getting started

You need Node.js 20+, the Android or iOS toolchain, and a running copy of [FleetManagementApi](https://github.com/kshitij406/FleetManagementApi).

1. Install dependencies:

   ```bash
   npm install
   ```

2. Configure the environment:

   ```bash
   cp .env.example .env
   ```

   Set `EXPO_PUBLIC_API_BASE_URL` to your API. The default `10.0.2.2` reaches the host machine from the Android emulator.

3. Add your Firebase config files (not committed):
   - `android/app/google-services.json`
   - `ios/GoogleService-Info.plist`

4. Build and run natively. React Native Firebase uses native modules, so Expo Go is not supported:

   ```bash
   npx expo prebuild
   npx expo run:android   # or: npx expo run:ios
   ```

## Project structure

```
app/(screens)/   welcome, login and sign-up screens
app/(tabs)/      dashboard, fleet and work-order tabs
app/             fuel log and issue report screens
services/        API clients (assets, work orders, fuel logs, dashboard)
context/, hooks/ authentication state
config/env.ts    API base URL from the environment
```
