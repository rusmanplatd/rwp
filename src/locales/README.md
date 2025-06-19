# Translations (i18n)

This directory contains all the translation files for the application. The translations are split into multiple files by category to make them easier to maintain.

## Directory Structure

```
locales/
├── en/                   # English translations
│   ├── common.json       # Common UI elements and shared translations
│   ├── home.json         # Home page translations
│   ├── projects.json     # Projects page translations
│   ├── blog.json         # Blog page translations
│   ├── ui.json           # UI component translations
│   └── skills.json       # Skills page translations
├── id/                   # Indonesian translations
│   ├── common.json       # Common UI elements and shared translations
│   ├── home.json         # Home page translations
│   ├── projects.json     # Projects page translations
│   ├── blog.json         # Blog page translations
│   ├── ui.json           # UI component translations
│   └── skills.json       # Skills page translations
├── index.ts              # Exports all translations
├── index.d.ts            # Type definitions for JSON imports
└── types.ts              # TypeScript types for translations
```

## Usage

### In Components

To use translations in your components, import the `useTranslation` hook from `react-i18next` and specify the namespace(s) you want to use:

```tsx
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  // For a single namespace
  const { t } = useTranslation('common');
  
  // For multiple namespaces
  const { t } = useTranslation(['common', 'home']);
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </div>
  );
};
```

### Accessing Translations from Different Namespaces

When using multiple namespaces, you can access translations from a specific namespace using the `namespace:key` syntax:

```tsx
const { t } = useTranslation(['common', 'home']);

// Access translation from the 'common' namespace (default)
const commonTitle = t('title');

// Access translation from the 'home' namespace
const homeTitle = t('home:title');
```

### Dynamic Translation Keys

For dynamic translation keys, you may need to suppress TypeScript errors:

```tsx
const { t, i18n } = useTranslation('skills');

// Suppress TypeScript errors with dynamic translation keys
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const tDynamic = t as any;

// Check if a translation exists
const translationKey = `descriptions.${skillId}`;
const hasTranslation = i18n.exists(`skills:${translationKey}`);

if (hasTranslation) {
  return tDynamic(`skills:${translationKey}`);
}
```

## Adding New Translations

1. Add your new translation key-value pairs to the appropriate JSON file in each language directory
2. If you need to add a new language:
   - Create a new directory with the language code (e.g., `fr/` for French)
   - Copy all JSON files from an existing language directory
   - Translate all values in the JSON files
   - Update `src/locales/index.ts` to include the new language
   - Update the language switcher component to include the new language

## Adding a New Namespace

If you need to add a new namespace (category):

1. Create a new JSON file in each language directory (e.g., `en/newNamespace.json` and `id/newNamespace.json`)
2. Update `src/locales/index.ts` to include the new namespace
3. Update `src/lib/i18n.ts` to include the new namespace in the `ns` array
4. Update `src/locales/types.ts` to include the new namespace type 