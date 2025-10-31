# Deployment Guide - Organization Management System

This guide provides step-by-step instructions for deploying the Organization Management System frontend application.

## Prerequisites

Before deployment, ensure you have:

- ✅ Node.js 18+ installed locally
- ✅ A backend API server implemented (see `README.md` for backend requirements)
- ✅ MySQL database set up with `schema.sql`
- ✅ Environment variables configured
- ✅ All security scans passed (see CI/CD workflows)

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

Vercel provides the simplest deployment experience for React applications.

#### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

#### Step 2: Login to Vercel

```bash
vercel login
```

#### Step 3: Deploy

```bash
# From project root
vercel

# For production deployment
vercel --prod
```

#### Step 4: Configure Environment Variables

In the Vercel dashboard:
1. Go to Project Settings → Environment Variables
2. Add:
   - `REACT_APP_API_BASE_URL` = `https://api.yourdomain.com/api`
3. Redeploy to apply changes

#### Vercel Configuration (Optional)

Create `vercel.json` in project root:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "build",
  "devCommand": "npm start",
  "installCommand": "npm install",
  "framework": "vite",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        }
      ]
    }
  ]
}
```

---

### Option 2: Netlify

Netlify is another excellent option for React deployments.

#### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

#### Step 2: Login

```bash
netlify login
```

#### Step 3: Initialize and Deploy

```bash
# Initialize Netlify project
netlify init

# Deploy to production
netlify deploy --prod
```

#### Step 4: Configure Environment Variables

```bash
# Add environment variable
netlify env:set REACT_APP_API_BASE_URL https://api.yourdomain.com/api
```

#### Netlify Configuration

Create `netlify.toml` in project root:

```toml
[build]
  command = "npm run build"
  publish = "build"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

### Option 3: AWS S3 + CloudFront

For enterprise deployments, AWS provides scalability and security.

#### Step 1: Install AWS CLI

```bash
# macOS
brew install awscli

# Linux
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

#### Step 2: Configure AWS Credentials

```bash
aws configure
# Enter AWS Access Key ID, Secret Access Key, Region
```

#### Step 3: Create S3 Bucket

```bash
# Create bucket
aws s3 mb s3://organization-management-frontend

# Enable static website hosting
aws s3 website s3://organization-management-frontend \
  --index-document index.html \
  --error-document index.html
```

#### Step 4: Build and Deploy

```bash
# Build application
npm run build

# Sync to S3
aws s3 sync build/ s3://organization-management-frontend \
  --delete \
  --cache-control max-age=31536000,public

# Invalidate CloudFront cache (if using CloudFront)
aws cloudfront create-invalidation \
  --distribution-id YOUR_DISTRIBUTION_ID \
  --paths "/*"
```

#### Step 5: Set Up CloudFront (Recommended)

1. Create CloudFront distribution
2. Set origin to S3 bucket
3. Configure HTTPS with ACM certificate
4. Set up custom domain (optional)
5. Configure security headers using Lambda@Edge or CloudFront Functions

---

### Option 4: Docker

For containerized deployments.

#### Create Dockerfile

Create `Dockerfile` in project root:

```dockerfile
# Build stage
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=build /app/build /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Add security headers
RUN echo 'add_header X-Frame-Options "DENY";' > /etc/nginx/conf.d/security-headers.conf && \
    echo 'add_header X-Content-Type-Options "nosniff";' >> /etc/nginx/conf.d/security-headers.conf && \
    echo 'add_header X-XSS-Protection "1; mode=block";' >> /etc/nginx/conf.d/security-headers.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### Create nginx.conf

```nginx
server {
    listen 80;
    server_name _;
    root /usr/share/nginx/html;
    index index.html;

    # Security headers
    include /etc/nginx/conf.d/security-headers.conf;

    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # Disable caching for index.html
    location = /index.html {
        add_header Cache-Control "no-cache, no-store, must-revalidate";
    }
}
```

#### Build and Run

```bash
# Build Docker image
docker build -t organization-management-frontend .

# Run container
docker run -p 80:80 organization-management-frontend

# Or use Docker Compose
docker-compose up -d
```

#### docker-compose.yml

