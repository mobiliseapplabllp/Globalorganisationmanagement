# 🌐 i18n Quick Reference Guide

## Quick Start

### Using Translations in Components

```typescript
import { useLanguage } from '../contexts/LanguageContext';

function MyComponent() {
  const { t, language, setLanguage, dir } = useLanguage();
  
  return (
    <div>
      <h1>{t('dashboard.title')}</h1>
      <p>{t('dashboard.subtitle')}</p>
      <button onClick={() => setLanguage('fr')}>
        Switch to French
      </button>
    </div>
  );
}
```

## Available Translation Keys

### Header & Navigation
```typescript
t('header.company')              // "MOBILISE APP LAB LIMITED"
t('header.subtitle')             // "Organization Master Management"
t('header.notifications')        // "Notifications"
t('header.profile')              // "Profile"
t('header.signOut')              // "Sign Out"
```

### Dashboard
```typescript
t('dashboard.title')             // "Organization Master Dashboard"
t('dashboard.organizations')     // "Organizations"
t('dashboard.profitCenters')     // "Profit Centers"
t('dashboard.costCenters')       // "Cost Centers"
t('dashboard.active')            // "Active"
t('dashboard.viewAnalytics')     // "View Analytics"
```

### Organizations
```typescript
t('org.title')                   // "Organizations"
t('org.addNew')                  // "Add Organization"
t('org.searchPlaceholder')       // "Search organizations..."
t('orgDrawer.organizationName')  // "Organization Name"
t('orgDrawer.save')              // "Save Organization"
```

### Geographic Master
```typescript
t('geo.title')                   // "Geographic Master Data"
t('geo.countries')               // "Countries"
t('geo.states')                  // "States/Provinces"
t('geo.cities')                  // "Cities"
t('geo.countryName')             // "Country Name"
```

### Actions
```typescript
t('action.add')                  // "Add"
t('action.edit')                 // "Edit"
t('action.delete')               // "Delete"
t('action.save')                 // "Save"
t('action.cancel')               // "Cancel"
t('action.export')               // "Export"
t('action.import')               // "Import"
```

### Status
```typescript
t('status.active')               // "Active"
t('status.inactive')             // "Inactive"
t('status.pending')              // "Pending"
t('status.approved')             // "Approved"
```

### Messages
```typescript
t('message.saveSuccess')         // "Saved successfully"
t('message.deleteSuccess')       // "Deleted successfully"
t('message.error')               // "An error occurred"
t('message.loading')             // "Loading..."
```

### Table
```typescript
t('table.name')                  // "Name"
t('table.code')                  // "Code"
t('table.status')                // "Status"
t('table.actions')               // "Actions"
t('table.noData')                // "No data available"
```

## Dynamic Values

### String Replacement
```typescript
// Translation key with placeholder
'table.showingRecords': 'Showing {from} to {to} of {total} records'

// Usage
const message = t('table.showingRecords')
  .replace('{from}', '1')
  .replace('{to}', '10')
  .replace('{total}', '100');
// Result: "Showing 1 to 10 of 100 records"
```

### Pluralization
```typescript
// Translation keys
'header.unread': 'You have {count} unread notification'
'header.unread_plural': 'You have {count} unread notifications'

// Usage
const count = 5;
const key = count === 1 ? 'header.unread' : 'header.unread_plural';
const message = t(key).replace('{count}', count.toString());
```

## Supported Languages

| Code | Language | Direction | Flag |
|------|----------|-----------|------|
| `en` | English | LTR | 🇬🇧 |
| `fr` | Français | LTR | 🇫🇷 |
| `de` | Deutsch | LTR | 🇩🇪 |
| `he` | עברית | **RTL** | 🇮🇱 |
| `ar` | العربية | **RTL** | 🇸🇦 |

## Changing Language

### Programmatically
```typescript
const { setLanguage } = useLanguage();

// Change to French
setLanguage('fr');

// Change to Arabic (RTL)
setLanguage('ar');
```

### Via UI
Users can change language using the language selector in the header (top-right corner).

## RTL Support

### Automatic RTL Detection
```typescript
const { dir } = useLanguage();

// Returns 'rtl' for Hebrew and Arabic
// Returns 'ltr' for all other languages
```

### Using Direction in Components
```typescript
function MyComponent() {
  const { dir } = useLanguage();
  
  return (
    <div className={dir === 'rtl' ? 'text-right' : 'text-left'}>
      {/* Content automatically adjusts */}
    </div>
  );
}
```

