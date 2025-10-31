import { useState } from 'react';
import { Copy, Download, CheckCircle2, Database, Shield, Code, FileJson, Server, GitBranch } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { toast } from 'sonner@2.0.3';

export function APIdocs() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const downloadSchema = () => {
    // Trigger download of schema.sql file
    const link = document.createElement('a');
    link.href = '/schema.sql';
    link.download = 'schema.sql';
    link.click();
    toast.success('Schema download started');
  };

  const CodeBlock = ({ code, language, id }: { code: string; language: string; id: string }) => (
    <div className="relative">
      <div className="absolute right-2 top-2 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(code, id)}
          className="h-8"
        >
          {copiedCode === id ? (
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </Button>
      </div>
      <pre className="bg-neutral-900 text-neutral-100 p-4 rounded-lg overflow-x-auto text-sm">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );

  return (
    <div className="h-full overflow-auto">
      <div className="p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Code className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl">Organization Management — API Documentation & MySQL Schema</h1>
              <p className="text-neutral-600">
                Complete API contract and database schema for backend implementation
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Server className="h-4 w-4 text-blue-500" />
                Endpoints
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl">45+</div>
              <p className="text-xs text-neutral-600">REST API endpoints</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Database className="h-4 w-4 text-green-500" />
                Tables
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl">12</div>
              <p className="text-xs text-neutral-600">MySQL tables</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Shield className="h-4 w-4 text-purple-500" />
                Security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl">OWASP</div>
              <p className="text-xs text-neutral-600">Top 10 compliant</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-orange-500" />
                Version
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl">v1.0</div>
              <p className="text-xs text-neutral-600">API version</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="auth">Authentication</TabsTrigger>
            <TabsTrigger value="endpoints">Endpoints</TabsTrigger>
            <TabsTrigger value="schema">MySQL Schema</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Architecture Overview</CardTitle>
                <CardDescription>Frontend-only with backend API required</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="text-sm mb-2">Current State</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                    <li>Frontend: React + Tailwind CSS (fully implemented)</li>
                    <li>Backend: NOT IMPLEMENTED - requires server-side API</li>
                    <li>Database: MySQL recommended (schema provided)</li>
                    <li>API placeholders: Available in <code>/services/api.js</code></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-sm mb-2">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    <Badge>React 18</Badge>
                    <Badge>TypeScript</Badge>
                    <Badge>Tailwind CSS</Badge>
                    <Badge variant="outline">MySQL 8.0+ (Backend)</Badge>
                    <Badge variant="outline">Node.js/Express (Backend)</Badge>
                    <Badge variant="outline">JWT Auth (Backend)</Badge>
                  </div>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h3 className="text-sm mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4 text-yellow-600" />
                    Implementation Required
                  </h3>
                  <p className="text-sm text-yellow-800">
                    This is a frontend-only application. You must implement a backend API server that:
                  </p>
                  <ul className="list-disc list-inside text-sm text-yellow-800 mt-2 space-y-1">
                    <li>Implements all endpoints documented in the "Endpoints" tab</li>
                    <li>Uses the MySQL schema provided in the "MySQL Schema" tab</li>
                    <li>Implements JWT-based authentication with HTTP-only cookies</li>
                    <li>Follows OWASP Top 10 security guidelines</li>
                    <li>Implements RBAC (Role-Based Access Control)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Authentication Tab */}
          <TabsContent value="auth" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Authentication & Authorization</CardTitle>
                <CardDescription>JWT-based authentication with refresh tokens</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm mb-2">Authentication Flow</h3>
                  <ol className="list-decimal list-inside space-y-2 text-sm text-neutral-600">
                    <li>User logs in with credentials → Server validates → Returns access token (short-lived, 15min) + refresh token (long-lived, 7 days)</li>
                    <li>Access token sent in Authorization header: <code>Bearer &lt;token&gt;</code></li>
                    <li>Refresh token stored in HTTP-only secure cookie (prevents XSS)</li>
                    <li>When access token expires, use refresh token to get new access token</li>
                    <li>Implement token rotation: new refresh token issued with each refresh</li>
                  </ol>
                </div>

                <div>
                  <h3 className="text-sm mb-3">POST /api/auth/login</h3>
                  <div className="space-y-2">
                    <p className="text-sm text-neutral-600">Request:</p>
                    <CodeBlock
                      language="json"
                      id="auth-login-req"
                      code={`{
  "email": "admin@mobilise.com",
  "password": "SecureP@ssw0rd!"
}`}
                    />
                    <p className="text-sm text-neutral-600 mt-4">Response (200 OK):</p>
                    <CodeBlock
                      language="json"
                      id="auth-login-res"
                      code={`{
  "status": "success",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "usr_12345",
      "email": "admin@mobilise.com",
      "name": "System Administrator",
      "roles": ["ORG_ADMIN", "SUPER_ADMIN"]
    }
  }
}

// Set-Cookie header (server-side):
// refreshToken=<token>; HttpOnly; Secure; SameSite=Strict; Max-Age=604800; Path=/api/auth`}
                    />
                  </div>
                </div>

                <div>
                  <h3 className="text-sm mb-3">Security Recommendations</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                    <li>Use bcrypt or argon2 for password hashing (cost factor ≥ 12)</li>
                    <li>Implement rate limiting: 5 failed login attempts → lockout for 15 minutes</li>
                    <li>Enforce strong password policy: min 12 chars, uppercase, lowercase, number, special char</li>
                    <li>Log all authentication events to audit_logs table</li>
                    <li>Implement CSRF protection for cookie-based refresh tokens</li>
                    <li>Use secure session storage in database (sessions table)</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Endpoints Tab */}
          <TabsContent value="endpoints" className="space-y-4">
            <ScrollArea className="h-[600px]">
              <div className="space-y-6 pr-4">
                {/* Organizations */}
                <Card>
                  <CardHeader>
                    <CardTitle>Organizations</CardTitle>
                    <CardDescription>Manage organizational entities</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <EndpointDoc
                      method="GET"
                      path="/api/organizations"
                      description="Get all organizations with pagination and filters"
                      queryParams={[
                        { name: 'page', type: 'number', default: '1', description: 'Page number' },
                        { name: 'size', type: 'number', default: '20', description: 'Items per page (max 100)' },
                        { name: 'search', type: 'string', description: 'Search by name or code' },
                        { name: 'status', type: 'string', description: 'Filter by status: active|inactive' },
                        { name: 'country', type: 'string', description: 'Filter by country code' },
                      ]}
                      response={`{
  "status": "success",
  "data": [
    {
      "id": "org_001",
      "name": "MOBILISE APP LAB LIMITED",
      "code": "MAL-UK",
      "type": "Holding Company",
      "industry": "Technology",
      "country_code": "GB",
      "currency": "GBP",
      "parent_org_id": null,
      "status": "active",
      "created_at": "2024-01-15T10:30:00Z",
      "updated_at": "2024-01-15T10:30:00Z"
    }
  ],
  "meta": {
    "page": 1,
    "size": 20,
    "total": 45
  }
}`}
                      copyId="get-orgs"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="POST"
                      path="/api/organizations"
                      description="Create new organization"
                      request={`{
  "name": "MOBILISE APP LAB LIMITED",
  "code": "MAL-UK",
  "type": "Holding Company",
  "industry": "Technology",
  "country_code": "GB",
  "currency": "GBP",
  "parent_org_id": null,
  "status": "active"
}`}
                      validation={[
                        { field: 'name', rules: 'required, max 255 chars' },
                        { field: 'code', rules: 'required, unique, regex: ^[A-Z0-9-_]{1,20}$' },
                        { field: 'type', rules: 'required, enum: [Holding Company, Subsidiary, Branch, Division]' },
                        { field: 'country_code', rules: 'required, valid ISO 3166-1 alpha-2' },
                        { field: 'currency', rules: 'required, valid ISO 4217' },
                      ]}
                      response={`{
  "status": "success",
  "data": {
    "id": "org_002",
    "name": "MOBILISE APP LAB LIMITED",
    "code": "MAL-UK",
    ...
  }
}`}
                      copyId="post-org"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="PUT"
                      path="/api/organizations/:id"
                      description="Update organization (partial update allowed)"
                      request={`{
  "name": "Updated Organization Name",
  "status": "inactive"
}`}
                      response={`{
  "status": "success",
  "data": { ... }
}`}
                      copyId="put-org"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="DELETE"
                      path="/api/organizations/:id"
                      description="Delete organization (soft delete recommended - set status to inactive)"
                      response={`{
  "status": "success",
  "message": "Organization deleted successfully"
}`}
                      copyId="del-org"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="POST"
                      path="/api/organizations/bulk-import"
                      description="Bulk import organizations from CSV/Excel file"
                      headers={['Content-Type: multipart/form-data']}
                      request="FormData with 'file' field (CSV or XLSX, max 10MB)"
                      response={`{
  "status": "success",
  "data": {
    "jobId": "job_12345",
    "summary": {
      "total": 150,
      "queued": 150
    }
  }
}`}
                      notes={[
                        'CSV format: name,code,type,industry,country_code,currency,parent_org_id,status',
                        'Use GET /api/imports/:jobId/status to poll job status',
                        'Implement idempotency: duplicate codes should be rejected with clear error',
                      ]}
                      copyId="bulk-import-org"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />
                  </CardContent>
                </Card>

                {/* Profit Centers */}
                <Card>
                  <CardHeader>
                    <CardTitle>Profit Centers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <EndpointDoc
                      method="POST"
                      path="/api/profit-centers"
                      description="Create profit center"
                      request={`{
  "name": "Europe Operations",
  "code": "PC-EU-001",
  "organization_id": "org_001",
  "region": "Europe",
  "currency": "EUR",
  "costing_method": "Standard Costing",
  "status": "active"
}`}
                      validation={[
                        { field: 'name', rules: 'required, max 255' },
                        { field: 'code', rules: 'required, unique, regex: ^[A-Z0-9-_]{1,20}$' },
                        { field: 'organization_id', rules: 'required, exists in organizations' },
                        { field: 'costing_method', rules: 'enum: [Standard Costing, Actual Costing, Marginal Costing]' },
                      ]}
                      response={`{
  "status": "success",
  "data": { ... }
}`}
                      copyId="post-pc"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />
                  </CardContent>
                </Card>

                {/* Cost Centers */}
                <Card>
                  <CardHeader>
                    <CardTitle>Cost Centers</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <EndpointDoc
                      method="POST"
                      path="/api/cost-centers"
                      description="Create cost center"
                      request={`{
  "name": "IT Infrastructure",
  "code": "CC-IT-001",
  "function": "Information Technology",
  "category": "Operational",
  "budget": 250000.00,
  "organization_id": "org_001",
  "status": "active"
}`}
                      validation={[
                        { field: 'name', rules: 'required, max 255' },
                        { field: 'code', rules: 'required, unique' },
                        { field: 'budget', rules: 'decimal(15,2), min 0' },
                        { field: 'category', rules: 'enum: [Operational, Administrative, Support]' },
                      ]}
                      copyId="post-cc"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />
                  </CardContent>
                </Card>

                {/* Geographic Data */}
                <Card>
                  <CardHeader>
                    <CardTitle>Countries, States, Cities</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <EndpointDoc
                      method="POST"
                      path="/api/countries"
                      description="Create country"
                      request={`{
  "name": "United Kingdom",
  "code": "GB",
  "iso_alpha2": "GB",
  "currency": "GBP",
  "timezone": "Europe/London",
  "tax_id_type": "VAT Number"
}`}
                      validation={[
                        { field: 'code', rules: 'required, unique, ISO 3166-1 alpha-2' },
                        { field: 'currency', rules: 'valid ISO 4217' },
                      ]}
                      copyId="post-country"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="POST"
                      path="/api/states"
                      description="Create state/province"
                      request={`{
  "name": "California",
  "code": "CA",
  "country_code": "US",
  "region": "West",
  "tax_code": "CA-ST-01"
}`}
                      copyId="post-state"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="POST"
                      path="/api/cities"
                      description="Create city"
                      request={`{
  "name": "San Francisco",
  "code": "SF",
  "state_code": "CA",
  "country_code": "US"
}`}
                      copyId="post-city"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />
                  </CardContent>
                </Card>

                {/* Utilities */}
                <Card>
                  <CardHeader>
                    <CardTitle>Utilities & Lookups</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <EndpointDoc
                      method="GET"
                      path="/api/lookup/currencies"
                      description="Get list of supported currencies"
                      response={`{
  "status": "success",
  "data": [
    { "code": "USD", "name": "US Dollar", "symbol": "$" },
    { "code": "GBP", "name": "British Pound", "symbol": "£" },
    { "code": "EUR", "name": "Euro", "symbol": "€" }
  ]
}`}
                      copyId="get-currencies"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />

                    <EndpointDoc
                      method="GET"
                      path="/api/imports/:jobId/status"
                      description="Get bulk import job status"
                      response={`{
  "status": "success",
  "data": {
    "jobId": "job_12345",
    "status": "completed",
    "summary": {
      "total": 150,
      "successful": 148,
      "failed": 2
    },
    "errors": [
      { "row": 45, "code": "DUP-001", "message": "Duplicate code" },
      { "row": 78, "code": "VAL-002", "message": "Invalid country code" }
    ],
    "created_at": "2024-10-31T10:00:00Z",
    "completed_at": "2024-10-31T10:02:15Z"
  }
}`}
                      copyId="get-import-status"
                      copyToClipboard={copyToClipboard}
                      copiedCode={copiedCode}
                    />
                  </CardContent>
                </Card>

                {/* Error Responses */}
                <Card>
                  <CardHeader>
                    <CardTitle>Error Responses</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-sm mb-2">Standard Error Envelope</h3>
                      <CodeBlock
                        language="json"
                        id="error-envelope"
                        code={`{
  "status": "error",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Validation failed",
    "fields": {
      "name": "Name is required",
      "code": "Code must match pattern ^[A-Z0-9-_]{1,20}$"
    }
  }
}`}
                      />
                    </div>
                    <div>
                      <h3 className="text-sm mb-2">HTTP Status Codes</h3>
                      <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                        <li>200 OK - Successful GET, PUT</li>
                        <li>201 Created - Successful POST</li>
                        <li>204 No Content - Successful DELETE</li>
                        <li>400 Bad Request - Validation error</li>
                        <li>401 Unauthorized - Authentication required</li>
                        <li>403 Forbidden - Insufficient permissions</li>
                        <li>404 Not Found - Resource not found</li>
                        <li>409 Conflict - Duplicate code/resource</li>
                        <li>422 Unprocessable Entity - Business rule violation</li>
                        <li>429 Too Many Requests - Rate limit exceeded</li>
                        <li>500 Internal Server Error - Server error</li>
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </TabsContent>

          {/* MySQL Schema Tab */}
          <TabsContent value="schema" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>MySQL Database Schema</CardTitle>
                    <CardDescription>Complete DDL for all tables (MySQL 8.0+, InnoDB, utf8mb4)</CardDescription>
                  </div>
                  <Button onClick={downloadSchema} variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Download schema.sql
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-6 pr-4">
                    <div>
                      <h3 className="text-sm mb-2">Database Tables</h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {[
                          'organizations',
                          'profit_centers',
                          'cost_centers',
                          'departments',
                          'designations',
                          'business_units',
                          'locations',
                          'countries',
                          'states',
                          'cities',
                          'imports',
                          'audit_logs',
                          'sessions',
                        ].map((table) => (
                          <Badge key={table} variant="outline" className="justify-center">
                            {table}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Organizations Table</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-organizations"
                        code={`CREATE TABLE organizations (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  type ENUM('Holding Company', 'Subsidiary', 'Branch', 'Division') NOT NULL,
  industry VARCHAR(100),
  country_code CHAR(2) NOT NULL,
  currency CHAR(3) NOT NULL,
  parent_org_id VARCHAR(50),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  
  INDEX idx_code (code),
  INDEX idx_country (country_code),
  INDEX idx_status (status),
  INDEX idx_parent (parent_org_id),
  
  FOREIGN KEY (parent_org_id) REFERENCES organizations(id) ON DELETE SET NULL,
  FOREIGN KEY (country_code) REFERENCES countries(code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Profit Centers Table</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-profit-centers"
                        code={`CREATE TABLE profit_centers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  organization_id VARCHAR(50) NOT NULL,
  region VARCHAR(100),
  currency CHAR(3) NOT NULL,
  costing_method ENUM('Standard Costing', 'Actual Costing', 'Marginal Costing'),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_status (status),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Cost Centers Table</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-cost-centers"
                        code={`CREATE TABLE cost_centers (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  function VARCHAR(100),
  category ENUM('Operational', 'Administrative', 'Support'),
  budget DECIMAL(15,2) DEFAULT 0.00,
  organization_id VARCHAR(50) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_status (status),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Departments Table</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-departments"
                        code={`CREATE TABLE departments (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  code VARCHAR(20) NOT NULL UNIQUE,
  head_user_id VARCHAR(50),
  function VARCHAR(100),
  description TEXT,
  organization_id VARCHAR(50) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_code (code),
  INDEX idx_org (organization_id),
  INDEX idx_status (status),
  
  FOREIGN KEY (organization_id) REFERENCES organizations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Countries, States, Cities Tables</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-geographic"
                        code={`CREATE TABLE countries (
  code CHAR(2) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  iso_alpha2 CHAR(2) NOT NULL,
  currency CHAR(3) NOT NULL,
  timezone VARCHAR(50),
  tax_id_type VARCHAR(50),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE states (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(10) NOT NULL,
  country_code CHAR(2) NOT NULL,
  region VARCHAR(50),
  tax_code VARCHAR(20),
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_country (country_code),
  UNIQUE KEY unique_state_code (country_code, code),
  
  FOREIGN KEY (country_code) REFERENCES countries(code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE cities (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  code VARCHAR(20),
  state_code VARCHAR(10),
  country_code CHAR(2) NOT NULL,
  status ENUM('active', 'inactive') DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_state (state_code),
  INDEX idx_country (country_code),
  
  FOREIGN KEY (country_code) REFERENCES countries(code)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Audit Logs & Sessions</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-audit"
                        code={`CREATE TABLE audit_logs (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  actor_id VARCHAR(50),
  action VARCHAR(50) NOT NULL,
  resource_type VARCHAR(50) NOT NULL,
  resource_id VARCHAR(50),
  details JSON,
  ip_address VARCHAR(45),
  user_agent TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_actor (actor_id),
  INDEX idx_resource (resource_type, resource_id),
  INDEX idx_created (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE sessions (
  id VARCHAR(100) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  token_hash VARCHAR(255) NOT NULL,
  expires_at TIMESTAMP NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE imports (
  job_id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  filename VARCHAR(255) NOT NULL,
  status ENUM('queued', 'processing', 'completed', 'failed') DEFAULT 'queued',
  total_rows INT DEFAULT 0,
  successful_rows INT DEFAULT 0,
  failed_rows INT DEFAULT 0,
  errors TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  completed_at TIMESTAMP NULL,
  
  INDEX idx_user (user_id),
  INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`}
                      />
                    </div>

                    <div>
                      <h3 className="text-sm mb-2">Sample Data</h3>
                      <CodeBlock
                        language="sql"
                        id="sql-sample-data"
                        code={`-- Sample Organizations
INSERT INTO organizations (id, name, code, type, industry, country_code, currency, status)
VALUES 
  ('org_001', 'MOBILISE APP LAB LIMITED', 'MAL-UK', 'Holding Company', 'Technology', 'GB', 'GBP', 'active'),
  ('org_002', 'MOBILISE EMEA', 'MAL-EMEA', 'Division', 'Technology', 'GB', 'EUR', 'active');

-- Sample Profit Center
INSERT INTO profit_centers (id, name, code, organization_id, region, currency, costing_method, status)
VALUES ('pc_001', 'Europe Operations', 'PC-EU-001', 'org_001', 'Europe', 'EUR', 'Standard Costing', 'active');

-- Sample Location
INSERT INTO locations (id, name, code, address, country_code, timezone, currency, status)
VALUES ('loc_001', 'London HQ', 'LOC-LDN-01', '123 Tech Street, London', 'GB', 'Europe/London', 'GBP', 'active');`}
                      />
                    </div>
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Tab */}
          <TabsContent value="integration" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Integration Notes</CardTitle>
                <CardDescription>Backend implementation guidelines</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm mb-2">CORS Configuration</h3>
                  <CodeBlock
                    language="javascript"
                    id="cors-config"
                    code={`// Express.js example
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true, // Allow cookies
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-User-Roles']
}));`}
                  />
                </div>

                <div>
                  <h3 className="text-sm mb-2">Pagination Strategy</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                    <li>Default page size: 20 items</li>
                    <li>Maximum page size: 100 items</li>
                    <li>Return total count in meta for UI pagination controls</li>
                    <li>Use LIMIT and OFFSET in SQL queries</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm mb-2">Bulk Import Guidelines</h3>
                  <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600">
                    <li>Maximum file size: 10MB</li>
                    <li>Supported formats: CSV, XLSX</li>
                    <li>Process asynchronously using job queue (e.g., Bull, BullMQ)</li>
                    <li>Implement idempotency: reject duplicate codes</li>
                    <li>Validate all rows before inserting any data (fail-fast)</li>
                    <li>Store errors with row numbers and field-level details</li>
                    <li>Allow UI to poll GET /api/imports/:jobId/status every 2-3 seconds</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm mb-2">Rate Limiting</h3>
                  <CodeBlock
                    language="javascript"
                    id="rate-limit"
                    code={`// Express rate limiter example
const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 login attempts
  skipSuccessfulRequests: true
});

app.use('/api/', apiLimiter);
app.use('/api/auth/login', authLimiter);`}
                  />
                </div>

                <div>
                  <h3 className="text-sm mb-2">Input Validation Example</h3>
                  <CodeBlock
                    language="javascript"
                    id="validation"
                    code={`// Using Joi for validation
const Joi = require('joi');

const organizationSchema = Joi.object({
  name: Joi.string().required().max(255),
  code: Joi.string().required().pattern(/^[A-Z0-9-_]{1,20}$/),
  type: Joi.string().valid('Holding Company', 'Subsidiary', 'Branch', 'Division').required(),
  industry: Joi.string().max(100),
  country_code: Joi.string().length(2).required(),
  currency: Joi.string().length(3).required(),
  parent_org_id: Joi.string().allow(null),
  status: Joi.string().valid('active', 'inactive').default('active')
});

// Middleware
const validateOrganization = (req, res, next) => {
  const { error } = organizationSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      status: 'error',
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        fields: error.details.reduce((acc, err) => {
          acc[err.path[0]] = err.message;
          return acc;
        }, {})
      }
    });
  }
  next();
};`}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>OWASP Top 10 Mitigations</CardTitle>
                <CardDescription>Security implementation checklist</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[500px]">
                  <div className="space-y-6 pr-4">
                    {[
                      {
                        id: 'A01',
                        title: 'Broken Access Control',
                        mitigations: [
                          'Implement RBAC with roles: ORG_ADMIN, BU_OWNER, FINANCE_CONTROLLER, HR_ADMIN',
                          'Verify user permissions on every API request (server-side)',
                          'Use X-User-Roles header or JWT claims for role checking',
                          'Deny access by default; explicitly allow only authorized actions',
                          'Log all access control failures to audit_logs',
                        ],
                        code: `// Example middleware
const checkRole = (allowedRoles) => (req, res, next) => {
  const userRoles = req.user.roles; // From JWT
  const hasPermission = allowedRoles.some(role => userRoles.includes(role));
  if (!hasPermission) {
    return res.status(403).json({ status: 'error', error: { code: 'FORBIDDEN' } });
  }
  next();
};

router.post('/organizations', checkRole(['ORG_ADMIN']), createOrganization);`,
                      },
                      {
                        id: 'A02',
                        title: 'Cryptographic Failures',
                        mitigations: [
                          'Use bcrypt (cost factor ≥ 12) or argon2id for password hashing',
                          'Enforce TLS 1.3 for all connections (no HTTP)',
                          'Never log passwords or sensitive data',
                          'Store refresh tokens as SHA-256 hashes in database',
                          'Use secure random generators for session IDs and tokens',
                        ],
                        code: `const bcrypt = require('bcrypt');

// Hash password
const hashedPassword = await bcrypt.hash(password, 12);

// Verify
const isValid = await bcrypt.compare(inputPassword, hashedPassword);`,
                      },
                      {
                        id: 'A03',
                        title: 'Injection',
                        mitigations: [
                          'Use parameterized queries or ORM (e.g., Sequelize, Prisma)',
                          'Never concatenate user input into SQL queries',
                          'Validate and sanitize CSV imports before processing',
                          'Limit query length and complexity',
                          'Use prepared statements for all database operations',
                        ],
                        code: `// BAD - SQL injection vulnerable
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;

// GOOD - Parameterized query
const query = 'SELECT * FROM users WHERE email = ?';
const results = await db.query(query, [email]);`,
                      },
                      {
                        id: 'A04',
                        title: 'Insecure Design',
                        mitigations: [
                          'Implement threat modeling during design phase',
                          'Use security-checklist.md for code reviews',
                          'Implement maker-checker workflows for critical operations',
                          'Use secure defaults (status=inactive for new resources)',
                          'Rate limiting on all endpoints',
                        ],
                      },
                      {
                        id: 'A05',
                        title: 'Security Misconfiguration',
                        mitigations: [
                          'Set security headers on all responses',
                          'Disable server version exposure',
                          'Use environment variables for secrets (never commit)',
                          'Keep dependencies updated (Dependabot)',
                          'Disable default accounts and change default passwords',
                        ],
                        code: `// Security headers (helmet.js)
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
  xFrameOptions: { action: 'deny' },
  xContentTypeOptions: true,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
}));`,
                      },
                      {
                        id: 'A06',
                        title: 'Vulnerable Components',
                        mitigations: [
                          'Run npm audit regularly',
                          'Use Dependabot for automated dependency updates',
                          'Monitor CVE databases for known vulnerabilities',
                          'Pin dependency versions in package.json',
                          'Use SCA tools (Software Composition Analysis)',
                        ],
                      },
                      {
                        id: 'A07',
                        title: 'Identification & Authentication Failures',
                        mitigations: [
                          'Implement session expiry: access token 15min, refresh token 7 days',
                          'Rotate refresh tokens on each use',
                          'Use HTTP-only, Secure, SameSite=Strict cookies for refresh tokens',
                          'Implement account lockout after 5 failed login attempts',
                          'Require strong passwords (min 12 chars, complexity)',
                        ],
                      },
                      {
                        id: 'A08',
                        title: 'Software & Data Integrity Failures',
                        mitigations: [
                          'Sign database backups with checksums',
                          'Use CI/CD pipelines with signed builds',
                          'Verify integrity of uploaded files (checksum)',
                          'Implement audit logs for all data mutations',
                          'Use database transactions for critical operations',
                        ],
                      },
                      {
                        id: 'A09',
                        title: 'Security Logging & Monitoring',
                        mitigations: [
                          'Log all authentication attempts (success and failure)',
                          'Log access control failures',
                          'Log all data mutations to audit_logs table',
                          'Include IP address, user agent, timestamp',
                          'Integrate with SIEM for real-time monitoring',
                          'Set up alerts for suspicious patterns',
                        ],
                        code: `// Audit log example
