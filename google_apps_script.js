// Google Apps Script for Dharmik & Ankita Wedding RSVP Google Sheet
// Paste into Google Sheet -> Extensions -> Apps Script -> Deploy -> Manage deployments -> Edit -> Who has access: Anyone

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, service: 'Dharmik & Ankita Wedding RSVP' }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents || '{}');

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'તારીખ અને સમય (IST)',
        'આપનું શુભ નામ',
        'કુલ મહેમાનોની સંખ્યા',
        'શુભેચ્છા સંદેશ'
      ]);
      sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
    }

    sheet.appendRow([
      data.submitted_at || new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      data.name || '',
      data.guests || 1,
      data.message || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
