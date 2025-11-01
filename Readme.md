# MLM Network PWA - Deployment & Setup Guide

## Overview

MLM Network is a professional Progressive Web App (PWA) designed for multi-level marketing network management. It provides features for member management, wallet transactions, genealogy tracking, referral management, analytics reporting, and administrative controls.

**Technology Stack:**
- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion (animations)
- Recharts (analytics)
- Vercel deployment

---

## Features

### Core Features (8 Implemented)
1. **Dashboard** - Network overview with earnings summary, member counts, and quick actions
2. **My Network** - Hierarchical tree view of downline structure with expandable nodes
3. **E-Wallet** - Wallet balance, transaction history, add/withdraw money functionality
4. **Referrals** - Referral link sharing, direct referral tracking, and referral statistics
5. **Reports & Analytics** - Visual charts for earnings trends, member distribution, and network growth
6. **Admin Dashboard** - Separate admin portal for system monitoring and transaction management
7. **Payment Integration** - Support for UPI, Paytm, Net Banking payment methods
8. **Member Management** - Add members, track status, manage downline hierarchy

### PWA Capabilities
- ✅ Installable as native app on Android & iOS
- ✅ Offline-first with Service Worker
- ✅ App icon and splash screen
- ✅ Fast load times and smooth animations
- ✅ Mobile-optimized responsive design

---

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn package manager
- Git (for version control)
- Vercel account (for deployment)

### Installation

#### Option 1: Using shadcn CLI (Recommended)

