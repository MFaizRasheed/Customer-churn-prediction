# Customer Churn Prediction Dashboard

React frontend for the churn prediction API.

## Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Opens at http://localhost:5173 (port may vary if 5173 is in use)

## Prerequisites

Backend must be running first:
```bash
cd .. && uvicorn backend.app.main:app --reload
```

## Build

```bash
npm run build    # Production build to dist/
npm run preview  # Preview production build
```

## Tech Stack

- Vite
- React 18
- TypeScript
- Tailwind CSS