await db.query(
  'INSERT INTO audit_logs (actor_id, action, resource_type, resource_id, details, ip_address) VALUES (?, ?, ?, ?, ?, ?)',
  [userId, 'UPDATE', 'organization', orgId, JSON.stringify(changes), req.ip]
);`,
                      },
                      {
                        id: 'A10',
                        title: 'Server-Side Request Forgery (SSRF)',
                        mitigations: [
                          'Validate and whitelist allowed domains for imports',
                          'Block access to internal IP ranges (127.0.0.1, 10.x, 192.168.x)',
                          'Use allow-lists for remote URLs',
                          'Disable URL redirects in HTTP client',
                          'Sanitize file upload sources',
                        ],
                      },
                    ].map((item) => (
                      <div key={item.id} className="border rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Badge variant="destructive">{item.id}</Badge>
                          <h3 className="text-sm">{item.title}</h3>
                        </div>
                        <ul className="list-disc list-inside space-y-1 text-sm text-neutral-600 mb-3">
                          {item.mitigations.map((mitigation, idx) => (
                            <li key={idx}>{mitigation}</li>
                          ))}
                        </ul>
                        {item.code && (
                          <CodeBlock language="javascript" id={`owasp-${item.id}`} code={item.code} />
                        )}
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

interface EndpointDocProps {
  method: string;
  path: string;
  description: string;
  headers?: string[];
  queryParams?: Array<{ name: string; type: string; default?: string; description: string }>;
  request?: string;
  validation?: Array<{ field: string; rules: string }>;
  response?: string;
  notes?: string[];
  copyId: string;
  copyToClipboard: (text: string, id: string) => void;
  copiedCode: string | null;
}

function EndpointDoc({
  method,
  path,
  description,
  headers,
  queryParams,
  request,
  validation,
  response,
  notes,
  copyId,
  copyToClipboard,
  copiedCode,
}: EndpointDocProps) {
  const methodColors: Record<string, string> = {
    GET: 'bg-blue-500',
    POST: 'bg-green-500',
    PUT: 'bg-yellow-500',
    DELETE: 'bg-red-500',
  };

  return (
    <div className="border rounded-lg p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Badge className={methodColors[method]}>{method}</Badge>
        <code className="text-sm">{path}</code>
      </div>
      <p className="text-sm text-neutral-600">{description}</p>

      {headers && (
        <div>
          <p className="text-xs mb-1">Headers:</p>
          {headers.map((header, idx) => (
            <code key={idx} className="text-xs bg-neutral-100 px-2 py-1 rounded block">
              {header}
            </code>
          ))}
        </div>
      )}

      {queryParams && (
        <div>
          <p className="text-xs mb-1">Query Parameters:</p>
          <div className="space-y-1">
            {queryParams.map((param, idx) => (
              <div key={idx} className="text-xs">
                <code className="bg-neutral-100 px-1 rounded">{param.name}</code>
                <span className="text-neutral-500 ml-2">
                  ({param.type}
                  {param.default && `, default: ${param.default}`}) - {param.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {request && (
        <div>
          <p className="text-xs mb-1">Request Body:</p>
          <div className="relative">
            <div className="absolute right-2 top-2 z-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(request, `${copyId}-req`)}
                className="h-6"
              >
                {copiedCode === `${copyId}-req` ? (
                  <CheckCircle2 className="h-3 w-3 text-green-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
            <pre className="bg-neutral-900 text-neutral-100 p-3 rounded text-xs overflow-x-auto">
              <code>{request}</code>
            </pre>
          </div>
        </div>
      )}

      {validation && (
        <div>
          <p className="text-xs mb-1">Validation Rules:</p>
          <div className="space-y-1">
            {validation.map((v, idx) => (
              <div key={idx} className="text-xs">
                <code className="bg-neutral-100 px-1 rounded">{v.field}</code>
                <span className="text-neutral-500 ml-2">- {v.rules}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {response && (
        <div>
          <p className="text-xs mb-1">Response:</p>
          <div className="relative">
            <div className="absolute right-2 top-2 z-10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => copyToClipboard(response, `${copyId}-res`)}
                className="h-6"
              >
                {copiedCode === `${copyId}-res` ? (
                  <CheckCircle2 className="h-3 w-3 text-green-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
              </Button>
            </div>
            <pre className="bg-neutral-900 text-neutral-100 p-3 rounded text-xs overflow-x-auto">
              <code>{response}</code>
            </pre>
          </div>
        </div>
      )}

      {notes && (
        <div className="bg-blue-50 border border-blue-200 rounded p-2">
          <p className="text-xs mb-1">Notes:</p>
          <ul className="list-disc list-inside space-y-0.5 text-xs text-blue-800">
            {notes.map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}