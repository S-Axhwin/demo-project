# AIRPATH 🌬️
> Breathe Smarter, Run Further — A React UI/UX prototype for AQI-aware route planning

## Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Setup

1. **Unzip** the project folder
2. **Open terminal** and navigate into the folder:
   ```bash
   cd airpath
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Start the dev server:**
   ```bash
   npm run dev
   ```
5. **Open your browser** at: `http://localhost:5173`

---

## Screens

| Screen | Description |
|---|---|
| Onboarding | App intro with branding |
| Permission | Location access request |
| Home Dashboard | Live AQI display + Plan Route CTA |
| Route Planner | Activity type, distance, preference selector |
| Map + Route | Generated route with AQI overlay |
| AQI Heatmap | Full-screen pollution heatmap |
| Activity Tracking | Live timer, distance, AQI exposure |
| Post-Activity Summary | Stats + route recap |
| Profile | History + cumulative stats |

## User Flow
`Onboarding → Permission → Home → Planner → Map → Tracking → Summary`

## Tech Stack
- React 18
- Vite 5
- Pure CSS (no Tailwind / UI library needed)
- Google Fonts (Bebas Neue, Space Mono, DM Sans)

## Build for Production
```bash
npm run build
npm run preview
```
