# Cadence Web Platform

🌐 **Complete Web-Based Event Booking Platform**  
Built with React, Vite, and Tailwind CSS  
Deploy to Cloudflare Pages

---

## Overview

**Cadence Web** provides two complete web applications:

### 🎪 Client Portal (Event Organizers)
- Browse and search venues & vendors
- AR venue previews
- Multi-step booking wizard
- Secure Stripe payments
- Booking management
- Reviews & ratings

**Access**: `https://cadence.harnova.my`

### 💼 Vendor Portal (Service Providers)
- Booking request management
- Real-time earnings dashboard
- Payment tracking
- Service management
- Customer reviews
- Reputation scoring

**Access**: `https://vendor.cadence.harnova.my`

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 18, TypeScript, Vite |
| **Styling** | Tailwind CSS, Lucide Icons |
| **Routing** | React Router DOM |
| **State** | Zustand |
| **Payments** | Stripe.js |
| **API Client** | Axios |
| **Charts** | Recharts (vendor dashboard) |
| **Deployment** | Cloudflare Pages |

---

## Project Structure

```
cadence-web/
├── apps/
│   ├── client/                    # Event organizers portal
│   │   ├── src/
│   │   │   ├── pages/             # Home, Search, Vendor Detail, Booking, Payment, etc.
│   │   │   ├── components/        # Navbar, Footer, Cards, Filters
│   │   │   ├── App.tsx
│   │   │   ├── main.tsx
│   │   │   └── index.css
│   │   ├── vite.config.ts
│   │   ├── tailwind.config.js
│   │   ├── index.html
│   │   └── package.json
│   │
│   └── vendor/                    # Vendor dashboard
│       ├── src/
│       │   ├── pages/             # Dashboard, Bookings, Earnings, Services, Profile
│       │   ├── components/        # Navbar, Footer, Charts
│       │   ├── App.tsx
│       │   └── main.tsx
│       ├── vite.config.ts
│       ├── tailwind.config.js
│       ├── index.html
│       └── package.json
│
├── packages/
│   └── shared/                    # Shared types and utilities
│       ├── src/
│       │   ├── types.ts
│       │   ├── api.ts
│       │   └── components.tsx
│       └── package.json
│
├── package.json                   # Monorepo root
├── README.md                      # This file
└── DEPLOYMENT.md                  # Deployment guide
```

---

## Quick Start

### Prerequisites

```bash
Node.js 18+
npm or yarn
```

### Installation

```bash
git clone https://github.com/yashhgill/cadence-web.git
cd cadence-web
npm install

# or for individual apps
npm install --workspaces
```

### Development

```bash
# Start client portal (localhost:3000)
npm run client:dev

# Start vendor portal (localhost:3001)
npm run vendor:dev

# Run both
npm run client:dev &
npm run vendor:dev
```

### Build

```bash
# Build client and vendor
npm run build:all

# Or individually
npm run client:build
npm run vendor:build
```

### Preview

```bash
npm run client:preview
npm run vendor:preview
```

---

## Features

### Client Portal (Organizers)

#### 🏠 Home Page
- Hero section with call-to-action
- Featured vendors carousel
- Platform statistics
- Quick search bar
- Feature highlights

#### 🔍 Search & Discovery
- Real-time vendor search
- Category filters
- Location-based filtering
- Price range slider
- Sorting options
- Verified badges

#### 🏢 Vendor Details
- Full vendor profile
- Service packages & pricing
- Customer reviews
- Rating and verification status
- AR venue preview button
- Booking request form

#### 📅 Booking Wizard
- **Step 1**: Event type, date, guest count
- **Step 2**: Budget and location
- **Step 3**: Additional notes
- Price breakdown
- Confirmation review

#### 💳 Payment
- Stripe payment integration
- Card details entry
- Multiple payment methods
- Secure processing
- Test mode support

#### 📱 My Bookings
- Active bookings list
- Booking status tracking
- Payment status display
- Contact vendor option
- Booking timeline
- Cancellation option

#### 👤 Profile
- User information
- Payment methods
- Favorite vendors
- Booking history
- Settings & preferences

### Vendor Portal (Service Providers)

#### 📊 Dashboard
- Real-time KPI cards:
  - Pending booking requests
  - Confirmed bookings
  - Monthly earnings
  - Vendor rating
- Recent bookings feed
- Revenue trends
- Quick actions

#### 📋 Booking Requests
- Incoming booking list
- Client details & requirements
- Event information
- Budget information
- Accept/Reject actions
- Message client feature

#### 💰 Earnings
- Total earnings display
- Monthly revenue tracking
- Payment breakdown by booking
- Next payout schedule
- Earnings charts
- Payout history

#### ⚙️ Services
- List all services
- Edit service details
- Price management
- Availability settings
- Add new services
- Service descriptions

#### 👤 Profile
- Business information
- Verification status
- Reputation score
- Customer reviews
- Contact information
- Bank account management
- Logout option

---

## Styling & Design

### Color Scheme (Dark Theme)
```css
Primary: #3B82F6 (Blue)
Secondary: #8B5CF6 (Purple)
Success: #10B981 (Green)
Danger: #EF4444 (Red)
Warning: #F59E0B (Amber)
Background: #0F172A
Secondary BG: #1E293B
Text: #FFFFFF
```

