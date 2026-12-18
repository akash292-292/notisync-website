# NotiSync AI — Company Website (`notisync-website`)

Official company website, live interactive product preview, Android UI showcase, Privacy Policy, and Account Deletion portal for **NotiSync AI** (`ai.notisync.app`).

## Contents
- `index.html` — Landing page, interactive phone simulator, PII-redacted v1.0.41 UI gallery, privacy architecture, comparison table, pricing, contact banner, and FAQ.
- `privacy.html` — Play Store–aligned Privacy Policy for on-device inference, Supabase account sync, and PII-free Aptabase analytics.
- `delete-account.html` — Account & Data Deletion guide and `support@notisync.ai` deletion request generator.
- `assets/` — PII-redacted device-framed UI screenshots (`framed-*.png`).
- `styles.css`, `app.js`, `favicon.svg`, `vercel.json`, `.nojekyll` — Zero-build responsive static deployment configuration.

## Local Preview
```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.
