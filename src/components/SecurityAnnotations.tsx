import { Shield, AlertTriangle, Lock, Eye, Database, Code, UserCheck, FileCode, Activity, Link as LinkIcon } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';

const owaspTop10 = [
  {
    id: 'A01',
    title: 'Broken Access Control',
    icon: Lock,
    description: 'Strict tenant scoping; role-based UI (Org Admin, BU Owner, Finance Controller, HR Admin). Row-level security enforced.',
    implementations: [
      'Multi-tenant data isolation',
      'Role-based access control (RBAC)',
      'Row-level security policies',
      'Principle of least privilege',
    ],
    color: 'text-red-600',
  },
  {
    id: 'A02',
    title: 'Cryptographic Failures',
    icon: Shield,
    description: 'All sensitive data over TLS 1.2+, secure cookies, encryption at rest for tax IDs and PII.',
    implementations: [
      'TLS 1.3 for data in transit',
      'AES-256 encryption at rest',
      'Secure cookie attributes (HttpOnly, Secure, SameSite)',
      'Encrypted storage for sensitive fields',
    ],
    color: 'text-orange-600',
  },
  {
    id: 'A03',
    title: 'Injection',
    icon: Code,
    description: 'Strong input validation; parameterized queries; CSP enforcement.',
    implementations: [
      'Parameterized database queries',
      'Input sanitization and validation',
      'Content Security Policy (CSP) headers',
      'SQL injection prevention',
    ],
    color: 'text-yellow-600',
  },
  {
    id: 'A04',
    title: 'Insecure Design',
    icon: AlertTriangle,
    description: 'Maker–Checker approvals, soft delete, retention policy, SoD enforcement.',
    implementations: [
      'Maker-Checker approval workflow',
      'Soft delete with audit trail',
      'Separation of Duties (SoD)',
      'Data retention policies',
    ],
    color: 'text-amber-600',
  },
  {
    id: 'A05',
    title: 'Security Misconfiguration',
    icon: Database,
    description: 'Environment banner (PROD/UAT/STAGING); error obfuscation; CORS allowlists; HSTS headers.',
    implementations: [
      'Environment-specific configurations',
      'Generic error messages for users',
      'CORS whitelist enforcement',
      'Security headers (HSTS, X-Frame-Options)',
    ],
    color: 'text-lime-600',
  },
  {
    id: 'A06',
    title: 'Vulnerable & Outdated Components',
    icon: FileCode,
    description: 'Component versioning surfaced in About modal; dependency pinning.',
    implementations: [
      'Regular dependency updates',
      'Automated vulnerability scanning',
      'Version pinning in production',
      'Component inventory tracking',
    ],
    color: 'text-green-600',
  },
  {
    id: 'A07',
    title: 'Identification & Authentication Failures',
    icon: UserCheck,
    description: 'Reuse platform SSO/Passkey/MFA; re-auth for destructive actions.',
    implementations: [
      'Multi-factor authentication (MFA)',
      'Single Sign-On (SSO) integration',
      'Re-authentication for sensitive operations',
      'Password policies and rotation',
    ],
    color: 'text-teal-600',
  },
  {
    id: 'A08',
    title: 'Software & Data Integrity Failures',
    icon: Shield,
    description: 'Signed builds; integrity checks on imports; approval for bulk imports.',
    implementations: [
      'Code signing for deployments',
      'Import data validation',
      'Approval workflow for bulk operations',
      'Checksum verification',
    ],
    color: 'text-cyan-600',
  },
  {
    id: 'A09',
    title: 'Logging & Monitoring Failures',
    icon: Activity,
    description: 'Non-PII Activity Logs; correlation IDs; audit export; alerts for high-risk changes.',
    implementations: [
      'Comprehensive audit logging',
      'PII redaction in logs',
      'Correlation IDs for traceability',
      'Real-time security alerts',
    ],
    color: 'text-blue-600',
  },
  {
    id: 'A10',
    title: 'Server-Side Request Forgery (SSRF)',
    icon: LinkIcon,
    description: 'All integrations via allowlisted endpoints; no user-supplied URLs accepted directly.',
    implementations: [
      'URL whitelist for external calls',
      'Input validation for URLs',
      'Network segmentation',
      'Deny by default policy',
    ],
    color: 'text-purple-600',
  },
];

export function SecurityAnnotations() {
  return (
    <div className="h-full overflow-auto">
      <div className="border-b bg-white px-6 py-4">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-neutral-900">Security & Compliance</h1>
              <p className="text-sm text-neutral-600">
                OWASP Top 10 Security Controls Implementation
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto p-6 max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2">
        {owaspTop10.map((item, index) => (
          <Card key={item.id} className="border-l-4" style={{ borderLeftColor: `var(--${item.color.replace('text-', '')})` }}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg bg-neutral-100 p-2 ${item.color}`}>
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {item.title}
                      <Badge variant="outline" className="text-xs">
                        {item.id}
                      </Badge>
                    </CardTitle>
                    <CardDescription className="mt-1">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Separator className="mb-3" />
              <div className="space-y-2">
                <p className="text-xs text-neutral-600">Implementation Controls:</p>
                <ul className="space-y-1.5">
                  {item.implementations.map((impl, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0" />
                      <span className="text-neutral-700">{impl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6 border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-900">
            <Shield className="h-5 w-5" />
            Additional Compliance & Privacy Controls
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <h4 className="mb-2 text-sm text-blue-900">GDPR Compliance</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• PII minimization</li>
                <li>• Right to be forgotten</li>
                <li>• Data portability</li>
                <li>• Consent management</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm text-blue-900">SOC 2 Controls</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• Access controls</li>
                <li>• Change management</li>
                <li>• Incident response</li>
                <li>• Business continuity</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm text-blue-900">W3C Guidelines</h4>
              <ul className="space-y-1 text-sm text-blue-800">
                <li>• WCAG 2.2 AA compliance</li>
                <li>• Semantic HTML</li>
                <li>• Keyboard navigation</li>
                <li>• Screen reader support</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="mt-6 border-green-200 bg-green-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-900">
            <Code className="h-5 w-5" />
            Implemented Security Features
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h4 className="mb-2 text-sm text-green-900">Input Validation</h4>
              <ul className="space-y-1 text-sm text-green-800">
                <li>✓ XSS prevention with sanitizeInput()</li>
                <li>✓ Email validation with isValidEmail()</li>
                <li>✓ Phone number validation</li>
                <li>✓ Code format validation with isValidCode()</li>
                <li>✓ URL validation with isValidURL()</li>
                <li>✓ Comprehensive form validation</li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2 text-sm text-green-900">Security Utilities</h4>
              <ul className="space-y-1 text-sm text-green-800">
                <li>✓ Role-based permission checks</li>
                <li>✓ Rate limiting implementation</li>
                <li>✓ Sensitive data masking for logs</li>
                <li>✓ Import data validation</li>
                <li>✓ Content Security Policy headers</li>
                <li>✓ Secure random ID generation</li>
              </ul>
            </div>
          </div>
          <div className="mt-4 p-3 bg-white rounded-lg border border-green-200">
            <p className="text-xs text-green-900">
              <strong>Security Implementation Status:</strong> All form inputs across Organization, Geographic Master (Countries, States, Cities), 
              Departments, Designations, Business Units, and Locations are protected with input validation, sanitization, and 
              comprehensive error handling using utilities from <code className="bg-green-100 px-1 rounded">/lib/securityUtils.ts</code>
            </p>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
}
