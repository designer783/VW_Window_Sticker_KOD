# BMW Window Sticker Lookup

> Instantly retrieve the official factory Monroney label for any BMW by VIN — MSRP, factory options, fuel economy, and safety ratings, exactly as the vehicle left the assembly line.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/bmw-window-sticker-lookup)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Styling | Tailwind CSS v4 |
| Animations | Motion (Framer Motion) |
| Icons | Lucide React |
| API | Vercel Serverless Functions (`/api/lookup`) |

---

## Local Development

### Prerequisites
- Node.js ≥ 18
- npm ≥ 9

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/bmw-window-sticker-lookup.git
cd bmw-window-sticker-lookup

# 2. Install dependencies
npm install

# 3. Copy env file and fill in values
cp .env.example .env

# 4. Start the dev server (Express + Vite HMR)
npm run dev
```

The app will be available at **http://localhost:3000**

---

## Deploy to Vercel

### One-Click Deploy
Click the button above ↑

### Manual Deploy

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Environment Variables

Add these in Vercel → Project → Settings → Environment Variables:

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Optional | Google Gemini API key |

---

## Project Structure

```
bmw-window-sticker-lookup/
├── api/
│   └── lookup.ts          # Vercel serverless function (POST /api/lookup)
├── public/
│   └── bmw-window-sticker-hd-sample.png  # Sample sticker image
├── src/
│   ├── App.tsx            # Main app + home page
│   ├── components/        # Page components
│   └── index.css          # Global styles
├── server.ts              # Local dev Express + Vite server
├── vercel.json            # Vercel deployment config
└── vite.config.ts         # Vite bundler config
```

---

## Build

```bash
npm run build     # Outputs to dist/
npm run preview   # Preview the production build locally
```
