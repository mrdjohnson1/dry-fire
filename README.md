# Dry Fire Programs

A free, offline-capable web app for three dry fire training programs. It includes a voice par timer, a session timer, an activity log, reports, backups, and optional Google Sheets sync with automatic Google Drive backups.

**Version:** December 15, 2026 (see [What's new](#whats-new))

> Always dry fire with an unloaded gun and no ammunition in the room.

## Programs
- **Competence:** four weeks, 28 days, two drills a day, with Speed Mode par tracking and Match Mode days. Video demos are on X from [@KingWash1789](https://x.com/KingWash1789).
- **Refinement and Repetition (R&R):** 38 baseline par drills from Steve Anderson's *Refinement and Repetition*, with rep ladders, baseline history, and Standard or Accelerated plans. [Anderson Shooting](https://www.andersonshooting.com/)
- **Additional Dry Fire Drills:** 44 drill sets from the book printed as the *15-Minute Dry-fire Plan*. Each set is a 15-minute block with Beginner, Intermediate and Advanced pars, steps that build on your own par, and par cuts.

## Features
- **Voice par timer:** random start delay, par beep, and the commands "Make ready," "Are you ready?" and "Standby," plus a setup countdown.
- **Drill tools:** 3-rep blocks with automatic par drops (0.00, 0.10 or 0.20), unlimited reps, and practice sets at any par.
- **Pauses:** a break every 3 reps with an adjustable Make ready wait, and Reps in a row for the manual timer.
- **Session timer:** Warm-up, Dry fire or Other; count down or up, with an alarm. It stops the manual timer after the rep in progress.
- **Reports:** Day and Session reports by text or email, with timestamps, total time, reps at each par, practice and unlimited reps, pauses and warm-up time.
- **Activity log:** every action, with export to .xlsx, .csv or .txt.
- **Backup and restore:** .xlsx, .csv or .json files.
- **Google Sheets sync:** across devices, with backups to Google Drive around noon and midnight.

## Install
Open the app's GitHub Pages link, then:
- **iPhone (Safari):** Share > Add to Home Screen
- **Android (Chrome):** menu > Install app
- **Computer (Chrome or Edge):** the install icon in the address bar

It works offline after the first visit. Data is saved in each browser on each device until you set up sync.

## How to use it
The full guide is in the app. Tap **How to use this app** at the top of the app, under the program tabs, or open [`help.html`](help.html).

Quick start:
1. Pick a program with the tabs at the top.
2. **Competence:** choose a day, set a par, tap **Start 3 reps**, then rate the block Successful or Failed.
3. **R&R:** tap **Start session**, record a baseline, then **Run** each ladder step and rate each rep Clean or Miss.
4. **Additional Dry Fire Drills:** pick a drill set and level, tap **Run** on a line, rate each rep Clean or Miss, then **Save round**.
5. Send a **Day report** or **Session report** when you finish.
6. Save a backup, or set up sync.

## Google Sheets sync and Drive backups
The full guide is in the app. Tap **How to create a Google Sheets sync and backup** at the top of the app, or open [`sync.html`](sync.html).

Short version (about 10 minutes, once, on a computer):
1. Create a blank Google Sheet, then open **Extensions > Apps Script**.
2. Replace the code with [`sync/Code.gs`](sync/Code.gs). Set your own key on the `SYNC_KEY` line, keeping the quote marks, then click **Save**.
3. Choose **setup** in the function menu, click **Run**, and approve the permissions. This creates the **Dry Fire Backups** folder and the noon and midnight schedule.
4. Click **Deploy > New deployment > Web app**. Set Execute as **Me** and access to **Anyone**, then copy the `/exec` URL.
5. Open the URL in a browser. You should see `{"ok":false,"error":"Wrong sync key"}`.
6. In the app's **Sync across devices** section, paste the URL and your key, then tap **Connect and sync**.

Keep your key private. Don't put your real key in this repo. After any change to the script, go to **Deploy > Manage deployments**, click the pencil, choose **New version**, and click **Deploy**.

## Host your own copy
1. Fork this repo, or upload these files to a new public repo.
2. Go to **Settings > Pages**, set Source to **Deploy from a branch**, and choose `main` and `/ (root)`.
3. Open the link GitHub gives you.

Each person who uses your link keeps their own data in their own browser. Sync connects only to the Google Sheet they set up.

## Files
| File | Purpose |
|---|---|
| `index.html` | The app |
| `help.html` | How to use this app |
| `sync.html` | How to create a Google Sheets sync and backup |
| `sw.js`, `manifest.json`, `icon-*.png` | Offline use and home screen install |
| `xlsx.mini.min.js` | Spreadsheet export and restore ([SheetJS](https://sheetjs.com/)) |
| `sync/Code.gs` | Google Apps Script for sync and Drive backups |
| `sync/SYNC-SETUP.md` | Sync guide in Markdown |

## Privacy
There are no accounts and no tracking. Data stays in your browser, and in your own Google Sheet and Drive if you set up sync.

## What's new
**December 15, 2026**
- New third tab: Additional Dry Fire Drills, with 44 drill sets, levels per drill set, Time a run to set your par, par cuts, rounds, a 15-minute timer, session reports, and the book's key points.
- Backups, Google Sheets sync and Drive backups include the new tab. Updated `sync/Code.gs` so Drive .json backups save every part of the app.

**December 12, 2026**
- Make ready (s) setting: sets the wait between "Make ready" and "Are you ready?" after a pause.
- Help pages: How to use this app, and How to create a Google Sheets sync and backup, linked at the top of the app under the program tabs.

**December 10, 2026**
- Pause after every 3 reps in practice sets, unlimited reps and the manual timer, with Resume now.
- Reports list practice sets, unlimited reps, pauses and session timer blocks. Pauses are logged.

**December 3, 2026**
- Reps in a row on the manual timer.
- Session timer stops the manual timer after the rep in progress.
- 0.00 par drop option.

**December 2, 2026**
- Google Drive backups at noon and midnight, plus Back up to Drive now.
- Google Sheets sync across devices.

## Credits
- Competence program and video demos: [@KingWash1789](https://x.com/KingWash1789)
- Refinement and Repetition drills: Steve Anderson, *Refinement and Repetition: Dry Fire Drills for Dramatic Improvement*. Drill text in the app is summarized; see the book for diagrams and coaching notes.
- Additional Dry Fire Drills: the book printed as the *15-Minute Dry-fire Plan*. Setups and drills are summarized in the app, with the printed par times, distances and rep counts; see the book for diagrams and the full text.
