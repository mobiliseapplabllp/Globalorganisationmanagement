# Security Checklist - Organization Management System

## OWASP Top 10 (2021) Compliance Checklist

### A01:2021 – Broken Access Control

- [ ] **Implement Role-Based Access Control (RBAC)**
  - Define roles: `ORG_ADMIN`, `BU_OWNER`, `FINANCE_CONTROLLER`, `HR_ADMIN`, `VIEWER`
  - Store user roles in JWT claims or database
  - Verify permissions on every API endpoint (server-side)
  
- [ ] **Server-Side Authorization Checks**
  ```javascript
  const checkRole = (allowedRoles) => (req, res, next) => {
    const userRoles = req.user.roles; // From JWT
    if (!allowedRoles.some(role => userRoles.includes(role))) {
      return res.status(403).json({ status: 'error', error: { code: 'FORBIDDEN' } });
    }
    next();
  };
  ```

- [ ] **Resource-Level Permissions**
  - Users can only access data within their organization/business unit
  - Implement organization ID filtering in all queries
  - Example: `WHERE organization_id IN (user.accessible_orgs)`

- [ ] **Deny by Default**
  - Explicitly allow only authorized actions
  - Log all access control failures to `audit_logs` table

- [ ] **Prevent Privilege Escalation**
  - Users cannot change their own roles
  - Role changes require admin approval (maker-checker)

### A02:2021 – Cryptographic Failures

- [ ] **Password Hashing**
  ```javascript
  const bcrypt = require('bcrypt');
  const hashedPassword = await bcrypt.hash(password, 12); // Cost factor ≥ 12
  ```

- [ ] **TLS/HTTPS Enforcement**
  - Enforce TLS 1.3 (disable TLS 1.0, 1.1)
  - Use HSTS header: `Strict-Transport-Security: max-age=31536000; includeSubDomains`
  - Redirect HTTP → HTTPS

- [ ] **Secure Token Storage**
  - Access tokens: Short-lived (15 minutes), stored in memory (frontend)
  - Refresh tokens: Long-lived (7 days), HTTP-only secure cookies
  - Hash refresh tokens before storing in database (SHA-256)

- [ ] **Sensitive Data Protection**
  - Never log passwords, tokens, or PII
  - Sanitize logs before writing
  - Encrypt database backups

- [ ] **Secure Random Generation**
  - Use `crypto.randomBytes()` for session IDs and tokens
  - Do not use `Math.random()` for security-critical values

### A03:2021 – Injection

- [ ] **SQL Injection Prevention**
  ```javascript
  // BAD - Vulnerable to SQL injection
  const query = `SELECT * FROM users WHERE email = '${email}'`;

  // GOOD - Parameterized query
  const query = 'SELECT * FROM users WHERE email = ?';
  const results = await db.query(query, [email]);
  ```

- [ ] **Use ORM or Query Builder**
  - Sequelize, Prisma, Knex.js
  - Use prepared statements for all queries

- [ ] **CSV Import Sanitization**
  - Validate all CSV data before importing
  - Reject formulas starting with `=`, `+`, `-`, `@` (CSV injection)
  - Limit cell content length

- [ ] **NoSQL Injection Prevention**
  - If using MongoDB, sanitize user input
  - Use schema validation

### A04:2021 – Insecure Design

- [ ] **Threat Modeling**
  - Identify assets: user data, financial data, audit logs
  - Identify threats: unauthorized access, data exfiltration
  - Document mitigations in design phase

- [ ] **Secure Defaults**
  - New resources default to `status='inactive'` until approved
  - Users created with minimum privileges

- [ ] **Maker-Checker Workflow**
  - Critical operations require approval (bulk imports, role changes)
  - Implement approval queue table

- [ ] **Rate Limiting**
  - API: 100 requests per 15 minutes per IP
  - Login: 5 attempts per 15 minutes (then lockout)
  - Bulk imports: 1 concurrent job per user

### A05:2021 – Security Misconfiguration

- [ ] **Security Headers**
  ```javascript
  const helmet = require('helmet');
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
    xFrameOptions: { action: 'deny' }, // Prevent clickjacking
    xContentTypeOptions: true, // Prevent MIME sniffing
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  }));
  ```

- [ ] **Disable Server Version Exposure**
  ```javascript
  app.disable('x-powered-by');
  ```

- [ ] **Environment Variables**
  - Never commit secrets to Git
  - Use `.env` file (add to `.gitignore`)
  - Validate required env vars on startup

