# Quickstart Guide: Translate Urdu Content

This guide outlines the steps to set up and run the Urdu translation feature in your Docusaurus project.

## Prerequisites

- Docusaurus project set up and running.
- Basic understanding of Docusaurus Internationalization (i18n).

## Setup Steps

1.  **Configure Locales in `docusaurus.config.js`**:
    Add `ur` (Urdu) to the `i18n.locales` array and define its `htmlLang`.

    ```javascript
    // docusaurus.config.js
    module.exports = {
      i18n: {
        defaultLocale: 'en',
        locales: ['en', 'ur'],
        localeConfigs: {
          ur: {
            label: 'Urdu',
            htmlLang: 'ur-PK',
          },
        },
      },
      // ... other configurations
    };
    ```

2.  **Create Translation Files**:
    For each content file you want to translate (e.g., `docs/intro.md`), create a corresponding Urdu version in the `i18n/ur` directory.

    Example: `docs/intro.md` -> `i18n/ur/docusaurus-plugin-content-docs/current/intro.md`

    For UI strings, create `code.json` files within `i18n/ur/docusaurus-theme-classic/` (or relevant plugin directories) for theme-specific translations.

    Example: `i18n/ur/docusaurus-theme-classic/code.json`
    ```json
    {
      "theme.docs.sidebar.category.toggle.label": "سائڈبار کیٹیگری ٹوگل",
      // ... other UI translations
    }
    ```

3.  **Add Language Dropdown to Navbar**:
    In `docusaurus.config.js`, add a `localeDropdown` item to your `navbar` configuration to allow users to switch languages.

    ```javascript
    // docusaurus.config.js
    module.exports = {
      themeConfig: {
        navbar: {
          items: [
            // ... other navbar items
            {
              type: 'localeDropdown',
              position: 'right',
            },
          ],
        },
        // ... other theme configurations
      },
      // ...
    };
    ```

## Running the Localized Site

To run your Docusaurus site with the Urdu locale in development mode:

```bash
npm run start -- --locale ur
```

To build the localized site for deployment:

```bash
npm run build
```
This will generate locale-specific builds in the `build` directory.

## Verifying the Feature

1.  Start your Docusaurus development server (`npm run start`).
2.  Navigate to a documentation page.
3.  Use the language dropdown in the navbar (if configured) to select "Urdu".
4.  Observe that the page reloads and the content is displayed in Urdu.
5.  Navigate to other pages to verify that the language preference persists.
