# Intro Video Lead-Capture Website

A responsive one-page website featuring your dynamic logo reveal intro video in the background, a 3-field form (**Name**, **Job or Education**, **WhatsApp**), multi-language support (**English**, **العربية** with full RTL, **Français**, **Español**), and direct **Google Sheets** integration via Google Apps Script.

## Project Structure

- `index.html` — One-page layout with background video, video controls, language switcher, and form card.
- `styles.css` — Dark glassmorphic styling with logical CSS properties for clean LTR/RTL flipping.
- `app.js` — Translations, language persistence, validation, video controls, demo mode, and Google Sheets submission.
- `config.js` — Settings for your Google Apps Script URL, default language, and video playback mode.
- `assets/intro.mp4` — Your uploaded background intro video.
- `google-apps-script/Code.gs` — Backend script that appends submissions straight to your Google Sheet.

---

## 1. Preview Locally

From this folder, run a local HTTP server:

```powershell
python -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000) in your browser.

---

## 2. Connect to Google Sheets (1-minute setup)

1. Open [Google Sheets](https://sheets.google.com) and create a new spreadsheet.
2. In the menu, go to **Extensions → Apps Script**.
3. Delete any starter code in `Code.gs`, paste the entire contents of `google-apps-script/Code.gs`, and click **Save** (`Ctrl+S`).
4. Click **Deploy → New deployment**.
5. Click the gear icon next to **Select type** and choose **Web app**.
6. Configure:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
7. Click **Deploy**, authorize access when prompted, and copy the **Web app URL** (it ends in `/exec`).
8. Open `config.js` and paste the URL:
   ```js
   GOOGLE_SCRIPT_URL: 'https://script.google.com/macros/s/YOUR_ID/exec',
   ```

Once configured, the demo-mode footer disappears automatically and every new submission is appended with these 7 columns:

- `Timestamp`
- `Name`
- `Job or Education`
- `WhatsApp` *(formatted as plain text so `+` prefixes and leading zeros are preserved)*
- `WhatsApp Chat` *(one-click `Open WhatsApp` link built via locale-safe `RichTextValue`)*
- `Language`
- `Status` *(defaults to `New` so you can track follow-ups)*

> **Optional instant email alerts:** Set `const NOTIFY_EMAIL = 'you@example.com';` at the top of `google-apps-script/Code.gs` before deploying (or re-deploying) to receive an email with the lead's details and direct WhatsApp chat link on every submission.

> **Updating `Code.gs` later?** Use **Deploy → Manage deployments → Edit → New version → Deploy** so the Web App URL stays the same.

---

## 3. Customize

- **Default language:** Edit `DEFAULT_LANGUAGE` in `config.js` (`'en'`, `'ar'`, `'fr'`, or `'es'`). You can also link directly to a language with `?lang=ar`, `?lang=fr`, etc.
- **Video playback:** Change `VIDEO_MODE` in `config.js` between `'loop'` and `'once'`.
- **Add or edit languages:** Update the `TRANSLATIONS` object in `app.js` and add a matching `<li role="option" data-lang="...">` entry in `index.html`.

---

## 4. Deploy Online

Because this is a static site with zero build step, you can drag-and-drop this folder onto **Netlify Drop**, or deploy it to **Vercel** or **GitHub Pages** in seconds.