- [ ] **Dependency Updates**
  - Enable Dependabot
  - Run `npm audit` weekly
  - Auto-update patch versions

- [ ] **Error Messages**
  - Never expose stack traces or internal paths in production
  - Return generic error messages to users
  - Log detailed errors server-side

### A06:2021 – Vulnerable and Outdated Components

- [ ] **Dependency Scanning**
  ```bash
  npm audit
  npm audit fix
  ```

- [ ] **Automated Updates**
  - Configure Dependabot in `.github/dependabot.yml`
  - Review and merge security updates weekly

- [ ] **Software Composition Analysis (SCA)**
  - Use Snyk, WhiteSource, or OWASP Dependency-Check
  - Fail CI builds on high/critical vulnerabilities

- [ ] **Pinned Versions**
  - Use exact versions in `package.json` (not `^` or `~`)
  - Lock file committed to repository

### A07:2021 – Identification and Authentication Failures

- [ ] **Strong Password Policy**
  - Minimum 12 characters
  - Require: uppercase, lowercase, number, special character
  - Reject common passwords (use zxcvbn library)

- [ ] **Account Lockout**
  - Lock account after 5 failed login attempts
  - Lockout duration: 15 minutes
  - Log all failed attempts to `audit_logs`

- [ ] **Session Management**
  - Access token expiry: 15 minutes
  - Refresh token expiry: 7 days
  - Rotate refresh tokens on each use
  - Invalidate sessions on logout

- [ ] **Multi-Factor Authentication (MFA)**
  - Optional: implement TOTP (Time-Based One-Time Password)
  - Use libraries: `speakeasy`, `qrcode`

- [ ] **Password Reset**
  - Token-based reset (expire in 1 hour)
  - Send reset link via email
  - Invalidate token after use

### A08:2021 – Software and Data Integrity Failures

- [ ] **Database Backups**
  - Automated daily backups
  - Sign backups with checksums (SHA-256)
  - Encrypt backups at rest

- [ ] **Code Signing**
  - Sign Docker images
  - Use signed npm packages

- [ ] **Audit Logging**
  - Log all data mutations to `audit_logs` table
  - Include: actor, action, resource, timestamp, IP address

- [ ] **Transactions**
  - Use database transactions for multi-step operations
  - Rollback on failure

### A09:2021 – Security Logging and Monitoring Failures

- [ ] **Comprehensive Logging**
  - Log all authentication events (success and failure)
  - Log access control failures
  - Log data mutations (CREATE, UPDATE, DELETE)
  - Log API errors (4xx, 5xx)

- [ ] **Audit Log Schema**
  ```sql
  CREATE TABLE audit_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    actor_id VARCHAR(50),
    action VARCHAR(50) NOT NULL,
    resource_type VARCHAR(50) NOT NULL,
    resource_id VARCHAR(50),
    details JSON,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
  ```

- [ ] **Log Retention**
  - Retain logs for minimum 90 days
  - Archive logs for compliance (1 year+)

- [ ] **Monitoring & Alerts**
  - Set up alerts for:
    - Multiple failed login attempts
    - Unusual API usage patterns
    - Access control failures
    - Database errors
  - Integrate with SIEM (Splunk, ELK, Datadog)

- [ ] **Log Security**
  - Never log passwords or sensitive data
  - Sanitize logs before storage
  - Restrict access to logs (admin only)

### A10:2021 – Server-Side Request Forgery (SSRF)

- [ ] **URL Validation**
  - Whitelist allowed domains for imports
  - Block internal IP ranges: `127.0.0.1`, `10.*`, `192.168.*`, `169.254.*`

- [ ] **Disable URL Redirects**
  ```javascript
  const axios = require('axios');
  const response = await axios.get(url, { maxRedirects: 0 });
  ```

- [ ] **File Upload Validation**
  - Validate file type (MIME type and extension)
  - Scan uploaded files for malware
  - Store uploads outside web root

---

## Additional Security Measures

### CORS Configuration

```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

### Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per window
  message: 'Too many requests from this IP',
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts
  skipSuccessfulRequests: true,
});

app.use('/api/', apiLimiter);
app.use('/api/auth/login', authLimiter);
```

### Input Validation

```javascript
const Joi = require('joi');

const codePattern = /^[A-Z0-9-_]{1,20}$/;

const organizationSchema = Joi.object({
  name: Joi.string().required().max(255),
  code: Joi.string().required().pattern(codePattern),
  type: Joi.string().valid('Holding Company', 'Subsidiary', 'Branch', 'Division').required(),
  country_code: Joi.string().length(2).required(),
  currency: Joi.string().length(3).required(),
  status: Joi.string().valid('active', 'inactive').default('active'),
});
```

