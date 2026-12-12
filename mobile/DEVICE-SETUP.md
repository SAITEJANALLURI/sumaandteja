# Native device setup

This guide applies to the Capacitor 9 workspace.

## Check your Mac

Open Terminal and run:

```sh
node --version
npm --version
xcodebuild -version
xcode-select -p
```

Capacitor 9 currently requires Node.js 24+, Xcode 27+, and Android Studio 2026.1.4+. Install Xcode Command Line Tools and an Android SDK (API 26+). If your installed Xcode is older, do not downgrade project dependencies blindly; tell us the exact versions and we can select a compatible Capacitor major.

## Generate native projects

From the repository root:

```sh
cd mobile
npm install
npm run sync:web
npx cap add android
npx cap add ios
npx cap sync
```

Run `npx cap add` only once per platform. Open projects with `npx cap open ios` and `npx cap open android`.

## Biometrics

The workspace includes `@capgo/capacitor-native-biometric` v9 for Face ID / Touch ID and Android biometric authentication.

After generating the native projects:

- iOS: add `NSFaceIDUsageDescription` to `ios/App/App/Info.plist`, with a clear explanation such as "Use Face ID to unlock the Suma & Teja app on this device."
- Android: ensure `android.permission.USE_BIOMETRIC` is present in `android/app/src/main/AndroidManifest.xml`.
- Run `npx cap sync` after plugin installation or upgrades.
- Test on physical devices, not only simulators.

Use the plugin's `isAvailable()` before offering biometric unlock and `verifyIdentity()` to show the operating-system prompt. Never store Cloudflare Access tokens, cookies, or passwords in the biometric vault. Biometrics are an additional local app-lock convenience, not an alternative to Cloudflare Access.

Reference: https://capgo.app/plugins/capacitor-native-biometric/

## Native sharing

The Capacitor Share plugin is already included. It should only share the current page URL/title after a deliberate user action. A shared URL still requires the recipient to be authorised by Cloudflare Access.

## Push notifications — not enabled yet

Do not request notification permission until a Firebase project and server-side sender are configured.

- Android requires the Firebase app configuration file in the native Android project.
- iOS requires APNs credentials configured through Firebase and a correctly signed app.
- Keep service-account keys on a server; never commit them or embed them in the app.
- Notification payloads should avoid private story text, photos, or other sensitive content. Prefer a generic notification that opens the app after authentication.

## Offline content — not enabled yet

Do not cache authenticated HTML or personal media in a normal service-worker cache. If offline memories are added, make them an explicit user-selected encrypted local vault, require biometric unlock, and provide a delete-offline-copy action. Clear local copies when the user logs out or changes account.

## Cloudflare Access WebView validation

Before distribution, test sign-in, passkey/OTP, logout, expired sessions, and opening links on both iOS WKWebView and Android WebView. Some identity providers intentionally restrict embedded browsers. If Cloudflare Access authentication cannot complete reliably inside the WebView, use a supported system-browser authentication handoff; do not bypass or weaken the Access policy.
