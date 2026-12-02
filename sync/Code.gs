/**
 * Dry Fire Programs: Google Sheets sync
 * Paste this whole file into Extensions > Apps Script of your Google Sheet.
 * 1. Change SYNC_KEY below to your own secret phrase (letters and numbers, 12+ characters).
 * 2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
 * 3. Copy the Web app URL (ends in /exec) and your key into the app's Sync section.
 */
const SYNC_KEY = 'DeShawn-Johnson-Weekly-Workout-Tracker';

const DATA_SHEET = '_sync_data';   // hidden: the app's full saved data, in chunks
const LOG_SHEET = 'Activity log';  // readable copy of the activity log
const CHUNK = 40000;               // stays under the 50,000 character cell limit

function doGet(e) { return handle_(e && e.parameter ? e.parameter : {}); }

function doPost(e) {
  let p = {};
  try { p = JSON.parse(e.postData.contents); } catch (err) { return out_({ ok: false, error: 'Bad request' }); }
  return handle_(p);
}

function handle_(p) {
  if (SYNC_KEY.indexOf('CHANGE-ME') === 0) return out_({ ok: false, error: 'Set SYNC_KEY in the script, then deploy a new version.' });
  if (p.key !== SYNC_KEY) return out_({ ok: false, error: 'Wrong sync key' });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const props = PropertiesService.getScriptProperties();
    const version = Number(props.getProperty('version') || 0);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const action = p.action || 'pull';
    if (action === 'ping') return out_({ ok: true, version: version, updated: props.getProperty('updated') || null });
    if (action === 'pull') return out_({ ok: true, version: version, updated: props.getProperty('updated') || null, data: version ? readData_(ss) : null });
    if (action === 'push') {
      if (Number(p.base || 0) !== version) {
        return out_({ ok: false, conflict: true, version: version, data: version ? readData_(ss) : null });
      }
      if (typeof p.data !== 'string' || !p.data) return out_({ ok: false, error: 'No data' });
      writeData_(ss, p.data);
      if (Array.isArray(p.rows) && Array.isArray(p.header)) writeLog_(ss, p.header, p.rows);
      const next = version + 1, now = new Date().toISOString();
      props.setProperty('version', String(next));
      props.setProperty('updated', now);
      return out_({ ok: true, version: next, updated: now });
    }
    return out_({ ok: false, error: 'Unknown action' });
  } finally {
    lock.releaseLock();
  }
}

function readData_(ss) {
  const sh = ss.getSheetByName(DATA_SHEET);
  if (!sh || sh.getLastRow() < 1) return null;
  return sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(function (r) { return String(r[0]); }).join('');
}

function writeData_(ss, text) {
  let sh = ss.getSheetByName(DATA_SHEET);
  if (!sh) { sh = ss.insertSheet(DATA_SHEET); sh.hideSheet(); }
  sh.clearContents();
  const rows = [];
  for (let i = 0; i < text.length; i += CHUNK) rows.push([text.slice(i, i + CHUNK)]);
  sh.getRange(1, 1, rows.length, 1).setNumberFormat('@').setValues(rows);
}

function writeLog_(ss, header, rows) {
  let sh = ss.getSheetByName(LOG_SHEET);
  if (!sh) sh = ss.insertSheet(LOG_SHEET, 0);
  sh.clearContents();
  const all = [header].concat(rows.map(function (r) {
    return header.map(function (_, i) { return r[i] == null ? '' : r[i]; });
  }));
  sh.getRange(1, 1, all.length, header.length).setValues(all);
  sh.setFrozenRows(1);
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
