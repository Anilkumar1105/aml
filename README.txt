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

CRICKET LIVE AUCTION MODULE (added)
- auction.html: administrator-only auction room, configuration, franchises, sets, bidding, results, recovery and publish controls.
- auction-display.html: public 16:9 live LED display with live bid/team state, fullscreen and franchise purse drawer.
- squads.html: public published franchise squads.
- auction.js / auction-display.js / squads.js / auction-core.js: Firebase auction logic and listeners.
- auction.css: premium dark navy, gold and emerald auction presentation.

AUCTION FIRESTORE SETUP
1. Deploy the updated firestore.rules. Auction collections are: auctionConfig, franchises, auctionSets, auctionEntries, auctionTransactions and publishedSquads.
2. The auction room uses the same Firebase project and the existing admins/{uid} allow-list. No new admin account is required.
3. Sign in at auction.html using an existing active AML admin account. The default configuration is purse 100,000 points, base price 1,000 points, minimum squad 12 and maximum squad 15. Update these in Auction Configuration before creating franchises.
4. Add franchises manually and upload their logos. Existing approved registrations from publicPlayers are the auction player pool. Create sets and assign approved players.
5. Open auction-display.html on the LED screen. It updates from Firestore listeners. Auction operators use auction.html.
6. After the auction, use End auction & publish squads. Public squads appear at squads.html.

IMPORTANT IMPLEMENTATION / PRODUCTION NOTES
- Existing registration documents, player images, payment proofs, admin accounts and Firebase config are preserved. The auction reset only clears auction entries/transactions, restores franchise purse totals and removes the published squad document; it does not delete registrations, player photos, franchise logos or admins.
- The browser app uses Firestore transactions for SOLD, UNDO and sold-player reopen/refund operations. Admin-only writes are enforced by Firestore rules. The public LED and squad pages only read auction display data.
- Team purse and squad count are stored on each franchise document. Keep the auction operator limited to one active admin session where possible; bid updates are live but the bid increment itself is an operator action rather than a separate transaction ledger entry.
- Firestore rules are security boundaries, not server-side business-logic validation. For a high-stakes public auction, consider moving auction mutations to trusted Cloud Functions / callable backend with App Check, rate limiting, immutable audit logs and stronger schema validation. Test rules and transaction behavior in Firebase Emulator before production.
- The auction module has not been connected to or tested against your live Firebase account from this environment. Validate Authentication, Firestore rules, permissions, multi-device listeners, image sizes and concurrent admin actions before the event.

DEPLOYMENT
1. Upload all project files to the existing GitHub repository root and commit/push.
2. In Vercel, keep the project as a static site with the project root as the deployment root; no build command is required for this plain HTML/ES module project.
3. Add the deployed domain to Firebase Authentication > Settings > Authorized domains.
4. Publish firestore.rules separately in Firebase Console > Firestore Database > Rules (or deploy through your Firebase CLI setup).
5. Test: admin login; create franchise; upload logo; create set; select player; bid; SOLD; verify purse/squad; undo; reopen sold; correct result; pause/resume; publish; public squad visibility; reset confirmation.

PREMIUM AUCTION VISUAL UPDATE
- Auction screens now use Oswald, Rajdhani, Anton, Bebas Neue, Teko and Inter typography.
- Added metallic SOLD, UNSOLD, LIVE, PAUSED, UP NEXT and RETAINED sticker utility classes.
- Added premium information badge styles and upgraded auction control, player name, jersey and bid typography.
- Google Fonts are loaded from fonts.googleapis.com; an internet connection is required for those font files. System fallbacks remain available.

PUBLIC LIVE AUCTION VIEWER
- Open live-auction.html on any phone to watch the auction without signing in.
- The homepage now includes a Watch Live Auction link and a live status badge.
- The public viewer reads only the existing public auction data (auctionConfig, publicPlayers, franchises and auctionEntries).
- No registration, player approval, payment, or admin workflow was changed for this feature.
- Admin auction control remains at auction.html; the hall LED display remains at auction-display.html.


FIRESTORE QUOTA / SOLD PLAYER RECOVERY PATCH (27 DEC 2026)
- Auction admin boot no longer fetches entries/franchises/sets with getDocs and then immediately fetches the same collections again through listeners.
- Auction configuration initialization now uses one read rather than reading the same document twice.
- Admin auth callback is guarded against duplicate boot/listener registration for the same signed-in user.
- LED display now listens to only the currently selected publicPlayers/{playerId} document instead of the entire publicPlayers collection.
- Sold Players Management panel provides: edit sold price (with franchise purse reconciliation), mark SOLD as UNSOLD (refund purse and decrement squad count), and re-auction (refund purse and select the player for fresh bidding).
- These actions use Firestore transactions and create transaction records so the last operation can be undone.
- Firestore quota errors are surfaced as a quota warning; the app does not create a rapid retry/poll loop. If the project's daily read quota is already exhausted, wait for the quota reset or upgrade the Firestore plan before reloading once.
- The patch does not reset auction state or change the current paused flag. Existing documents and player registrations are preserved.


FIRESTORE SPARK QUOTA PROTECTION UPDATE
- Admin startup no longer calls getDocs() for auctionEntries, franchises and auctionSets immediately before attaching listeners; initial listener snapshots populate these collections.
- Firestore resource-exhausted errors show a persistent warning and locally disable auction mutation buttons. This is a safety lock, not a quota bypass.
- Auction transactions use maxAttempts: 1 to avoid repeated client transaction attempts.
- Listener errors are routed to the admin quota warning.
- The LED display listens to the current player and current leading franchise individually. Full franchise and auction-entry listeners are attached only while the purse drawer is open.
- ensureConfig uses one read on the normal existing-config path.
- No Firestore documents, registrations, sold entries, franchises, balances, sets or published squads are reset by these code changes.
- Spark quota cannot be bypassed. Cached display data may be stale. Never treat a bid or SOLD result as successful unless the server confirms it.
- After the Firebase Console confirms reads are available again (or after the quota reset), reload the admin page once.
