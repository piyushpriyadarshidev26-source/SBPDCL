# SBPDCL Smart Grid — Demo Dashboard

A modern, responsive smart electricity meter monitoring dashboard built with React + Vite, Tailwind CSS, React Three Fiber / Drei, Recharts and Lucide React.

> **Important:** This is a front-end demonstration. All meter readings, consumer details, tariff values, alerts and recharge outcomes are simulated. It is not an official SBPDCL product and is not connected to an actual smart meter, SBPDCL backend, bill-generation service, UPI provider or card processor. The “Download bill” action downloads a clearly labelled demo text statement, not an official PDF bill.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
  components/
    Meter3DScene.jsx       # React Three Fiber meter / house / animated energy particles
    TelemetryCards.jsx     # Balance, active load, consumption and power quality KPIs
    UsageCharts.jsx        # Live curve, usage trends and appliance split
    RechargeModal.jsx      # Demo-only recharge modal
  hooks/
    useLiveMeterData.js    # Simulated telemetry and live chart series
  App.jsx                 # Dashboard composition, consumer selector, alerts and tariff
  main.jsx
  styles.css
```

## Before connecting real services

- Replace `useLiveMeterData.js` with an authenticated API/WebSocket integration.
- Fetch consumer, meter, tariff and bill details from an authorised SBPDCL service.
- Use server-side validation and an approved payment gateway; never collect or store card/UPI credentials in this front end.
- Replace the illustrative tariff slab/rate values with the current official tariff schedule and subsidy rules.
- Add loading, stale-data, offline, error and accessibility states for the production telemetry contract.