\`\`\`bash
# Install shadcn CLI globally
npx shadcn-cli@latest init

# Follow the prompts:
# - Choose TypeScript: yes
# - Use ESM: yes
# - Configure tailwind: yes
# - Install dependencies: yes

# Clone or download the project files into your project directory
\`\`\`

#### Option 2: Manual Setup

\`\`\`bash
# Clone the repository
git clone <your-repo-url>
cd mlm-network-pwa

# Install dependencies
npm install
# or
yarn install

# Set up environment variables (if any)
cp .env.local.example .env.local
\`\`\`

### Running Locally

#### Development Server
\`\`\`bash
# Start development server with hot reload
npm run dev
# or
yarn dev

# Open in browser: http://localhost:3000
\`\`\`

#### Build for Production
\`\`\`bash
# Create optimized production build
npm run build

# Start production server locally
npm start
\`\`\`

#### View Analytics (Optional)
\`\`\`bash
# The app uses Vercel Analytics
# No additional setup needed - automatically tracked when deployed to Vercel
\`\`\`

---

## Project Structure

\`\`\`
mlm-network-pwa/
├── app/
│   ├── layout.tsx              # Root layout with PWA manifest
│   ├── globals.css             # Global styles & Tailwind config
│   ├── page.tsx                # Landing page with splash screen
│   ├── dashboard/
│   │   └── page.tsx            # Dashboard/home page
│   ├── network/
│   │   └── page.tsx            # My Network collapsible tree view
│   ├── wallet/
│   │   └── page.tsx            # E-wallet with transactions
│   ├── referrals/
│   │   └── page.tsx            # Referrals tracking page
│   ├── reports/
│   │   └── page.tsx            # Analytics & charts page
│   ├── admin/
│   │   └── page.tsx            # Admin dashboard
│   ├── payment/
│   │   └── page.tsx            # Payment page with methods
│   ├── profile/
│   │   └── page.tsx            # User profile page
│   └── login/
│       └── page.tsx            # Login page
│
├── components/
│   ├── bottom-nav.tsx          # Navigation bar with 6 tabs
│   ├── splash-screen.tsx       # Loading splash screen
│   ├── login-page.tsx          # Login form component
│   ├── dashboard-header.tsx    # Dashboard header
│   ├── summary-card.tsx        # Statistics card component
│   ├── wallet-balance.tsx      # Wallet display card
│   ├── transaction-item.tsx    # Transaction list item
│   ├── referral-item.tsx       # Referral list item
│   ├── collapsible-network-tree.tsx  # Expandable tree nodes
│   ├── payment-options.tsx     # Payment method selector
│   └── [other components]/
│
├── lib/
│   ├── mock-data.ts            # Sample data for demo
│   └── utils.ts                # Utility functions
│
├── public/
│   ├── manifest.json           # PWA manifest file
│   ├── service-worker.js       # Service worker for offline support
│   ├── icon-192.png            # App icon 192x192
│   ├── icon-512.png            # App icon 512x512
│   ├── icon-192-maskable.png   # Maskable icon for adaptive displays
│   └── [other assets]/
│
├── next.config.mjs             # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── package.json                # Project dependencies
└── README.md                   # This file
\`\`\`

---

## Deployment to Vercel

### Option 1: Direct Vercel Platform (Easiest)

#### Step 1: Connect GitHub Repository
\`\`\`bash
# Push your project to GitHub
git add .
git commit -m "Initial commit"
git push origin main
\`\`\`

#### Step 2: Import Project to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Choose your GitHub repository
5. Click "Import"

#### Step 3: Configure & Deploy
1. Vercel will auto-detect Next.js configuration
2. Click "Deploy"
3. Wait for build to complete (2-5 minutes)
4. Your app is now live! Share the provided URL

### Option 2: Using Vercel CLI

\`\`\`bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel account
vercel login

# Deploy from project directory
vercel

# Follow the prompts:
# - Link to existing project? (no for first deployment)
# - What's your project's name? (mlm-network-pwa)
# - In which directory? (.)
# - Want to modify? (no)

# Production deployment
vercel --prod
\`\`\`

### Option 3: GitHub Actions (CI/CD)

Create `.github/workflows/deploy.yml`:

\`\`\`yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
\`\`\`

---

## Environment Variables

Currently, the app uses mock data and doesn't require environment variables. However, if you plan to add backend integration, add these to Vercel:

1. Go to Vercel project dashboard
2. Settings → Environment Variables
3. Add variables as needed:

\`\`\`
DATABASE_URL=your_database_url
API_KEY=your_api_key
NEXT_PUBLIC_APP_URL=https://your-domain.com
\`\`\`

---

## PWA Installation

### On Android
1. Open app in Chrome
2. Tap menu (3 dots) → "Install app" or "Add to Home screen"
3. Confirm installation
4. App appears as native app in Play Store-like interface

### On iOS
1. Open app in Safari
2. Tap share button (box with arrow)
3. Select "Add to Home Screen"
4. Confirm and tap "Add"
5. App appears as native app on home screen

### Desktop (Windows/Mac/Linux)
1. Open app in Chrome/Edge
2. Click install icon in address bar (or 3 dots → "Install...")
3. Confirm installation
4. App launches as standalone window

---

## Testing

### Local Testing
\`\`\`bash
# Development mode
npm run dev

# Test credentials:
# User: user@mlm.com / password123
# Admin: admin@mlm.com / admin123

# Open http://localhost:3000
\`\`\`

### Production Testing
\`\`\`bash
# Build and test production version
npm run build
npm start

# Open http://localhost:3000
\`\`\`

### PWA Testing
\`\`\`bash
# Use Chrome DevTools to test PWA features
# DevTools → Application → Service Workers
# DevTools → Application → Manifest
# DevTools → Application → Storage (to check localStorage)
\`\`\`

---

## Performance Optimization

### Current Optimizations
- ✅ Next.js Image optimization
- ✅ Code splitting with dynamic imports
- ✅ CSS minification with Tailwind
- ✅ Framer Motion optimizations
- ✅ Service Worker caching strategy
- ✅ Lazy loading components

### Further Optimization
\`\`\`bash
# Run Vercel Analytics
npm install @vercel/analytics

# Check performance metrics
# Dashboard → Analytics → Web Vitals
\`\`\`

---

## Troubleshooting

### Issue: App won't load locally
\`\`\`bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
\`\`\`

### Issue: Service Worker not registering
\`\`\`bash
# Check if service-worker.js exists in /public
# Verify manifest.json is linked in layout.tsx
# Clear browser cache or use Incognito window
\`\`\`

### Issue: Build fails on Vercel
1. Check Node.js version compatibility
2. View build logs in Vercel dashboard
3. Clear cache: Vercel → Settings → Git → Redeploy without cache

### Issue: PWA won't install
1. Must be served over HTTPS (Vercel handles this)
2. Check manifest.json validity
3. Try incognito/private window
4. Check DevTools → Application → Manifest for errors

---

## Mobile-First Design

The app is optimized for mobile displays (max-width: 430px):
- Touch-friendly buttons (min 44x44px)
- Bottom navigation for thumb-reach
- Responsive text sizing
- Optimized images for mobile screens

---

## Security Notes

### Current Demo Security
⚠️ **For Demo/Development Only:**
- Login credentials stored in mock-data.ts
- No backend authentication
- Session via localStorage (not secure for production)

### Production Deployment
For production, implement:
- Backend authentication (JWT tokens)
- Secure API endpoints
- Database for user data
- Encryption for sensitive data
- Rate limiting on APIs
- CORS protection

---

## Customization

### Change App Name
\`\`\`
1. app/layout.tsx → metadata.title
2. public/manifest.json → name, short_name
\`\`\`

### Change Colors
\`\`\`
1. app/globals.css → CSS variables
2. app/layout.tsx → theme-color meta tag
\`\`\`

### Change Payment Methods
\`\`\`
1. components/payment-options.tsx → payment options
2. lib/mock-data.ts → payment providers
\`\`\`

### Add New Features
\`\`\`
1. Create new folder in /app
2. Create page.tsx for route
3. Add component to components/
4. Add to bottom-nav.tsx for navigation
\`\`\`

---

## Support & Issues

### Debug Mode
Add to any page:
\`\`\`typescript
console.log("[v0] Debug info:", data);
\`\`\`

### Check Logs
- Local: Terminal output
- Vercel: Dashboard → Deployments → Logs

### Common Commands
\`\`\`bash
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Check code quality
npm run type-check   # TypeScript checking
\`\`\`

---

## License

This project is provided as-is for demonstration and educational purposes.

---

## Next Steps

1. ✅ Deploy to Vercel
2. 🔧 Customize branding and colors
3. 📱 Install as PWA on devices
4. 🎯 Share demo URL with stakeholders
5. 💾 Connect to backend database
6. 🔐 Implement real authentication
7. 💳 Integrate payment gateway
8. 📊 Add real data from backend

---

**Last Updated:** November 2025
**Version:** 1.0.0
**Status:** Production Ready (Demo)

For questions or issues, check the GitHub issues or contact the development team.
