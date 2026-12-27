# Cricket Auction Upgrade — Test Report

## Automated checks performed in this build environment

- JavaScript module syntax: PASS (`app.js`, `auction.js`, `auction-core.js`, `auction-display.js`, `squads.js` checked with Node's module parser).
- Required static DOM IDs: PASS for auction admin, LED display and public squads pages. IDs reported as not in the static HTML are generated inside SweetAlert dialogs at runtime.
- Archive extraction and packaging: PASS.
- Existing registration and admin source files: preserved; auction module is added as separate pages and modules.

## Not performed

The build environment does not have access to the user's live Firebase project or authenticated admin account. Therefore Firestore rules deployment, Authentication login, real-time multi-device behavior, image reads, transaction contention, and live browser testing have NOT been verified against the deployed backend. Do not treat the project as production-tested until the checklist below passes.

## Required staging test checklist

1. Sign in using an existing active admin account at `auction.html`.
2. Save configuration (franchise count, purse, base price, minimum and maximum squad size).
3. Create franchises, upload logos, edit owner/name, and confirm the configured franchise limit.
4. Create sets and assign approved public players. Confirm search and random selection.
5. Open `auction-display.html` on a second device/browser. Confirm player photo, set, bid and leading franchise update live.
6. Place several bids, including a custom bid. Confirm insufficient purse and max squad protections.
7. Mark a player SOLD. Confirm one player entry, one purse deduction, squad count increment and latest-sold details.
8. Mark a player UNSOLD. Confirm no purse deduction.
9. Undo SOLD and UNSOLD transactions. Confirm balances and player status restore exactly once; attempt a second undo and confirm it is blocked.
10. Reopen a previously sold player. Confirm refund and squad count decrement. Undo the reopen and confirm restoration.
11. Correct the latest sold team/price. Confirm old and new franchise balances, sold entry and top-five ranking.
12. Pause and resume bidding.
13. End and publish squads. Confirm public squads show player names, jersey numbers, sold prices, spent and remaining purse.
14. Edit a franchise and republish to confirm public data refreshes.
15. Reset auction after typed confirmation. Confirm registrations, player photos, logos and admin accounts remain intact.
16. Repeat key actions from two admin devices to check synchronization and conflict handling.


## Set-wise auction flow regression checks

17. Create SET 01 and assign players A/B; create SET 02 and confirm A/B are not offered again in the create-set picker. Edit SET 01 and confirm its own selected players remain selectable.
18. Confirm a player cannot be assigned to two different sets through the set editor.
19. Start the auction with Next Player. Confirm the first player is selected randomly from SET 01 only; repeat until SET 01 is exhausted, then confirm SET 02 starts automatically.
20. Mark a regular-set player UNSOLD. Confirm that player is skipped for the rest of the regular sets and is not offered again in the original set.
21. After all regular sets finish, confirm the live display changes to FINAL UNSOLD SET and the previously unsold players are selected randomly.
22. Mark a final-round player SOLD and confirm their franchise purse/squad are updated once. Mark another final-round player UNSOLD and confirm they are not selected again.
23. Confirm the flow changes to ALL SETS COMPLETE after the final unsold round is exhausted.
24. Undo an unsold result in the final round and confirm that player becomes eligible again; undo a sold result and confirm the player returns to the unsold pool without changing the original regular-set sequence.
25. Reset the auction and confirm the next run starts from SET 01 with a clean set/phase state.
26. Verify the admin and LED display show the same active set / final unsold / completed status on separate browsers.


## Quota and sold-player recovery regression checks (27 Dec 2026)
27. Sign in once and confirm the admin initializes one set of collection listeners; repeated auth-state notifications must not register duplicate listeners.
28. Confirm auction admin startup does not perform a one-shot read of entries/franchises/sets followed by a duplicate initial listener read.
29. Open the LED display and confirm it reads only the currently active `publicPlayers/{playerId}` record, not the full publicPlayers collection.
30. While paused, reload the admin page once and confirm the paused state remains unchanged; do not run reset.
31. Edit a sold player's price. Verify the winning franchise remaining purse and total spent change by the exact price difference; squad count remains unchanged.
32. Mark a sold player UNSOLD. Verify the winning franchise receives the full sold price refund, total spent decreases, squad count decreases, and player enters the unsold pool.
33. Re-auction a sold player. Verify the previous franchise is refunded, the player becomes the current player with base price, and no second team is charged until SOLD again.
34. Undo each recovery action once and verify the player record and franchise totals return to their exact previous values.
35. Test recovery while another player is active: re-auction must not replace an unfinished active player.
36. If Firestore returns `resource-exhausted`, confirm the UI warns the operator and does not start an aggressive retry loop. Validate again after quota is restored.
