## Gibela Auth (Expo)

Minimal Expo/React Native auth flow (phone + OTP + profile capture) built for Expo Go.

### Screens
- Welcome (sign in / create account)
- Phone entry (E.164 validation)
- OTP verify (6-digit, resend cooldown)
- Profile (required: language, home area, travel frequency, age, consent; optional: routes, gender, purpose)
- Done (success)

### Run
```bash
npm install
npx expo start
```

Open with Expo Go on device or emulator. Replace API stubs in `screens/Phone.js` and `screens/Otp.js` with your backend calls. Tune validation/resend limits as needed.

### Firebase phone auth hookup
1. In Firebase console: enable Phone Auth; add Android/iOS/Web apps; copy the web `firebaseConfig` and paste it into `firebase.js` (replace placeholders). If using Android, add SHA-1/256.
2. Expo managed: phone auth in Expo Go needs `expo-firebase-recaptcha`. We already wired `FirebaseRecaptchaVerifierModal` in `Phone.js` and `signInWithCredential` in `Otp.js`.
3. Fill `firebase.js` with your config. Example:
```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...firebaseapp.com",
  projectId: "...",
  storageBucket: "...appspot.com",
  messagingSenderId: "...",
  appId: "..."
};
```
4. Use test phone numbers in Firebase Auth settings for dev (no SMS cost). In production, ensure Recaptcha works and consider a custom dev client for best reliability.
