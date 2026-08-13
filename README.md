# Hacker House Goa 2026 Builder ID & PFP Generator (`#FrameInGoa`)

The official high-performance, client-side digital Builder ID card and Twitter/X PFP frame generator for **Hacker House Goa 2026**.

## 🌟 Key Features

- **⚡ Zero-friction & Zero-login:** 100% client-side rendering with instant real-time visual feedback (<100ms per interaction).
- **🎨 Tropical Cyber Aesthetic:** Goan-beach dark mode theme (`#0A1F16`, `#123326`, `#FFCC00`, `#FF007F`, `#E2B857`) with glassmorphic cards, glowing neon accents, and Devanagari typography (`गोआ`).
- **📸 Flexible Photo Upload & Cropping:** Drag-and-drop support for PNG, JPG, WEBP, and iOS **HEIC** photo conversion (`heic2any`). Interactive zoom (1x-3x) and 360° rotation powered by `react-easy-crop`.
- **🏷️ Customizable Builder Badge:** Name, stack/role quick pills (`FULLSTACK`, `AI ENGINEER`, `SMART CONTRACTS`, `FRONTEND`, `BACKEND`, `DESIGNER`, `FOUNDER`, `DEVOPS`), optional team tag, and auto-generated serial ID (`#GOA-2026-XXXXY`).
- **🎴 3D Interactive Card Preview & 180° Flip:** Mouse spring-physics 3D tilt, mobile device orientation handling (iOS permission prompt included), and 180° card flip displaying event schedule, live QR code (`qrcode.react`), and sponsor badges.
- **📥 High-Res PNG Export Suite:** Single-click 2x retina PNG export for Card Front, Card Back, Both Sides Stitched Composite, and PFP Frame via `html-to-image`.
- **𝕏 Viral Twitter/X Sharing:** One-tap export flow triggering high-res image download, `canvas-confetti` celebration burst, and pre-filled X tweet intent.

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+` (Tested on Node `v24` & npm `v11`)

### Local Setup & Development

1. **Clone & Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Production Build & Verification:**
   ```bash
   npm run build
   ```

---

## ℹ️ Twitter / X Image Sharing Strategy

> **Note on Client-Side X Sharing:** Twitter's Web Intent API (`https://twitter.com/intent/tweet`) does not support programmatically attaching image binary payloads directly via client-side URL parameters. 

To deliver a smooth experience without requiring a backend server:
1. Clicking **𝕏 SHARE TO X (#FrameInGoa)** automatically generates and downloads the high-res PNG pass directly to the user's downloads folder.
2. A `canvas-confetti` burst triggers and a friendly banner notifies the user.
3. The X Web Intent opens with pre-filled event text and hashtag (`#FrameInGoa`), inviting the user to attach their downloaded badge image in one tap.

---

## 🛠️ Centralized Event Configuration (`config/event.ts`)

All event details, branding colors, schedule agendas, sponsor lists, and official links are centralized in [`config/event.ts`](file:///c:/Users/akash/Documents/GitHub/id_card/config/event.ts):

```typescript
export const EVENT_CONFIG = {
  name: "Hacker House Goa 2026",
  dates: "28–31 OCT 2026",
  hashtag: "#FrameInGoa",
  location: "GOA, INDIA",
  officialSiteUrl: "https://hackerhousegoa.xyz", // Replace with launch URL
  primaryColor: "#0A1F16",
  containerColor: "#123326",
  accentColor: "#FFCC00",
  neonPink: "#FF007F",
  goldText: "#E2B857",
  // ...
};
```

---

## 🎨 Asset Replacement Guide

- **Event Schedule & Sponsors:** Edit `schedule` and `sponsors` arrays in [`config/event.ts`](file:///c:/Users/akash/Documents/GitHub/id_card/config/event.ts).
- **Fonts:** Custom Google Fonts (`Fraunces`, `Kalam`, `JetBrains_Mono`, `Inter`) are loaded via `next/font/google` in [`app/layout.tsx`](file:///c:/Users/akash/Documents/GitHub/id_card/app/layout.tsx).
- **Theme Colors & Animations:** Configured via Tailwind CSS v4 `@theme` in [`app/globals.css`](file:///c:/Users/akash/Documents/GitHub/id_card/app/globals.css).
