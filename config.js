/**
 * Site Configuration
 * ------------------
 * 1. Deploy `google-apps-script/Code.gs` as a Google Apps Script Web App
 *    linked to your Google Sheet (see README.md for step-by-step instructions).
 * 2. Paste the deployed Web App URL (ending in `/exec`) into `GOOGLE_SCRIPT_URL`.
 *
 * While `GOOGLE_SCRIPT_URL` is empty, the page runs in demo mode: submissions
 * are saved to browser localStorage so you can test the flow and export a CSV.
 */
window.APP_CONFIG = {
  GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbwJMNaanj1_gOlltyEc54cZRX4fwbl8r1IWPI0KKI0xvQwGTaxfAVsbKZbspX_MzSne/exec',
  DEFAULT_LANGUAGE: 'en', // 'en' | 'ar' | 'fr' | 'es'
  VIDEO_MODE: 'loop',     // 'loop' | 'once'
};
