/**
 * Google Apps Script Web App — Lead Capture to Google Sheets
 * ---------------------------------------------------------
 * Optional: paste your email address into NOTIFY_EMAIL below to receive an
 * instant email alert whenever someone submits the form.
 *
 * Setup:
 *   1. Open your Google Sheet -> Extensions -> Apps Script
 *   2. Paste this entire file into Code.gs -> Save (Ctrl+S)
 *   3. Deploy -> New deployment -> Select type: Web app
 *      - Execute as: Me
 *      - Who has access: Anyone
 *   4. Authorize access and copy the Web App URL (ending in `/exec`)
 *   5. Paste that URL into `GOOGLE_SCRIPT_URL` in `config.js`
 */

const NOTIFY_EMAIL = '';

function doPost(e) {
  const lock = LockService.getScriptLock();

  try {
    lock.waitLock(10000);

    const payload = parsePayload(e);
    const name = String(payload.name || '').trim();
    const jobOrEducation = String(payload.jobOrEducation || '').trim();
    const whatsapp = String(payload.whatsapp || '').trim();
    const language = String(payload.language || '').trim();
    const submittedAt = payload.submittedAt ? new Date(payload.submittedAt) : new Date();
    const timestamp = isNaN(submittedAt.getTime()) ? new Date() : submittedAt;

    if (!name || !jobOrEducation || !whatsapp) {
      return jsonResponse({
        status: 'error',
        message: 'Missing required fields (name, jobOrEducation, whatsapp).',
      });
    }

    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Add header row on an empty sheet
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Timestamp',
        'Name',
        'Job or Education',
        'WhatsApp',
        'WhatsApp Chat',
        'Language',
        'Status',
      ]);
      sheet.getRange(1, 1, 1, 7).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const nextRow = sheet.getLastRow() + 1;
    const waUrl = buildWhatsappUrl(whatsapp);

    // Format WhatsApp cell as plain text BEFORE writing so "+20..." is never treated
    // as a formula and leading zeros are preserved.
    sheet.getRange(nextRow, 4).setNumberFormat('@');

    sheet.getRange(nextRow, 1, 1, 7).setValues([
      [timestamp, name, jobOrEducation, whatsapp, '', language, 'New'],
    ]);

    // Use RichTextValue instead of =HYPERLINK so links work in every Sheet locale
    if (waUrl) {
      const richLink = SpreadsheetApp.newRichTextValue()
        .setText('Open WhatsApp')
        .setLinkUrl(waUrl)
        .build();
      sheet.getRange(nextRow, 5).setRichTextValue(richLink);
    }

    // Optional instant email alert (wrapped so mail errors never block lead capture)
    const recipient = String(NOTIFY_EMAIL || '').trim();
    if (recipient) {
      try {
        const lines = [
          'A new lead just submitted your website form:',
          '',
          'Name: ' + name,
          'Job or Education: ' + jobOrEducation,
          'WhatsApp: ' + whatsapp,
          'Language: ' + (language || 'n/a'),
          waUrl ? 'Chat link: ' + waUrl : '',
          'Time: ' + timestamp.toISOString(),
        ].filter(Boolean);

        MailApp.sendEmail({
          to: recipient,
          subject: 'New Lead: ' + name,
          body: lines.join('\n'),
        });
      } catch (_) {
        // Ignore email errors so the submission is still confirmed as saved
      }
    }

    return jsonResponse({
      status: 'ok',
      row: nextRow,
    });
  } catch (err) {
    return jsonResponse({
      status: 'error',
      message: err && err.message ? err.message : 'Unexpected server error.',
    });
  } finally {
    if (lock.hasLock()) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return jsonResponse({
    status: 'ok',
    service: 'lead-capture',
    timestamp: new Date().toISOString(),
  });
}

function buildWhatsappUrl(whatsapp) {
  let digits = String(whatsapp || '').replace(/\D/g, '');
  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  return digits ? 'https://wa.me/' + digits : '';
}

function parsePayload(e) {
  if (e && e.postData && e.postData.contents) {
    try {
      return JSON.parse(e.postData.contents);
    } catch (_) {
      // Fall back to form parameters below
    }
  }
  return (e && e.parameter) || {};
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
