ADHITYA MEMORIAL LEAGUE — IMPLEMENTATION PACKAGE

Files
- index.html: public homepage and approved player gallery
- register.html: public player registration and payment submission
- admin.html: admin login, dashboard, player actions, QR/settings, CSV export
- app.js: Firebase client logic
- firebase-config.js: supplied Firebase project configuration
- style.css: responsive dark emerald/gold theme
- firestore.rules: restrictive Firestore rules

IMPORTANT BEFORE GO-LIVE
1. No existing website source folder was attached to the conversation. These are newly generated root-level project files; they do not overwrite or merge with an unseen project.
2. In Firebase Console > Authentication, enable Email/Password. Create admin user(s) there.
3. Copy the admin user's Authentication UID. In Firestore create admins/{UID} with fields: email (string), role (string: admin), isActive (boolean: true).
4. Publish firestore.rules in Firebase Console > Firestore Database > Rules.
5. Create settings/main with: leagueName (string: ADHITYA MEMORIAL LEAGUE), registrationFee (number: 500), registrationOpen (boolean: true). The admin panel can update this after admin setup.
6. Host on HTTPS (Firebase Hosting or another static HTTPS host). Do not open HTML as file://.
7. Add the deployed domain to Firebase Authentication authorized domains.
8. Test with a separate non-admin browser and a test payment before public launch.

SECURITY / SCOPE NOTES
- The Firebase API key in firebase-config.js is a public client identifier, not an admin secret. Never put service-account credentials in browser code.
- Payment proof and private player records are admin-readable only under the supplied rules. The public gallery uses a separate publicPlayers projection.
- Firestore Rules are not a complete anti-abuse system. Anonymous submissions can still be spammed; enable Firebase App Check for Firestore and use rate limiting / trusted server validation for production-grade abuse prevention. App Check alone is not a spam guarantee.
- The supplied rules are a strict starting point and must be tested in the Firebase Emulator / Rules Playground before launch. Cross-document existsAfter constraints and reservation IDs must be verified against your deployed SDK/rules environment.
- A public browser-only app cannot provide strong confidential status lookup without a trusted endpoint. The status form intentionally does not disclose private records; implement status lookup through a trusted server endpoint if required.
- Duplicate UTR / jersey reservations are designed as deterministic reservation documents. Admin deletion/rejection workflows should release reservations only after confirming no other registration depends on them. Review this operational policy before enabling deletion.
- Base64 images consume Firestore document storage and read bandwidth. Keep images small; Firestore documents must remain below 1 MiB. Firestore is not an image CDN.
- QR assets are public-readable only when marked active. Do not store payment proofs in siteAssets.

DEPLOY
Upload the files in this package directly to the project root. Publish Firestore rules separately in Firebase Console. Static hosting does not deploy Firestore rules automatically unless you add a Firebase CLI configuration and deploy with the CLI.


MOBILE RESPONSIVE UPDATE
- Public homepage and registration form optimized for narrow phone screens.
- Larger touch targets and 16px form controls to avoid mobile browser zoom.
- Admin navigation becomes horizontally scrollable on phones.
- Admin statistics use a compact two-column layout.
- Admin tables transform into readable labeled player cards on phones.
- Player detail modal becomes full-screen on phones, with wrapped action buttons.
- QR upload, settings, search, filters and CSV export adapt to mobile widths.