```yaml
version: '3.8'

services:
  frontend:
    build: .
    ports:
      - "80:80"
    environment:
      - NODE_ENV=production
    restart: unless-stopped
```

---

## 🔒 Post-Deployment Security Checklist

After deployment, verify the following:

- [ ] **HTTPS Enabled**: Certificate installed and HTTPS enforced
- [ ] **Security Headers Set**:
  ```bash
  curl -I https://yourdomain.com
  ```
  Verify presence of:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `X-XSS-Protection: 1; mode=block`
  - `Strict-Transport-Security: max-age=31536000`
  - `Referrer-Policy: strict-origin-when-cross-origin`

- [ ] **CORS Configured**: Backend allows requests from frontend domain only
- [ ] **Environment Variables Set**: `REACT_APP_API_BASE_URL` points to production API
- [ ] **No Secrets Committed**: Check Git history for accidentally committed secrets
- [ ] **Content Security Policy**: CSP headers configured (if applicable)
- [ ] **Monitoring Enabled**: Set up error tracking (Sentry, LogRocket, etc.)
- [ ] **Analytics Configured**: Google Analytics or similar (if required)

---

## 🧪 Testing Deployment

After deployment, test the following:

### 1. Basic Functionality
- [ ] Application loads at domain
- [ ] All pages accessible (Dashboard, Organizations, etc.)
- [ ] Navigation works correctly
- [ ] API Documentation page loads

### 2. API Integration
- [ ] Backend API reachable
- [ ] Authentication works
- [ ] Data loads correctly
- [ ] CRUD operations function

### 3. Performance
```bash
# Test with Lighthouse
npm install -g lighthouse
lighthouse https://yourdomain.com --view
```

Target scores:
- Performance: 90+
- Accessibility: 100
- Best Practices: 95+
- SEO: 90+

### 4. Security Scan
```bash
# OWASP ZAP scan
docker run -t owasp/zap2docker-stable zap-baseline.py \
  -t https://yourdomain.com
```

### 5. Cross-Browser Testing
- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📊 Monitoring & Maintenance

### Error Tracking

**Sentry Integration** (Recommended):

```bash
npm install @sentry/react @sentry/tracing
```

Add to `main.tsx`:

```typescript
import * as Sentry from "@sentry/react";
import { BrowserTracing } from "@sentry/tracing";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new BrowserTracing()],
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
});
```

### Analytics

**Google Analytics** (Optional):

Add to `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Uptime Monitoring

Set up monitoring with:
- **UptimeRobot** (free, simple)
- **Pingdom** (comprehensive)
- **AWS CloudWatch** (if using AWS)

### Performance Monitoring

Use:
- **Google PageSpeed Insights**
- **WebPageTest**
- **New Relic** (enterprise)

---

## 🔄 CI/CD Pipeline

### GitHub Actions Deployment

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run tests
        run: npm test
      
      - name: Run security scans
        run: npm audit
      
      - name: Build
        run: npm run build
        env:
          REACT_APP_API_BASE_URL: ${{ secrets.API_BASE_URL }}
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🐛 Troubleshooting

### Issue: Application Shows Blank Page

**Solution:**
1. Check browser console for errors
2. Verify build was successful: `npm run build`
3. Check index.html path in deployment
4. Verify environment variables are set

### Issue: API Calls Failing

**Solution:**
1. Check `REACT_APP_API_BASE_URL` is correct
2. Verify CORS settings on backend
3. Check browser network tab for errors
4. Ensure backend is deployed and accessible

### Issue: Routing Not Working

**Solution:**
1. Configure rewrites/redirects on hosting platform
2. Ensure all routes redirect to `index.html`
3. Check `vite.config.ts` for correct base path

### Issue: Security Headers Not Applied

**Solution:**
1. Configure headers at CDN/hosting level (not in React)
2. Verify with: `curl -I https://yourdomain.com`
3. Check platform-specific configuration files

---

## 📞 Support

For deployment issues:
- Email: support@mobilise.com
- Documentation: See `README.md`
- Security: security@mobilise.com

---

**Last Updated**: October 31, 2025  
**Version**: 1.0.0