### API Request/Response Sanitization

```javascript
const sanitizeHtml = require('sanitize-html');

const sanitizeInput = (data) => {
  if (typeof data === 'string') {
    return sanitizeHtml(data, { allowedTags: [], allowedAttributes: {} });
  }
  if (typeof data === 'object' && data !== null) {
    return Object.keys(data).reduce((acc, key) => {
      acc[key] = sanitizeInput(data[key]);
      return acc;
    }, {});
  }
  return data;
};

app.use((req, res, next) => {
  req.body = sanitizeInput(req.body);
  next();
});
```

---

## W3C Accessibility (a11y) Checklist

- [ ] **Semantic HTML**
  - Use proper heading hierarchy (`<h1>`, `<h2>`, etc.)
  - Use `<button>` for clickable actions (not `<div>`)
  - Use `<label>` for all form inputs

- [ ] **Keyboard Navigation**
  - All interactive elements accessible via Tab key
  - Focus indicators visible
  - Skip-to-content link for screen readers

- [ ] **ARIA Attributes**
  - Use `aria-label` for icon-only buttons
  - Use `role` attributes for custom components
  - Use `aria-live` for dynamic content updates

- [ ] **Color Contrast**
  - Minimum contrast ratio 4.5:1 for text
  - 3:1 for large text (18pt+)
  - Use tools: WebAIM Contrast Checker

- [ ] **Alt Text**
  - All images have descriptive `alt` attributes
  - Decorative images use `alt=""`

- [ ] **Form Validation**
  - Error messages associated with fields (`aria-describedby`)
  - Required fields marked with `required` attribute

- [ ] **Automated Testing**
  ```bash
  npm install --save-dev @axe-core/cli
  axe http://localhost:3000 --exit
  ```

---

## CI/CD Security Integration

### GitHub Actions Workflow

See `.github/workflows/sast-dast.yml` for:

- **SAST (Static Analysis)**: SonarCloud, CodeQL
- **DAST (Dynamic Analysis)**: OWASP ZAP
- **Dependency Scanning**: npm audit, Snyk
- **Secret Scanning**: GitGuardian, TruffleHog

### Local Security Scans

```bash
# Dependency vulnerabilities
npm audit

# SAST with ESLint security plugin
npm install --save-dev eslint-plugin-security
npx eslint . --ext .js,.jsx,.ts,.tsx

# License compliance
npx license-checker --summary

# Secrets scanning
npx trufflehog filesystem . --json
```

---

## Remediation Priority

| Severity | Examples | Response Time |
|----------|----------|---------------|
| **Critical** | SQL injection, authentication bypass | Immediate (< 24 hours) |
| **High** | XSS, CSRF, sensitive data exposure | 1-3 days |
| **Medium** | Missing rate limiting, weak password policy | 1 week |
| **Low** | Missing security headers, outdated dependencies | 2 weeks |

---

## Compliance Requirements

- [ ] **GDPR** (if handling EU user data)
  - Right to erasure (delete user data)
  - Right to data portability (export user data)
  - Privacy policy and consent management

- [ ] **PCI DSS** (if handling payment data)
  - DO NOT store payment card data in this system
  - Use third-party payment processors (Stripe, PayPal)

- [ ] **SOC 2** (for enterprise customers)
  - Audit logging
  - Access controls
  - Encryption at rest and in transit

---

## Security Review Process

1. **Code Review**: All PRs reviewed by security-trained developers
2. **Automated Scans**: CI/CD runs SAST/DAST on every commit
3. **Manual Penetration Testing**: Quarterly external security audit
4. **Incident Response Plan**: Document and practice incident response procedures

---

## Responsible Disclosure

If security vulnerabilities are discovered:

1. Do not disclose publicly
2. Email security team: `security@mobilise.com`
3. Provide: description, steps to reproduce, impact assessment
4. Allow 90 days for remediation before public disclosure

---

## Resources

- [OWASP Top 10 (2021)](https://owasp.org/www-project-top-ten/)
- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/)
- [CWE Top 25 Most Dangerous Software Weaknesses](https://cwe.mitre.org/top25/)
- [NIST Cybersecurity Framework](https://www.nist.gov/cyberframework)
- [Web Content Accessibility Guidelines (WCAG) 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
