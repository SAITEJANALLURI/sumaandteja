# Suma & Teja — private mobile app

This folder is the native-app workspace. The existing website remains the content source of truth.

## Current status

- Capacitor 7 project configuration added.
- Android and iOS platform dependencies declared.
- `npm run sync:web` copies the current static website into `mobile/www`.
- The sync script does not modify the live website or its source files.
- Native platform projects are generated locally and are intentionally not committed yet.

## Prerequisites

- Node.js 24 or later for Capacitor 9.
- Android Studio + Android SDK for Android builds.
- macOS + Xcode for iOS builds.
- An Apple Developer account is not needed to begin building or run on your own iPhone from Xcode. Paid membership is needed for TestFlight, Ad Hoc distribution and production push notification setup.

## First local build

From the repository root:

```sh
cd mobile
npm install
npm run sync:web
npx cap add android
npx cap add ios
npx cap sync
npx cap open android
# On a Mac:
npx cap open ios
```

Run `npx cap add android` and `npx cap add ios` only once. After updating website content, run `npm run cap:sync`.

## Security and authentication

The website is protected by Cloudflare Access. Keep the Cloudflare Access application and its email allow-list as the authorization boundary.

Do not:
- add Access service tokens, JWTs, cookies, or private keys to this repository or app bundle;
- cache authenticated HTML pages or private photos for offline use in an ordinary service worker cache;
- treat a local biometric prompt as proof of Cloudflare identity.

The current site uses Cloudflare's `/cdn-cgi/access/get-identity` endpoint and logout URL. Validate the complete Cloudflare Access sign-in, logout, session-expiry and passkey flows inside both iOS WKWebView and Android WebView before relying on the native wrapper. If the Access login flow does not support the embedded browser correctly, implement a system-browser OAuth/deep-link flow rather than weakening Access.

## Planned native capabilities

### Biometrics
Integrate a maintained native biometric plugin and use Face ID / Touch ID / Android BiometricPrompt to unlock locally protected app data. Biometrics must not replace Cloudflare Access. No Access credential or session cookie should be stored by the app.

### Offline
Offline support is deliberately not enabled yet. First decide which specific memories/photos are approved for offline access. Store only user-selected content in an encrypted, app-private vault, require biometric unlock, provide a clear "remove offline copy" action, and clear local copies on logout or account change. Do not mirror the whole protected site.

### Push notifications
The Capacitor push plugin is included as a dependency, but registration is not enabled until the app has a Firebase project, Android `google-services.json`, Apple APNs credentials and a secure server-side sender. Never place Firebase service-account credentials in this repository. iOS push testing requires Apple Developer Program membership.

### Native sharing
Use the Capacitor Share API for user-initiated sharing. Share only content the signed-in user explicitly chooses.

## Private distribution

- Android: build a signed APK and install it directly on approved devices.
- iOS: use Xcode development signing to run on your own registered device initially. For repeatable installation on both iPhones, TestFlight or Ad Hoc distribution requires paid Apple Developer Program membership.

## App identity

- Display name: Suma & Teja
- Bundle identifier: `com.saitejanalluri.sumaandteja`

Do not change the bundle identifier after distributing builds, as that creates a different app identity.

## Current toolchain note

This scaffold targets Capacitor 9. Check the current Capacitor environment requirements before installing: Node.js 24+, Android Studio for Android, and a supported macOS/Xcode combination for iOS. The iOS native project can only be generated and built on macOS. A free Apple developer account allows personal-device testing from Xcode; TestFlight, Ad Hoc distribution and push notification capabilities require paid membership. See Apple's current membership and device distribution guidance.
