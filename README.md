# ANYREFORM Pilates Studio Website

A premium, high-conversion Pilates booking website built with Next.js, Tailwind CSS, and shadcn/ui.

## Features

- **Video Hero**: Fullscreen video background with compelling CTA
- **Scroll Animations**: Smooth reveal animations using Framer Motion
- **Interactive Scheduler**: Calendar-based class booking with glowing effects
- **Particle Effects**: Click-triggered particle animations for delight
- **Email Capture**: 10% off promotion with newsletter signup
- **Dark Mode**: Tiffany blue palette for dark mode (toggle via system preference)

## Tech Stack

- Next.js 14+ (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Framer Motion
- date-fns
- Lucide React icons

## Quick Start

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Build for Production

```bash
# Create production build
npm run build

# Output will be in /dist folder
```

## Deploy to Vercel

### Option 1: Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

### Option 2: Git + Vercel Dashboard

1. Push code to GitHub
2. Import project in Vercel dashboard
3. Build settings will auto-detect Next.js
4. Deploy

### Option 3: Manual Upload

```bash
# Build locally
npm run build

# Drag and drop the /dist folder to Vercel dashboard
```

## Project Structure

```
my-app/
├── app/
│   ├── globals.css          # Custom styles + color palette
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main landing page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── glowing-effect.tsx   # Glowing hover animation
│   ├── click-particles.tsx  # Particle effect on click
│   ├── scroll-animations.tsx # Scroll reveal components
│   └── scheduler.tsx        # Main booking scheduler
├── public/
│   ├── *.png                # Pilates/yoga images
│   └── hero-video.mov       # Hero background video
└── lib/
    └── utils.ts             # Utility functions
```

## Color Palette

### Light Mode (Default)
- Background: Light beige (#f5f2ed)
- Primary: Teal (#0d9488)
- Text: Dark stone (#1a1a1a)

### Dark Mode
- Background: Tiffany blue dark (#0d2b2a)
- Primary: Bright teal (#2dd4bf)
- Text: Off-white (#f0fdfa)

## User Flow

1. **Land**: User sees video hero with "Book Your First Class" CTA
2. **Scroll**: Animations reveal studio, instructors, offers
3. **Engage**: Email capture for 10% off
4. **Book**: Calendar → Class selection → Form → Confirmation
5. **Complete**: Under 15 seconds from landing to booking

## Mock Data

Class schedule data is mocked in `components/scheduler.tsx`. 
Replace with real API integration:

```typescript
// Replace mockClasses with API call
const classes = await fetch('/api/classes?date=' + selectedDate);
```

## Booking API Integration

The booking form currently shows a confirmation UI. 
To integrate with a real backend:

1. Create API route: `app/api/book/route.ts`
2. Replace mock submission in scheduler.tsx
3. Add loading states and error handling

## Performance

- Static export for fast CDN delivery
- Optimized images with Next.js Image component
- Lazy loaded scheduler component
- Minimal JavaScript bundle

## License

Built for ANYREFORM Pilates Studio.
