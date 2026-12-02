# Sync across devices with Google Sheets

Keeps the same data in the home-screen app, your phone's browser and your computer. Data stays in your own Google account.

## One-time setup (about 10 minutes, on a computer)
1. Go to sheets.google.com and create a blank spreadsheet (for example "Dry Fire Sync").
2. Open Extensions > Apps Script. Delete the sample code and paste all of `Code.gs` (also available in the app under Sync > Setup steps > Copy the sync script).
3. Near the top, replace `CHANGE-ME-to-your-own-secret` with your own sync key (a long phrase with no spaces). Save.
4. Deploy > New deployment > gear icon > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy.
5. Authorize access with your Google account. If Google says the app isn't verified: Advanced > Go to the project (it's your own script).
6. Copy the Web app URL (ends in `/exec`).
7. In the app, open Sync across devices, paste the URL and your key, tap **Connect and sync**.
8. On every other device: tap **Copy connection for another device** on a connected device, paste it into the Web app URL box on the new device, tap **Connect and sync**.

## How it behaves
- Syncs when the app opens, about 4 seconds after each change, when you come back online, and when you tap Sync now.
- Works offline; changes wait and sync later.
- Changes from two devices are merged: activity logs are combined, and each drill, day, R&R session and baseline keeps the most recent change.
- The Sheet gets a readable **Activity log** tab (newest first) plus a hidden `_sync_data` tab the app uses. Don't edit `_sync_data`.

## Changing the script later
Deploy > Manage deployments > pencil > Version: **New version** > Deploy. This keeps the same URL.

## Troubleshooting
- "Wrong sync key": the key in the app doesn't match `SYNC_KEY` in the script.
- "Set SYNC_KEY in the script": you deployed before changing the key. Change it, then deploy a new version.
- "Could not reach the Sheet": no internet, or you're on the Claude preview link (it blocks outside connections; use the GitHub app).
- "did not answer like the sync script": the URL is wrong, doesn't end in /exec, or access isn't set to Anyone.
