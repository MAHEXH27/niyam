# Niyam — Civic Road Safety, Waiver & Rewards App

**Niyam** is an interactive, open-source mobile-first web app designed for Indian two-wheeler riders. It brings together verified vehicle documents, insurance-backed minor e-challan waivers, visual traffic-safety lessons, daily riding streaks, and a rewards store for safety gear.

> **Demo Notice:** All user profiles, challans, documents, payments, and QR scans in this repository use mock sample data for interactive demonstration. No real payments or government API calls are made.

## Features

- **Onboarding & Quick Setup:** 3-step intro tour plus helmet, insurance shield, and DigiLocker setup checklist.
- **Home Dashboard:** Points balance, Gold-to-Platinum tier progress, active streak shortcut, and live waiver banner.
- **Fine Waiver Checkout:** Interactive breakdown showing an example `₹1,000` e-challan with an `85%` (`₹850`) Acko Safe-Rider waiver and `₹150` co-pay flow.
- **Documents Vault:** DigiLocker-style cards for RC, Driving License, Insurance, and PUC with quick officer QR preview.
- **Safety Academy (Interactive Quiz):** Coursera-style traffic-safety modules with instant explanations, progress bars, and points earned on completion.
- **Rewards Store:** Filterable product catalog (Safety, Accessories, Parking, Vouchers), sort by points, favorites, product detail views, and a working cart that deducts points on redeem.
- **Streaks & Statistics:** Interactive weekly ride-score bar chart, safe-km metrics, and milestone tracker.
- **Scan Tab:** Simulated roadside QR verification flow with instant links to Documents and Waiver status.

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```text
src/
├── components/     # Reusable phone shell, status bar, header, bottom navigation
├── data/           # Demo user, documents, store catalog, weekly stats & quiz modules
├── screens/        # Home, Onboarding, Fine Waiver, Docs, Scan, Stats, Profile, Store, Academy
├── App.jsx         # Main app state & navigation controller
└── index.css       # Niyam color tokens & responsive 402×874 mobile frame styling
public/
└── images/         # Custom visual assets for onboarding, store products, and quiz modules
```

## License

Released under the [MIT License](LICENSE).