## Common Patterns

### Form Labels
```typescript
<Label htmlFor="name">
  {t('orgDrawer.organizationName')}
</Label>
<Input
  id="name"
  placeholder={t('orgDrawer.organizationName')}
/>
```

### Buttons
```typescript
<Button onClick={handleSave}>
  {t('action.save')}
</Button>

<Button onClick={handleCancel}>
  {t('action.cancel')}
</Button>
```

### Status Badges
```typescript
<Badge variant={getStatusVariant(status)}>
  {t(`status.${status.toLowerCase()}`)}
</Badge>
```

### Toast Messages
```typescript
import { toast } from 'sonner@2.0.3';

toast.success(t('message.saveSuccess'));
toast.error(t('message.error'));
```

### Page Titles
```typescript
<div>
  <h1>{t('dashboard.title')}</h1>
  <p className="text-sm text-neutral-600">
    {t('dashboard.subtitle')}
  </p>
</div>
```

## Adding New Translations

### Step 1: Add to English (Base)
```typescript
// /translations/en.ts
export default {
  // ... existing keys
  'myFeature.title': 'My New Feature',
  'myFeature.description': 'This is a new feature',
};
```

### Step 2: Add to All Other Languages
```typescript
// /translations/fr.ts
'myFeature.title': 'Ma nouvelle fonctionnalité',
'myFeature.description': 'Ceci est une nouvelle fonctionnalité',

// /translations/de.ts
'myFeature.title': 'Meine neue Funktion',
'myFeature.description': 'Dies ist eine neue Funktion',

// /translations/he.ts
'myFeature.title': 'התכונה החדשה שלי',
'myFeature.description': 'זוהי תכונה חדשה',

// /translations/ar.ts
'myFeature.title': 'ميزتي الجديدة',
'myFeature.description': 'هذه ميزة جديدة',
```

### Step 3: Use in Component
```typescript
function MyFeature() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h1>{t('myFeature.title')}</h1>
      <p>{t('myFeature.description')}</p>
    </div>
  );
}
```

## Best Practices

### ✅ DO
- Use translation keys for ALL user-facing text
- Group related translations with dot notation (e.g., `dashboard.title`)
- Keep keys descriptive and hierarchical
- Add translations to all language files simultaneously
- Test with different languages during development
- Use placeholder values for dynamic content

### ❌ DON'T
- Don't hardcode user-facing strings
- Don't use overly generic keys (e.g., `button1`, `text2`)
- Don't forget RTL languages when designing layouts
- Don't concatenate translated strings (breaks word order in some languages)
- Don't translate technical terms or proper nouns unnecessarily

## Naming Conventions

### Key Structure
```
section.subsection.element
```

### Examples
```typescript
'dashboard.title'                 // Dashboard page title
'org.addNew'                      // Organization add new button
'orgDrawer.organizationName'      // Organization name field in drawer
'table.actions'                   // Table actions column header
'message.saveSuccess'             // Save success message
```

## Testing Different Languages

### During Development
```typescript
// Temporary language switch for testing
useEffect(() => {
  setLanguage('ar'); // Test Arabic RTL
}, []);
```

### Language Switcher Component
Already built into the header - click the globe icon in the top-right.

## Troubleshooting

### Translation Not Showing
1. Check if key exists in translation file
2. Verify spelling of translation key
3. Ensure `useLanguage()` hook is imported
4. Check browser console for errors

### RTL Layout Issues
1. Verify `dir` attribute is set on root element
2. Check if component uses RTL-aware CSS
3. Test specifically with `he` or `ar` language

### Missing Translation
- Falls back to English if translation key doesn't exist
- Check browser console for warnings about missing keys

## Performance Notes

- ✅ Translations loaded once on app startup
- ✅ No network requests for changing languages
- ✅ Minimal re-rendering on language change
- ✅ LocalStorage caching for language preference

---

## Quick Reference Cheat Sheet

```typescript
// Import
import { useLanguage } from '../contexts/LanguageContext';

// Hook
const { t, language, setLanguage, dir } = useLanguage();

// Translate
{t('key.path')}

// Change Language
setLanguage('fr')

// Check Direction
{dir} // 'ltr' or 'rtl'

// Current Language
{language} // 'en', 'fr', 'de', 'he', 'ar'
```

---

*For complete translation key reference, see `/MULTILINGUAL_IMPLEMENTATION_COMPLETE.md`*
