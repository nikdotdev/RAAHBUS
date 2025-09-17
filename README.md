# RaahBus Admin Panel (Frontend)

Tech stack: React (Vite), Tailwind CSS, Framer Motion, React Router, Recharts, Mapbox GL.

## Setup

1. Install Node.js LTS.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in project root:

```bash
VITE_MAPBOX_TOKEN=your_mapbox_token
```

4. Run dev server:

```bash
npm run dev
```

## Structure

- `src/components/`: layout, UI, map, tables, modals
- `src/pages/`: Login, Dashboard, Drivers, Buses, Routes, Tracking, Analytics, Alerts
- `src/services/`: API wrappers (dummy endpoints)
- `src/hooks/`: `useAuth`

## Notes

- Replace `BASE_URL` in `src/services/api.js` with backend URL.
- All data is currently mocked client-side; wire to APIs later.

# RaahBus
RaahBus , your one stop solution of your Bus Journey
