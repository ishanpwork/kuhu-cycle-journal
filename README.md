# Kuhu — Free-Forever, Offline-First Private Cycle & Period Tracker PWA

**Kuhu** is an open-source, subscription-free, privacy-first cycle and wellness journal built as an installable iOS, Android, and desktop Progressive Web App (PWA).

All logs live **100% locally on your device** in `IndexedDB` — zero accounts required, zero analytics trackers, zero ads, and never expires on iPhone (no Xcode, TestFlight, or 7-day SideStore re-signing needed).

---

## Features

- **Editorial Blush Luxe UI + Custom Indian Sparrow (*Gauraiya*) Mascot:**
  - Open silk-wave hero showing cycle day, exact predicted dates (no year clutter), fertile window, and period dates.
  - 4 built-in WCAG 2.1 AA themes (*Editorial Blush Luxe*, *Lavender & Celestial*, *Sunny Peach & Butter*, *Minimalist Chic*).
  - 3 copy voices (*Warm & cheeky*, *Sweet & cozy*, *Sassy & funny*) + optional discreet naming (*Bloom*).
- **Dual-Range Cycle & Ovulation Engine:**
  - Set your cycle **lower & upper limits** (`18–60d`) via a dual-handle selector—1-tap editable anytime from **Home**, **Insights**, or **Profile**.
  - Scrollable **91-day Home calendar strip** (`-45` to `+45` days) + **Running Insight & Tip strip** with cycle patterns, BBT/sleep tips, Pause/Play control, and optional daily Gemini insight.
  - Weighted moving cycle prediction + 3-over-6 Basal Body Temperature (BBT) shift detection + positive LH surge detection + irregular rhythm awareness + pregnancy week countdown.
- **Import Your Existing History Without Losing Data:**
  - Imports **Flo JSON** exports (`cycles`, `point_events`, `notes`), **CSV**, **Apple Health `export.xml`** (Flow, BBT, Apple Watch Sleeping Wrist Temperature, LH, cervical mucus), and native Kuhu backups.
  - Non-destructive merge keeps any new days already logged in Kuhu.
- **Optional Privacy & Backups:**
  - Optional 4-digit **Secret PIN Lock** (salted SHA-256 via Web Crypto).
  - **1-Tap Native iPhone Backup** (`iOS Share Sheet → Save to Files / iCloud Drive`) + calm 7-day weekly backup nudge.
- **Optional Kuhu AI (BYOK Gemini 2.5 Flash or Self-Hosted Worker Proxy + Offline Chat-to-Log):**
  - Natural-language check-in extraction works **100% offline** with no API key (`"mild cramps, slept 7.5h, temp 36.68"`).
  - Optionally add a free Google AI Studio key in **Profile** (keys stay strictly in local `IndexedDB` and are stripped from exported backups), or deploy [`worker/src/index.ts`](worker/src/index.ts) to Cloudflare Workers with `wrangler secret put GEMINI_API_KEY` and set `VITE_GEMINI_PROXY_URL` so your key stays server-side.
- **Care Circle (1 Trusted Helper Slot + Carer Helper Mode):**
  - Invite **1 trusted helper** (partner, mom, sister, or friend) during setup, via a one-time prompt, or anytime in **Profile → Care Circle** (with Pause, Replace, and instant link revocation).
  - Generates an offline **QR code + end-to-end encrypted shareable link** (`AES-256-GCM` key in URL `#fragment`) that your helper can **Pin to Home Screen**.
  - **Carer Helper Mode** lets them log flow, symptoms, and comfort care, view tailored **Care Advice**, and use **Ask Care AI** without ever seeing private notes, intimacy, or test results—auto-saving cleanly for you with zero morning approval chores (via your optional Worker `CareCircleHub` Durable Object relay, same-device channel, or 1-tap encrypted sync link).
  - Gentle, zero-blame **6-month & tracking-gap check-ins** highlight extra helper coverage and offer **Keep / Replace / Pause**.
- **Apple Watch & iPhone Widget Bridges:**
  - Exports `.ics` (with optional discreet labels like `"Red Moon"` / `"Peak Bloom"`) for Apple Calendar & Watch face complications.
  - Generates a copy-paste **Scriptable** iPhone Home/Lock Screen widget script.

---

## Create One for Yourself or Someone Special (2 Minutes)

### 1. Fork or Use This Template
Click **Use this template → Create a new repository** (or **Fork**) on GitHub.

### 2. Optional: Customize Default Name & Style in 1 File
Edit [`src/config/appConfig.ts`](src/config/appConfig.ts):
```ts
export const APP_CONFIG = {
  appName: 'Kuhu',
  tagline: 'Private Cycle Journal',
  defaultRecipientName: 'Friend', // Change to your/their name, or leave 'Friend' for setup
  defaultTheme: 'rose_cream',
  defaultCopyTone: 'warm_cheeky',
  defaultBrandMode: 'classic', // 'classic' | 'personal' | 'discreet'
  defaultCycleMin: 26,
  defaultCycleMax: 30,
  defaultPeriodLength: 5,
  defaultPepNote: 'Hydrate, rest when you need to, and never apologize for needing snacks.',
};
```
*(Everything can also be changed anytime inside **Profile → Style & voice** once installed.)*

### 3. Deploy Free Forever on GitHub Pages
1. In your GitHub repo, open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push any commit to `main` (or run **Actions → Deploy Kuhu PWA to GitHub Pages → Run workflow**).
4. GitHub builds and hosts your HTTPS URL at `https://<your-username>.github.io/<repo-name>/`.

---

## Install on iPhone (Safari)

1. Open your deployed `https://...` URL directly in **Safari** on iPhone.
2. Tap **Share** (`↑`, or tap **`≡`** / **`⋯`** → **Share** on newer iOS Safari compact bars).
3. Tap **Add to Home Screen** (make sure **Open as Web App** is enabled) → **Add**.

---

## Local Development

```bash
npm install
npm run dev      # Start local dev server
npm test         # Run Vitest unit, security, contrast & functional suite
npm run build    # Type-check + build production bundle into dist/
```

---

## Privacy Disclaimer

Kuhu is a personal wellness and cycle-journaling tool, not a certified medical device or contraceptive method. Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment.
