# Drawer Components i18n Implementation Guide

## Overview
This guide provides the complete implementation pattern for adding i18n support to all 6 drawer components.

## Status

### ✅ Completed
1. **Translation Keys Added** - All 200+ drawer translation keys added to English (en.ts) and French (fr.ts)
2. **useLanguage Hook** - Added to ProfitCenterDrawer.tsx

### 🔄 In Progress
- Replacing hardcoded English strings with t() function calls in all 6 drawers

### ⏳ Remaining
1. Add drawer translation keys to Spanish (es.ts), Hebrew (he.ts), and Arabic (ar.ts)
2. Complete string replacements in all 6 drawer components

## Translation Keys Structure

All drawer components follow this pattern:

### Profit Center Drawer (`pcDrawer.*`)
- `pcDrawer.title` - "Profit Center"
- `pcDrawer.editTitle` - Description for edit mode
- `pcDrawer.createTitle` - Description for create mode
- `pcDrawer.tabDetails`, `pcDrawer.tabCostCenters`, `pcDrawer.tabFinancials`, `pcDrawer.tabActivityLog`
- Field labels: `pcDrawer.profitCenterName`, `pcDrawer.code`, `pcDrawer.region`, etc.
- Placeholders: `pcDrawer.profitCenterNamePlaceholder`, `pcDrawer.codePlaceholder`, etc.
- Actions: `pcDrawer.close`, `pcDrawer.saveChanges`

### Cost Center Drawer (`ccDrawer.*`)
### Department Drawer (`deptDrawer.*`)
### Designation Drawer (`desigDrawer.*`)
### Business Unit Drawer (`buDrawer.*`)
### Location Drawer (`locDrawer.*`)

## Implementation Pattern

### Step 1: Add useLanguage Hook

```typescript
import { useLanguage } from '../contexts/LanguageContext';

export function ProfitCenterDrawer({...}) {
  const { t } = useLanguage();
  // ... rest of component
}
```

### Step 2: Replace Breadcrumb Strings

```typescript
// BEFORE:
<BreadcrumbLink className="flex items-center gap-2">
  <Building2 className="h-4 w-4" />
  Organization
</BreadcrumbLink>

// AFTER:
<BreadcrumbLink className="flex items-center gap-2">
  <Building2 className="h-4 w-4" />
  {t('pcDrawer.organization')}
</BreadcrumbLink>
```

### Step 3: Replace Sheet Title and Description

```typescript
// BEFORE:
<SheetTitle>
  {profitCenter?.profitCenterName || 'Profit Center'}
</SheetTitle>
<SheetDescription>
  {profitCenter ? 'Edit profit center details and manage cost centers' : 'Create a new profit center'}
</SheetDescription>

// AFTER:
<SheetTitle>
  {profitCenter?.profitCenterName || t('pcDrawer.title')}
</SheetTitle>
<SheetDescription>
  {profitCenter ? t('pcDrawer.editTitle') : t('pcDrawer.createTitle')}
</SheetDescription>
```

### Step 4: Replace Tab Labels

```typescript
// BEFORE:
<TabsTrigger value="details">
  <Info className="h-4 w-4 mr-2" />
  Details
</TabsTrigger>

// AFTER:
<TabsTrigger value="details">
  <Info className="h-4 w-4 mr-2" />
  {t('pcDrawer.tabDetails')}
</TabsTrigger>
```

### Step 5: Replace Form Labels and Placeholders

```typescript
// BEFORE:
<Label htmlFor="pcName">Profit Center Name *</Label>
<Input
  id="pcName"
  value={formData.profitCenterName || ''}
  onChange={(e) => setFormData({ ...formData, profitCenterName: e.target.value })}
  placeholder="Enter profit center name"
  className="bg-white"
/>

// AFTER:
<Label htmlFor="pcName">{t('pcDrawer.profitCenterName')} *</Label>
<Input
  id="pcName"
  value={formData.profitCenterName || ''}
  onChange={(e) => setFormData({ ...formData, profitCenterName: e.target.value })}
  placeholder={t('pcDrawer.profitCenterNamePlaceholder')}
  className="bg-white"
/>
```

### Step 6: Replace Select Placeholders and Options

```typescript
// BEFORE:
<SelectValue placeholder="Select currency" />
<SelectContent>
  <SelectItem value="GBP">GBP</SelectItem>
  <SelectItem value="USD">USD</SelectItem>
  <SelectItem value="EUR">EUR</SelectItem>
  <SelectItem value="INR">INR</SelectItem>
</SelectContent>

// AFTER:
<SelectValue placeholder={t('pcDrawer.selectCurrency')} />
<SelectContent>
  <SelectItem value="GBP">GBP</SelectItem>
  <SelectItem value="USD">USD</SelectItem>
  <SelectItem value="EUR">EUR</SelectItem>
  <SelectItem value="INR">INR</SelectItem>
</SelectContent>

// Note: Currency codes (GBP, USD, EUR, INR) remain untranslated as they are international standards
// For costing methods and status values, use translations:
<SelectItem value="Standard">{t('pcDrawer.methodStandard')}</SelectItem>
<SelectItem value="Active">{t('status.active')}</SelectItem>
```

### Step 7: Replace Table Headers

```typescript
// BEFORE:
<TableHead>Name</TableHead>
<TableHead>Code</TableHead>
<TableHead>Function</TableHead>

// AFTER:
<TableHead>{t('pcDrawer.tableNameHeader')}</TableHead>
<TableHead>{t('pcDrawer.tableCodeHeader')}</TableHead>
<TableHead>{t('pcDrawer.tableFunctionHeader')}</TableHead>
```

