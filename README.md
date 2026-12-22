# Niyam — Civic Road Safety, Waiver & Rewards App

**Live Demo:** **[mahexh27.github.io/niyam](https://mahexh27.github.io/niyam/)**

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
- **Saved Progress:** Points, completed Academy modules, and paid challan status automatically persist in browser `localStorage`, with a one-tap **Reset Demo Progress** option in Profile.

## Tech Stack

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)
- Automated deployment via **GitHub Actions → GitHub Pages**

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
├── utils/          # Base-path-safe asset URL helper for GitHub Pages
├── App.jsx         # Main app state, localStorage persistence & navigation controller
└── index.css       # Niyam color tokens & responsive 402×874 mobile frame styling
public/
└── images/         # Custom visual assets for onboarding, store products, and quiz modules
.github/
└── workflows/      # GitHub Pages CI/CD deployment workflow
```

## Roadmap

- [ ] Hindi & Marathi language switcher
- [ ] Editable vehicle profile & PUC expiry reminder banner
- [ ] Downloadable PDF challan waiver receipt
- [ ] Installable PWA support for mobile home screens

## Contributing

Contributions, bug reports, and ideas are welcome! Open an issue or submit a pull request to help make Niyam better for everyday riders.

## License

Released under the [MIT License](LICENSE).
