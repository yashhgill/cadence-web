# Cadence Web - Deployment Guide

Complete guide to deploy Cadence web apps to Cloudflare Pages.

---

## Prerequisites

- ✅ Cloudflare account with harnova.my zone
- ✅ Node.js 18+
- ✅ Wrangler CLI installed
- ✅ Git repository set up
- ✅ cadence.harnova.my domain configured

---

## Step 1: Local Build & Test

### Build Both Apps

```bash
cd /home/claude/cadence-web

# Install dependencies
npm install --workspaces

# Build client
npm run client:build

# Build vendor
npm run vendor:build

# Preview builds
npm run client:preview  # http://localhost:4173
npm run vendor:preview  # http://localhost:4174
```

### Verify Builds

```bash
# Check output directories
ls apps/client/dist   # Should contain index.html, assets/
ls apps/vendor/dist   # Should contain index.html, assets/

# Verify file sizes
du -sh apps/client/dist
du -sh apps/vendor/dist
```

---

## Step 2: Cloudflare Pages Setup

### Create Projects

**Option A: Via CLI**

```bash
# Client app
cd apps/client
wrangler pages project create cadence-client

# Vendor app
cd apps/vendor
wrangler pages project create cadence-vendor
```

**Option B: Via Dashboard**

1. Go to: https://dash.cloudflare.com
2. Pages → Create project
3. Select "Direct upload"
4. Upload `dist` folder from each app

### Configure Build Settings

**Client App** → Settings → Build configuration:
```
Build command:  npm run client:build
Build output:   apps/client/dist
```

**Vendor App** → Settings → Build configuration:
```
Build command:  npm run vendor:build
Build output:   apps/vendor/dist
```

---

## Step 3: DNS Configuration

### Add CNAME Records

**Cloudflare Dashboard** → harnova.my → DNS:

#### Client Portal
```
Type:    CNAME
Name:    cadence
Content: cadence-client.pages.dev
Proxy:   ☑ Proxied
TTL:     Auto
Status:  Active
```

#### Vendor Portal
```
Type:    CNAME
Name:    vendor.cadence
Content: cadence-vendor.pages.dev
Proxy:   ☑ Proxied
TTL:     Auto
Status:  Active
```

### Verify DNS

```bash
# Check propagation (5-10 minutes)
nslookup cadence.harnova.my
nslookup vendor.cadence.harnova.my

# Should return pages.dev domains
```

---

## Step 4: Environment Configuration

### Client App `.env`

```env
VITE_API_URL=https://cadence.harnova.my/api/v1
VITE_STRIPE_KEY=pk_live_YOUR_KEY
VITE_ANALYTICS_KEY=your_key
```

### Vendor App `.env`

```env
VITE_API_URL=https://cadence.harnova.my/api/v1
VITE_STRIPE_KEY=pk_live_YOUR_KEY
VITE_ANALYTICS_KEY=your_key
```

### Add to Cloudflare Pages

**For each project**:

1. Settings → Environment variables
2. Add production variables:
   - `VITE_API_URL`
   - `VITE_STRIPE_KEY`
   - `VITE_ANALYTICS_KEY`

3. Add preview variables (test keys for staging)

---

## Step 5: Deploy to Production

### Option A: CLI Deployment

```bash
cd /home/claude/cadence-web

# Deploy all
npm run deploy:all

# Or individually
npm run deploy:client
npm run deploy:vendor
```

### Option B: Git Integration

```bash
# Set up auto-deploy (Cloudflare Dashboard)
Pages → cadence-client → Settings → Build & Deployments

# Connect to GitHub
Select repository: yashhgill/cadence-web
Production branch: main
Build command: npm run client:build
Build output: apps/client/dist
```

### Option C: Manual Upload

```bash
# Build locally
npm run build:all

# Upload via dashboard
Cloudflare Dashboard → Pages → Upload files
Select: apps/client/dist
```

---

## Step 6: Verify Deployment

### Test Client Portal

```bash
# Check availability
curl -I https://cadence.harnova.my
# Should return: HTTP/2 200

# Test redirects
curl -L https://cadence.harnova.my
# Should load homepage

# Check assets
curl https://cadence.harnova.my/assets/main.js
# Should return JavaScript
```

### Test Vendor Portal

```bash
curl -I https://vendor.cadence.harnova.my
# Should return: HTTP/2 200
```

### Browser Testing

- **Client**: https://cadence.harnova.my
  - [ ] Homepage loads
  - [ ] Navigation works
  - [ ] Search filters work
  - [ ] Booking form works
  - [ ] Responsive on mobile

- **Vendor**: https://vendor.cadence.harnova.my
  - [ ] Dashboard loads
  - [ ] Bookings list displays
  - [ ] Earnings charts render
  - [ ] Services can be edited
  - [ ] Responsive on mobile

---

## Step 7: SSL/HTTPS Setup

### Automatic (Cloudflare)

Cloudflare automatically:
- Issues SSL certificate
- Handles HTTPS redirect
- Renews before expiration

### Verify Certificate

```bash
# Check SSL status
curl -I https://cadence.harnova.my
# Should show "SSL certificate is valid"

# View certificate details
echo | openssl s_client -servername cadence.harnova.my -connect cadence.harnova.my:443
```

---

## Step 8: Performance & Caching

### Configure Caching

**Cloudflare Dashboard** → Caching → Page Rules:

```
Rule 1 - HTML (No cache)
URL:  cadence.harnova.my/*
Cache Level: Bypass
TTL: 0 seconds

Rule 2 - Assets (Long cache)
URL:  cadence.harnova.my/assets/*
Cache Level: Cache Everything
TTL: 30 days

Rule 3 - API (No cache)
URL:  cadence.harnova.my/api/*
Cache Level: Bypass
TTL: 0 seconds
```

### Enable Compression

**Cloudflare Dashboard** → Speed → Compression:
- ✅ Brotli compression enabled
- ✅ Gzip compression enabled
- ✅ Minify CSS enabled
- ✅ Minify JavaScript enabled
- ✅ Minify HTML enabled

### Performance Targets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 2.5s
- Lighthouse Score: > 90

Check via: Cloudflare Analytics → Web Analytics

---

## Step 9: Monitoring & Analytics

### Enable Analytics

**Cloudflare Dashboard**:

1. Analytics & Logs → Web Analytics
   - ✅ Enable Web Analytics
   - ✅ Track page views
   - ✅ Track interactions

2. Settings → Analytics & reporting
   - ✅ Enable page rule analytics
   - ✅ Enable caching analytics

### Monitor Errors

```bash
# View build logs
wrangler pages deployments list

# View live logs
wrangler pages functions tail --namespace cadence-client

# Check errors in Cloudflare Dashboard
Analytics & Logs → Errors
```

---

## Step 10: Rollback Plan

### If Deployment Fails

```bash
# View deployment history
wrangler pages deployment list

# Revert to previous version
wrangler pages rollback --production

# Or redeploy a specific commit
git checkout <commit-hash>
npm run deploy:all
```

### Quick Fix Checklist

- [ ] Check git log for recent changes
- [ ] Verify environment variables are set
- [ ] Ensure API endpoint is accessible
- [ ] Check for TypeScript errors: `npm run type-check`
- [ ] Check for linting errors: `npm run lint`
- [ ] Clear Cloudflare cache
- [ ] Re-build: `npm run build:all`
- [ ] Re-deploy: `npm run deploy:all`

---

## Deployment Checklist

### Pre-Deployment
- [ ] All tests pass: `npm test`
- [ ] No TypeScript errors: `npm run type-check`
- [ ] Code linting passes: `npm run lint`
- [ ] Build succeeds: `npm run build:all`
- [ ] Local preview works: `npm run client:preview`
- [ ] Environment variables configured
- [ ] API endpoints tested
- [ ] Stripe keys updated

### Deployment
- [ ] DNS records added
- [ ] Cloudflare Pages projects created
- [ ] Git integration configured (optional)
- [ ] Build settings configured
- [ ] Environment variables set in Cloudflare
- [ ] First deploy successful
- [ ] SSL certificate verified

### Post-Deployment
- [ ] Client portal loads: https://cadence.harnova.my
- [ ] Vendor portal loads: https://vendor.cadence.harnova.my
- [ ] All pages accessible
- [ ] API connectivity verified
- [ ] Stripe integration working
- [ ] Error tracking enabled
- [ ] Analytics enabled
- [ ] Performance acceptable
- [ ] Mobile responsive
- [ ] Accessibility verified

---

## Troubleshooting

### 404 Not Found

**Problem**: Pages return 404
**Solution**:
```bash
# Ensure dist has index.html
ls -la apps/client/dist/index.html

# Check build output directory in Cloudflare
Settings → Build configuration → Build output
Should be: apps/client/dist
```

### API Endpoints Not Reachable

**Problem**: "Failed to fetch from API"
**Solution**:
```bash
# Verify API URL in .env
cat apps/client/.env | grep VITE_API_URL

# Test API health
curl https://cadence.harnova.my/api/v1/health

# Check CORS headers
curl -H "Origin: https://cadence.harnova.my" \
  https://cadence.harnova.my/api/v1/health
```

### Assets Not Loading

**Problem**: CSS/JS not loading
**Solution**:
```bash
# Check asset paths in dist
ls -la apps/client/dist/assets/

# View source in browser dev tools
Check if paths are correct
Should be: /assets/main.js not ./assets/main.js
```

### Slow Performance

**Problem**: Pages load slowly
**Solution**:
```bash
# Check bundle size
npm run build:all
du -sh apps/client/dist

# Enable Cloudflare caching
See Step 8

# Verify minification
Check if .map files are not in production dist
```

### CORS Errors

**Problem**: "CORS policy: No 'Access-Control-Allow-Origin' header"
**Solution**:
1. Backend must have CORS enabled
2. Check backend returns correct headers
3. Verify origin matches configured domains

---

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Cadence Web

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - run: npm install --workspaces
      - run: npm run type-check
      - run: npm run build:all
      
      - uses: cloudflare/wrangler-action@v3
        with:
          apiToken: ${{ secrets.CLOUDFLARE_API_TOKEN }}
          accountId: ${{ secrets.CLOUDFLARE_ACCOUNT_ID }}
        env:
          VITE_API_URL: https://cadence.harnova.my/api/v1
```

---

## Production URLs

After deployment:

- **Client Portal**: https://cadence.harnova.my
- **Vendor Portal**: https://vendor.cadence.harnova.my
- **API**: https://cadence.harnova.my/api/v1
- **Health Check**: https://cadence.harnova.my/api/v1/health

---

## Support

For deployment issues:
- Check Cloudflare status: https://status.cloudflare.com
- Review logs: Cloudflare Dashboard → Analytics & Logs
- Check git history: `git log --oneline`
- File GitHub issue with error details

---

**Your web platform is now live! 🚀**
