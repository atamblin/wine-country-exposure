/**
 * Google Apps Script for the website's "Join our team" form (/photographers).
 *
 * Apps Script project "WCE Photographer Applications Script" (script.google.com, signed in as
 * adrian.tamblin@winecountryexposure.com). It writes to the Google Sheet below.
 * The website sends each application here. This script:
 *   1. adds it as a new row in the "Applications" tab, and
 *   2. emails it to NOTIFY_TO, with Reply going straight to the applicant.
 *
 * After changing this code: Deploy > Manage deployments > edit (pencil) > Version: New version > Deploy.
 * The web app URL stays the same.
 */

// The script sends as adrian.tamblin@. info@ is an alias on that same account, and Gmail files mail
// you send to your own alias under Sent only (never Inbox), so notify the main address instead.
const NOTIFY_TO = "adrian.tamblin@winecountryexposure.com";
// The "WCE Photographer Applications" Google Sheet (the long ID in its URL).
const SHEET_ID = "1logrxv9azLrkY-hn2JfXNIoBOk534SSQSdAQYVK_WxI";
const SHEET_NAME = "Applications";

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const fields = data.fields; // [{ label, value }, ...] in form order

    const ss = SpreadsheetApp.openById(SHEET_ID);
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received"].concat(fields.map((f) => f.label)));
      sheet.setFrozenRows(1);
    }
    // A leading ' stops answers like "=..." from being treated as spreadsheet formulas.
    const safe = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);
    sheet.appendRow([new Date()].concat(fields.map((f) => safe(String(f.value)))));

    MailApp.sendEmail({
      to: NOTIFY_TO,
      replyTo: data.replyTo,
      subject: data.subject,
      body: data.text + "\n\nAll applications: " + ss.getUrl(),
      name: "Wine Country Exposure website",
    });

    return json({ ok: true });
  } catch (err) {
    console.error(err);
    return json({ ok: false });
  }
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