### Step 8: Replace Empty State Messages

```typescript
// BEFORE:
<p className="text-neutral-600">No Cost Centers yet.</p>
<p className="text-sm text-neutral-500">Start by adding one.</p>

// AFTER:
<p className="text-neutral-600">{t('pcDrawer.noCostCenters')}</p>
<p className="text-sm text-neutral-500">{t('pcDrawer.noCostCentersDesc')}</p>
```

### Step 9: Replace Button Labels

```typescript
// BEFORE:
<Button variant="outline" onClick={() => onOpenChange(false)}>
  Close
</Button>
<Button onClick={handleSave}>
  Save Changes
</Button>

// AFTER:
<Button variant="outline" onClick={() => onOpenChange(false)}>
  {t('pcDrawer.close')}
</Button>
<Button onClick={handleSave}>
  {t('pcDrawer.saveChanges')}
</Button>
```

### Step 10: Replace Activity Log Labels

```typescript
// BEFORE:
<p className="text-neutral-600">Created by</p>
<p className="text-neutral-600">Last modified by</p>

// AFTER:
<p className="text-neutral-600">{t('pcDrawer.createdBy')}</p>
<p className="text-neutral-600">{t('pcDrawer.lastModifiedBy')}</p>
```

## Complete Component Examples

### ProfitCenterDrawer Key Replacements (195 strings)

All hardcoded strings in ProfitCenterDrawer.tsx need to be replaced with translation keys. Here's the comprehensive list:

1. **Breadcrumbs** (2): `Organization`, `Profit Center`
2. **Sheet Title/Description** (3): `Profit Center`, edit/create descriptions
3. **Tab Labels** (4): `Details`, `Cost Centers`, `Financials`, `Activity Log`
4. **Form Labels** (16): Field names like "Profit Center Name *", "Code *", etc.
5. **Placeholders** (13): Input placeholders
6. **Select Options** (15): Method types, status values
7. **Table Headers** (6): Column names
8. **Empty States** (3): No data messages
9. **Buttons** (3): `Close`, `Save Changes`, `Add Cost Center`
10. **Activity Labels** (2): `Created by`, `Last modified by`
11. **Notes/Help Text** (1): Cost center instructions

### Cost CenterDrawer Key Replacements (154 strings)

### DepartmentDrawer Key Replacements (82 strings)

### DesignationDrawer Key Replacements (97 strings)

### BusinessUnitDrawer Key Replacements (76 strings)

### LocationDrawer Key Replacements (91 strings)

## Translation Key Naming Convention

- **Drawer Prefix**: Each drawer has a unique prefix (pcDrawer, ccDrawer, deptDrawer, desigDrawer, buDrawer, locDrawer)
- **Field Names**: Use camel case for field names (e.g., `profitCenterName`, `costCenterName`)
- **Placeholders**: Add "Placeholder" suffix (e.g., `profitCenterNamePlaceholder`)
- **Tabs**: Prefix with "tab" (e.g., `tabDetails`, `tabActivityLog`)
- **Actions**: Use simple action names (e.g., `close`, `save`, `cancel`)
- **Descriptions**: Use "Description" suffix (e.g., `editDescription`, `createDescription`)
- **Common Elements**: Use existing common keys (e.g., `status.active`, `status.inactive`)

## Adding Translations to Remaining Language Files

### Spanish (es.ts)
### Hebrew (he.ts)  
### Arabic (ar.ts)

Each file needs ALL drawer translation keys added in the same location (after `aria.viewActivityDetails` and before `// CSV Export Headers`).

## Testing Checklist

For each drawer component:

- [ ] Import useLanguage hook
- [ ] Add `const { t } = useLanguage();`
- [ ] Replace all breadcrumb text
- [ ] Replace sheet title and description
- [ ] Replace all tab labels
- [ ] Replace all form labels
- [ ] Replace all input placeholders
- [ ] Replace all select placeholders
- [ ] Replace all select option text (where appropriate)
- [ ] Replace all table headers
- [ ] Replace all button text
- [ ] Replace all empty state messages
- [ ] Replace all activity log labels
- [ ] Replace all help text/notes
- [ ] Test with all 5 languages
- [ ] Verify RTL support for Hebrew and Arabic

## Priority Order

1. ✅ Add all translation keys to English (DONE)
2. ✅ Add all translation keys to French (DONE)
3. ⏳ Update ProfitCenterDrawer.tsx (IN PROGRESS)
4. Update CostCenterDrawer.tsx
5. Update DepartmentDrawer.tsx
6. Update DesignationDrawer.tsx
7. Update BusinessUnitDrawer.tsx
8. Update LocationDrawer.tsx
9. Add translations to Spanish
10. Add translations to Hebrew
11. Add translations to Arabic

## Estimated Effort

- **Per drawer component**: 30-45 minutes to replace all strings
- **Per language file**: 20-30 minutes to add all drawer translations
- **Total**: 4-6 hours for complete implementation

## Notes

- Status values like "Active", "Inactive", "Pending Approval" should use common status keys (`status.active`, etc.)
- Currency codes (GBP, USD, EUR, INR) should NOT be translated
- ISO codes and technical identifiers should NOT be translated
- User names in mock data can remain untranslated for now
- Focus on UI labels, placeholders, and user-facing messages

## Example: Complete Profit Center Drawer Implementation

See `/components/examples/ProfitCenterDrawer_i18n_complete.tsx.example` for a fully translated version showing every string replacement.
