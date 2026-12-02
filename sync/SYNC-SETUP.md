# Sync across devices with Google Sheets

Keeps the same data in the home-screen app, your phone's browser and your computer. Data stays in your own Google account.

## One-time setup (about 10 minutes, on a computer)
1. Go to sheets.google.com and create a blank spreadsheet (for example "Dry Fire Sync").
2. Open Extensions > Apps Script. Delete the sample code and paste all of `Code.gs` (also available in the app under Sync > Setup steps > Copy the sync script).
3. Near the top, replace `CHANGE-ME-to-your-own-secret` with your own sync key (a long phrase with no spaces). Save.
4. In the function menu at the top of the editor, choose `setup` and click **Run**. Approve the permissions (if Google says the app isn't verified: Advanced > Go to the project). This creates the **Dry Fire Backups** folder in your Drive and the noon and midnight backup schedule.
5. Deploy > New deployment > gear icon > Web app. Execute as: **Me**. Who has access: **Anyone**. Deploy.
6. Authorize access with your Google account. If Google says the app isn't verified: Advanced > Go to the project (it's your own script).
7. Copy the Web app URL (ends in `/exec`).
8. In the app, open Sync across devices, paste the URL and your key, tap **Connect and sync**.
9. On every other device: tap **Copy connection for another device** on a connected device, paste it into the Web app URL box on the new device, tap **Connect and sync**.

## How it behaves
- Syncs when the app opens, about 4 seconds after each change, when you come back online, and when you tap Sync now.
- Works offline; changes wait and sync later.
- Changes from two devices are merged: activity logs are combined, and each drill, day, R&R session and baseline keeps the most recent change.
- The Sheet gets a readable **Activity log** tab (newest first) plus a hidden `_sync_data` tab the app uses. Don't edit `_sync_data`.

## Google Drive backups
- Around noon and midnight (Eastern) every day, the script saves `DryFire-backup-YYYY-MM-DD-HHMM.json` and `.xlsx` to the **Dry Fire Backups** folder. Google runs scheduled jobs within the chosen hour, not on the minute.
- If nothing changed since the last backup, it skips making a new copy and keeps the last one.
- It keeps the newest 62 backups by default (about a month at two a day). Change the number in the app under **Backups to keep**. Older backups go to Drive's trash.
- Tap **Back up to Drive now** in the app for an on-demand backup. It syncs first.
- To restore, download a backup file from Drive and use **Restore from backup** in the app.
- Backups include only what has synced. The app syncs when it's open and online.
- The `.xlsx` copy comes from the app. If a device running an older app version made the last sync, only the `.json` is saved until the next sync from an updated device.

## Updating from the older sync script
Paste the new `Code.gs`, put your own key back on the `SYNC_KEY` line, Save, run `setup` once, then Deploy > Manage deployments > pencil > Version: **New version** > Deploy. The URL stays the same.

## Changing the script later
Deploy > Manage deployments > pencil > Version: **New version** > Deploy. This keeps the same URL.

## Troubleshooting
- "Wrong sync key": the key in the app doesn't match `SYNC_KEY` in the script.
- "Set SYNC_KEY in the script": you deployed before changing the key. Change it, then deploy a new version.
- "Could not reach the Sheet": no internet, or you're on the Claude preview link (it blocks outside connections; use the GitHub app).
- "Update the sync script in your Sheet first": the deployed script is the older version without backups. See Updating above.
- "did not answer like the sync script": the URL is wrong, doesn't end in /exec, or access isn't set to Anyone.
