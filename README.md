# Jachai (যাচাই) — আগে যাচাই, পরে লেনদেন

**Verify before you transact.** A Bangla-first financial-safety web app for people who use bKash, Nagad, Rocket, banks and MFIs.
Built by **The Citadel’s Jesters** for **Aethermind 2026** (Bangladesh).

> **Prototype notice:** frontend only, simulated data, no backend. It never connects to any real wallet, bank or MFI, and never asks for a PIN, OTP, password, NID or credentials.

## Problem statement
People in Bangladesh lose money to fake SMS, calls, links and “customer support” impersonation. Awareness posters exist, but after an incident many users don’t know what to say, whom to contact, or how to follow up — so complaints are never made or are incomplete.

**Core promise:** Jachai turns a confusing financial-scam incident into a clear, correctly routed, trackable complaint.

## Features
- Landing page, home dashboard, provider selector (bKash, Nagad, Rocket, Bank, MFI), emergency-help sheet
- **Message checker** (SMS / call / link / payment request / QR text) with a client-side rule-based warning-sign detector that highlights flagged phrases; uses careful wording and never accuses a sender
- **Fee & deduction explainer** (sample: bKash, Cash out, ৳5,000, ৳95) with a simulated, informational result
- **5-step complaint wizard** with validation; blocks entry of real PIN/OTP values
- **Complaint preview** in Bangla: copy to clipboard, PDF (print → “Save as PDF”), official-help dialog, save
- **Complaint tracker** with a 6-stage *simulated* timeline (demo “next step” button); data kept in `localStorage`
- **Official support routing** with provider-specific official-source links; Nagad uses a verification fallback rather than an unverified number
- **Safety learning** — 6 lessons with detail pages
- **Institution dashboard** with anonymized dummy data and a provider filter
- Responsive: mobile bottom navigation, desktop top navigation; keyboard-friendly, labelled controls, visible focus, reduced-motion support

## Demo flows
1. **Main:** Landing → বার্তা যাচাই করুন → *উদাহরণ বার্তা দিন* → যাচাই করুন → High-risk result → অভিযোগ তৈরি করুন → complete wizard → Preview → সংরক্ষণ করুন → Tracker
2. **Fee:** Home → ফি বা কর্তন বুঝুন → হিসাব করুন → ফি সংক্রান্ত অভিযোগ তৈরি করুন → wizard (prefilled)
3. **Learning:** Home → সব দেখুন / শিখুন → open a lesson
4. **Institutions:** top menu “প্রতিষ্ঠান” (`#/institution`)

## Tech stack
React 18, Vite 5, plain CSS, a tiny hash router (no router library). Tests: Vitest + React Testing Library (jsdom).

## Install & run
```bash
npm install
npm run dev        # http://localhost:5173
npm test           # 8 flow tests
```

## Production build
```bash
npm run build      # outputs dist/
npm run preview
```

## Deployment
Hash routing + relative base (`./`) means no server rewrites are needed.
- **Vercel:** import the repo → framework “Vite” → build `npm run build`, output `dist`.
- **Netlify:** import the repo (`netlify.toml` included) or drag-and-drop the `dist/` folder.
- **GitHub Pages:** push to `main` (workflow in `.github/workflows/pages.yml`) and set Pages source to “GitHub Actions”.

## Project structure
```
src/components  reusable UI (Button, TextField, ProviderSelect, RiskBadge, Timeline, SafetyCard, Modal, States, Layout…)
src/pages       Landing, Home, Checker, Result, Fee, Wizard, Preview, Tracker, Learn, Dashboard
src/data        simulated content + rule-based analyzer
src/styles      global.css
src/assets      (reserved)
```

## Prototype limitations & simulated-data disclosure
- All complaints, statuses, dashboard figures, transaction IDs and helpline numbers are **simulated**. Helpline numbers must be confirmed on each provider’s official app/website.
- The risk analysis is a simple keyword/pattern heuristic, not a fraud model; it is informational only.
- Fee results do not compare against real tariffs.
- Complaints are saved only in the browser’s `localStorage`; nothing is submitted anywhere.
- The official-support page opens provider/regulator websites in a new tab; it does not call, submit, or transmit complaint data.
- The “PDF” button uses the browser print dialog.
- Google Fonts (Noto Sans Bengali) is loaded from the network; a system Bengali font is the fallback offline.

## AI tools & APIs disclosure
- **AI tools used:** Claude (Anthropic) was used to help design the UI/UX, generate and refactor the code, write the tests and draft this README. All output was reviewed and run by the team.
- **AI/ML APIs used at runtime:** **none.** The app makes no calls to any AI model or backend. The message "risk check" is a local, rule-based keyword heuristic in `src/data/analyzer.js`.
- **Other network use:** only the Google Fonts stylesheet (Noto Sans Bengali).
- **Data:** all content and figures are simulated; no real personal or financial data is used.

## Libraries & APIs
React, ReactDOM, Vite, @vitejs/plugin-react, Vitest, jsdom, React Testing Library. **APIs:** none (Google Fonts stylesheet only).

## SDG alignment
Primary **SDG 1 — No Poverty, Target 1.4** (access to financial services). Secondary: **SDG 8.10**, **SDG 10**, **SDG 16**.

## Verified support sources used in the prototype

- [bKash security guidance](https://www.bkash.com/en/page/security-tips) lists helpline 16247.
- [Rocket official FAQ](https://www.dutchbanglabank.com/rocket/faq.html) lists customer service 16216.
- [Bangladesh Police hotline list](https://www.police.gov.bd/en/hot_line_number) lists 999 as the national emergency service.
- Nagad is intentionally shown with an official-app/website verification fallback until its current number is confirmed directly from Nagad.

## License
Released under the [MIT License](LICENSE).

## Team
The Citadel’s Jesters