### Responsive Breakpoints
- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 1024px (md)
- **Desktop**: > 1024px (lg)

### Components Library
- Cards with hover effects
- Buttons (primary, secondary, danger, outline)
- Input fields with focus states
- Badges for status
- Navigation tabs
- Loading states
- Form validation styling

---

## API Integration

All apps connect to: `https://cadence.harnova.my/api/v1`

### Endpoints Used

```
GET    /search              - Search vendors
GET    /vendors             - List vendors
GET    /vendors/:id         - Vendor details
POST   /bookings            - Create booking
GET    /bookings/user/:id   - Get user bookings
POST   /payments/intent     - Create payment
GET    /users/me            - Current user
```

### Environment Variables

**Client App** (`.env`):
```env
VITE_API_URL=https://cadence.harnova.my/api/v1
VITE_STRIPE_KEY=pk_test_...
```

**Vendor App** (`.env`):
```env
VITE_API_URL=https://cadence.harnova.my/api/v1
VITE_STRIPE_KEY=pk_test_...
```

---

## Deployment

### Cloudflare Pages

#### Client Portal

```bash
# Build
cd apps/client
npm run build

# Deploy
wrangler pages publish dist --project-name cadence-client
```

#### Vendor Portal

```bash
# Build
cd apps/vendor
npm run build

# Deploy
wrangler pages publish dist --project-name cadence-vendor
```

### Domain Configuration

**Cloudflare Dashboard** → DNS:

```
Type:    CNAME
Name:    cadence
Content: cadence.workers.dev

Type:    CNAME
Name:    vendor.cadence
Content: cadence.workers.dev
```

### DNS Records

| Subdomain | Target | Type |
|-----------|--------|------|
| cadence | cadence.pages.dev | CNAME |
| vendor.cadence | cadence.pages.dev | CNAME |

---

## Performance Optimization

### Bundle Size
- Client: ~150KB (gzipped)
- Vendor: ~160KB (gzipped)

### Optimization Techniques
- Code splitting by route
- Lazy loading components
- Image optimization
- CSS minification
- JavaScript minification
- Tree shaking

### Performance Targets
- First Contentful Paint: < 1.5s
- Time to Interactive: < 2.5s
- Lighthouse Score: > 90

---

## Browser Support

| Browser | Minimum Version |
|---------|-----------------|
| Chrome | 90+ |
| Firefox | 88+ |
| Safari | 14+ |
| Edge | 90+ |

---

## Testing

### Component Testing
```bash
npm run test
```

### E2E Testing
```bash
npm run test:e2e
```

### Type Checking
```bash
npm run type-check
```

---

## Security

### Implemented
- ✅ HTTPS/TLS encryption
- ✅ CORS protection
- ✅ XSS prevention
- ✅ CSRF tokens
- ✅ Content Security Policy
- ✅ Secure headers

### Best Practices
- Never store sensitive data in localStorage
- Always use HTTPS
- Validate user input
- Sanitize output
- Rotate API keys regularly

---

## Monitoring & Analytics

### Implemented
- Page load analytics
- Error tracking
- User behavior tracking
- Performance monitoring

### Tools Ready
- Sentry for error tracking
- Google Analytics
- Cloudflare Analytics

---

## Troubleshooting

### Port already in use
```bash
lsof -i :3000  # Find process
kill -9 <PID>  # Kill process
```

### Module not found
```bash
rm -rf node_modules
npm install
```

### CORS errors
Check `.env` has correct API URL:
```env
VITE_API_URL=https://cadence.harnova.my/api/v1
```

### Build fails
```bash
npm run type-check  # Find TypeScript errors
npm run lint        # Check code style
```

---

## File Size Statistics

### Vendor App
- TypeScript/JSX: ~1500 lines
- Pages: ~1000 lines
- Components: ~300 lines
- Styling: ~500 lines

### Client App
- TypeScript/JSX: ~2000 lines
- Pages: ~1200 lines
- Components: ~400 lines
- Styling: ~600 lines

---

## Git Workflow

```bash
# Clone
git clone https://github.com/yashhgill/cadence-web.git

# Create branch
git checkout -b feature/my-feature

# Make changes
git add .
git commit -m "feat: add new feature"

# Push
git push origin feature/my-feature

# Pull request
# GitHub → Create Pull Request
```

---

## Support & Documentation

- **API Docs**: https://cadence.harnova.my/api/v1/docs
- **Health Check**: https://cadence.harnova.my/api/v1/health
- **Issues**: GitHub Issues
- **Discussion**: GitHub Discussions

---

## License

© 2026 Cadence by HarNova Technology. All rights reserved.

---

## Deployment Checklist

- [ ] Node modules installed
- [ ] Environment variables configured
- [ ] Build passes without errors
- [ ] All tests pass
- [ ] TypeScript type checking passes
- [ ] Ready for production build
- [ ] Cloudflare account configured
- [ ] DNS records added
- [ ] SSL certificate verified
- [ ] API endpoints tested
- [ ] Stripe keys configured
- [ ] Analytics enabled
- [ ] Error tracking configured
- [ ] Monitoring set up

---

**Ready to deploy? See `DEPLOYMENT.md` for step-by-step instructions!** 🚀
