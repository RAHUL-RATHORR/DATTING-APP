# AI Virtual Companion - Project Documentation

Welcome to the **AI Virtual Companion** application project. This repository contains the unified multi-platform codebase for the AI Companion mobile application, along with dedicated directories for future backend and website services.

---

## 📁 Repository Structure

```text
Dating App/
├── mobile/            # Cross-platform mobile app (React Native + Expo Router)
│   ├── assets/        # Images, app icons, splash screens, and vector assets
│   ├── scripts/       # Automation scripts (e.g. template reset)
│   ├── src/
│   │   ├── app/           # Expo Router file-based route definitions (screens & layouts)
│   │   ├── components/    # Reusable UI components & themed primitives
│   │   ├── constants/     # Design system, theme tokens (soft pink, lavender, white)
│   │   ├── hooks/         # Custom React hooks (theme, color scheme)
│   │   └── types/         # TypeScript type and module declarations
│   ├── app.json       # Expo project configuration (Android & iOS metadata)
│   ├── package.json   # Dependencies and development scripts
│   └── tsconfig.json  # TypeScript configuration
├── backend/           # Future backend services, databases, and AI API integrations
├── website/           # Future landing page and web dashboard
└── docs/              # Architectural, setup, and developer documentation
```

---

## 🎨 Future UI Design Direction

The user interface is designed with a **minimal premium AI Companion** aesthetic:
* **Palette:**
  * **Soft Pink** (`#FCE7F3` / `#FFF5F7`) – warm, intimate, romantic highlights.
  * **Pure White & Off-White** (`#FFFFFF` / `#FAFAFA`) – crisp, breathable light backgrounds.
  * **Lavender** (`#EDE9FE` / `#FAF5FF`) – soft luxury accents and card surfaces.
  * **Obsidian & Deep Graphite** (`#0F0D13` / `#1A1622`) – minimal, high-contrast dark theme.
* **Character Visuals:** Space optimized for realistic character portraits and immersive avatar interactions.
* **Typography:** Elegant serif headings combined with modern, clean sans-serif body text.

Design tokens are centralized in:
`mobile/src/constants/theme.ts`

---

## 🚀 Mobile App Setup & Running Guide

### Prerequisites

Ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (version 18+ recommended; currently verified with Node v24)
* [npm](https://www.npmjs.com/) (version 9+)
* **For Testing on Physical Devices:** Install the **Expo Go** app on your phone:
  * [Expo Go on Google Play Store (Android)](https://play.google.com/store/apps/details?id=host.exp.exponent)
  * [Expo Go on Apple App Store (iOS)](https://apps.apple.com/app/expo-go/id982107779)
* **For Testing on Emulators / Simulators (Optional):**
  * Android Studio with an Android Emulator configured.
  * Xcode with an iOS Simulator (requires macOS).

---

### Step-by-Step Commands to Run

You have two convenient ways to start the mobile app:

#### Option A: Run directly from the root folder (Easiest)
From the project root:
```bash
npm start
# or:
npm run mobile
```
* For Android: `npm run android`
* For iOS: `npm run ios`
* For Web: `npm run web`
* Or using expo CLI directly: `npx expo start mobile`

#### Option B: Run from inside the `mobile/` directory
```bash
cd mobile
npx expo start
```

#### 4. Launch on your target platform

When the Expo development server starts, an interactive menu and QR code will appear in your terminal:

* **Physical Device (iOS or Android):**
  * Open the **Expo Go** app on Android and scan the QR code.
  * On iOS, open the built-in Camera app, scan the QR code, and tap the notification to open it in Expo Go.
* **Android Emulator:**
  * Press `a` in your terminal to open the app on a running Android emulator.
* **iOS Simulator (macOS only):**
  * Press `i` in your terminal to open the app on an iOS simulator.
* **Web Browser:**
  * Press `w` in your terminal to view the web build in your default browser.

---

## 🛠 Available Scripts in `mobile/`

| Command | Action |
| :--- | :--- |
| `npm run start` | Launches the Expo Metro bundler |
| `npm run android` | Starts Metro and attempts to open an Android emulator |
| `npm run ios` | Starts Metro and attempts to open an iOS simulator (macOS) |
| `npm run web` | Starts Metro configured for web preview |
| `npx tsc --noEmit` | Runs TypeScript type checking |

---

## 📌 Implementation Boundary (Setup Phase)

To preserve clean project staging, the following items are **deferred** to subsequent phases:
- ❌ No custom screens built yet
- ❌ No AI API integrations connected yet
- ❌ No backend database or server logic yet
- ❌ No website marketing pages built yet
- ❌ No authentication or payment systems added yet
