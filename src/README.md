# Organization Management System - Frontend

Enterprise-grade Organization & Geographic Master Management System for **MOBILISE APP LAB LIMITED**. This is a **frontend-only** application built with React + Tailwind CSS following Fluent 2 design principles.

## ⚠️ Important Notice

**This repository contains only the frontend application.** You must implement a backend API server to enable full functionality. See [API Documentation](#api-documentation) below.

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- A backend API server (see [Backend Implementation](#backend-implementation))

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd organization-management

# Install dependencies
npm install

# Configure environment
cp .env.example .env
# Edit .env and set REACT_APP_API_BASE_URL

# Start development server
npm start
```

The application will open at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
├── components/           # React components
│   ├── ui/              # ShadCN UI components
│   ├── Dashboard.tsx    # Main dashboard
│   ├── OrganizationList.tsx
│   ├── GeographicMaster.tsx
│   ├── APIdocs.tsx      # API documentation page
│   └── ...              # Other feature components
├── lib/                 # Utilities and helpers
│   ├── mockData.ts      # Mock data for UI testing
│   ├── securityUtils.ts # Security helpers
│   └── utils.ts
├── services/            # API service layer
│   └── api.js           # API placeholder functions
├── styles/              # Global styles
│   └── globals.css
├── types/               # TypeScript type definitions
├── schema.sql           # MySQL database schema
├── security-checklist.md # Security implementation guide
└── workflows/           # CI/CD workflows
    └── sast-dast.yml    # Security scanning workflow
```

## 🎯 Features

### Core Modules

- **Organizations** - Multi-level organizational hierarchy management
- **Profit Centers** - Revenue tracking centers
- **Cost Centers** - Expense allocation centers
- **Departments** - Organizational departments
- **Designations** - Job titles and role hierarchy
- **Business Units** - Business unit structure
- **Locations** - Office and facility locations
- **Geographic Masters** - Country, State/Province, City management

### Key Features

- ✅ Complete CRUD operations for all entities
- ✅ Advanced filtering and search
- ✅ Bulk import/export functionality (UI only - requires backend)
- ✅ Maker-checker approval workflows (UI ready)
- ✅ Role-based access control (UI ready)
- ✅ Responsive design (desktop & mobile)
- ✅ AI-powered insights and analytics
- ✅ Real-time validation
- ✅ Comprehensive security annotations
- ✅ Accessibility (WCAG 2.1 compliant)

## 📚 API Documentation

The application includes a comprehensive API documentation page accessible at `/api-docs` route.

**To view API docs:**
1. Start the application: `npm start`
2. Navigate to `http://localhost:3000` and click "API Docs" in the sidebar
3. View complete endpoint specifications, request/response payloads, and MySQL schema

**API documentation includes:**
- 45+ REST API endpoints
- Complete request/response JSON examples
- MySQL database schema (12 tables)
- Authentication flow (JWT-based)
- OWASP Top 10 security guidelines
- Validation rules and error handling

You can also:
- **Download schema.sql** directly from the API Docs page
- **Copy code snippets** to clipboard
- **View all table structures** with indexes and foreign keys

## 🔧 Backend Implementation

### Required

This frontend application requires a backend API server. You must implement:

1. **All endpoints** documented in `/api-docs` page
2. **MySQL database** using the provided `schema.sql`
3. **JWT authentication** with access + refresh tokens
4. **RBAC** (Role-Based Access Control)
5. **OWASP Top 10** security compliance

### Recommended Tech Stack

- **Backend**: Node.js + Express.js (or Python + FastAPI, Java + Spring Boot)
- **Database**: MySQL 8.0+ (InnoDB engine, utf8mb4)
- **Authentication**: JWT (jsonwebtoken library)
- **ORM**: Sequelize, Prisma, or TypeORM
- **Validation**: Joi or Zod
- **Security**: Helmet.js, rate limiting, CORS

### Quick Backend Setup Guide

1. **Initialize MySQL database**
   ```bash
   mysql -u root -p < schema.sql
   ```

2. **Create backend server** (Node.js + Express example)
   ```bash
   mkdir backend && cd backend
   npm init -y
   npm install express mysql2 jsonwebtoken bcrypt helmet cors express-rate-limit joi
   ```

3. **Implement API endpoints**
   - See `/components/APIdocs.tsx` for endpoint specifications
   - See `/services/api.js` for expected function signatures
   - See `/security-checklist.md` for security requirements

4. **Configure CORS**
   ```javascript
   app.use(cors({
     origin: 'http://localhost:3000',
     credentials: true
   }));
   ```

5. **Update frontend .env**
   ```
   REACT_APP_API_BASE_URL=http://localhost:3001/api
   ```

### Example Backend Structure

```
backend/
├── src/
│   ├── controllers/      # Route handlers
│   ├── models/           # Database models
│   ├── middleware/       # Auth, validation, error handling
│   ├── routes/           # API routes
│   ├── utils/            # Helpers
│   └── server.js         # Entry point
├── config/
│   └── database.js       # MySQL connection
└── .env
```

## 🔐 Security

This application follows OWASP Top 10 security guidelines. See `security-checklist.md` for:

- SQL injection prevention
- XSS protection
- CSRF protection
- Secure authentication
- Input validation
- Rate limiting
- Audit logging
- Security headers
- Encryption requirements

### Security Scanning

The project includes automated security scanning via GitHub Actions:

- **SAST**: SonarCloud, CodeQL
- **Dependency Scanning**: npm audit
- **Secret Scanning**: TruffleHog
- **DAST**: OWASP ZAP (requires running application)
- **License Compliance**: license-checker
- **Accessibility**: axe-core

See `.github/workflows/sast-dast.yml` for CI/CD configuration.

### Running Security Scans Locally

```bash
# Dependency vulnerabilities
npm audit

# ESLint with security plugin
npm install --save-dev eslint-plugin-security
npx eslint . --ext .js,.jsx,.ts,.tsx --plugin security

# Secret scanning
docker run --rm -v $(pwd):/repo trufflesecurity/trufflehog:latest filesystem /repo

# OWASP ZAP (requires running app)
docker run -v $(pwd):/zap/wrk/:rw -t owasp/zap2docker-stable zap-baseline.py \
  -t http://localhost:3000 -r zap-report.html

# Accessibility testing
npm install --save-dev @axe-core/cli
npx axe http://localhost:3000
```

## ♿ Accessibility

This application is designed to meet WCAG 2.1 Level AA compliance:

- Semantic HTML
- Keyboard navigation support
- Screen reader compatibility
- ARIA attributes
- Color contrast ratios (4.5:1 minimum)
- Focus indicators
- Skip-to-content link

Run accessibility tests:
```bash
npm install --save-dev @axe-core/cli
npx axe http://localhost:3000 --exit
```

## 🧪 Testing

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check

# Run tests (when implemented)
npm test
```

## 🚀 Deployment

### Frontend Deployment

Deploy to any static hosting service:

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod
```

**AWS S3 + CloudFront:**
```bash
npm run build
aws s3 sync build/ s3://your-bucket-name
```

### Environment Variables

Configure the following environment variables:

```
REACT_APP_API_BASE_URL=https://api.yourdomain.com/api
```

## 📝 License

Proprietary - MOBILISE APP LAB LIMITED

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add feature'`
3. Push branch: `git push origin feature/your-feature`
4. Open Pull Request

## 🐛 Reporting Security Vulnerabilities

**Do not disclose security vulnerabilities publicly.**

Email: security@mobilise.com

Include:
- Description of vulnerability
- Steps to reproduce
- Impact assessment
- Suggested remediation (optional)

We aim to respond within 48 hours and remediate critical issues within 24 hours.

## 📞 Support

For issues, questions, or feature requests:
- Open a GitHub issue
- Email: support@mobilise.com

## 🗂️ What Was Removed

This codebase was cleaned to remove all backend integrations. The following were removed:

- ❌ Supabase client and configuration
- ❌ Firebase integration
- ❌ PostgreSQL client dependencies
- ❌ Any cloud database client libraries
- ❌ Direct database connections

All backend functionality is now stubbed in `/services/api.js` and must be implemented server-side.

See `CHANGELOG.md` for detailed list of changes.

## 📖 Additional Documentation

- **API Documentation**: Available at `/api-docs` in the running application
- **Security Checklist**: `security-checklist.md`
- **Database Schema**: `schema.sql`
- **CI/CD Workflow**: `workflows/sast-dast.yml`
- **Implementation Status**: `IMPLEMENTATION_STATUS.md`
- **System Documentation**: `SYSTEM_DOCUMENTATION.md`

## 🎨 Design System

This application uses:
- **Design Language**: Microsoft Fluent 2
- **CSS Framework**: Tailwind CSS v4.0
- **Component Library**: ShadCN UI
- **Icons**: Lucide React
- **Charts**: Recharts
- **Typography**: Default Fluent 2 type scale (do not override)

## 🔗 Useful Links

- [OWASP Top 10 (2021)](https://owasp.org/www-project-top-ten/)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [MySQL 8.0 Documentation](https://dev.mysql.com/doc/refman/8.0/en/)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [Express.js Security Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)

---

**Built with ❤️ by MOBILISE APP LAB LIMITED**

Version: 1.0.0  
Last Updated: October 31, 2025
