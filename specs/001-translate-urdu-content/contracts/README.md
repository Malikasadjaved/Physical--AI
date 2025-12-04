# API Contracts: Translate Urdu Content

This feature primarily leverages Docusaurus's built-in Internationalization (i18n) capabilities, which handle content translation and language switching on the client side, with a full page refresh on language change.

Therefore, **no new explicit API contracts (e.g., REST or GraphQL endpoints) are required** for this feature as the translation mechanism relies on Docusaurus's static site generation and client-side content rendering based on the selected locale. The Docusaurus i18n system manages the loading of translated content files.

Any interaction related to language preference persistence will be handled via browser mechanisms (e.g., local storage or cookies) as configured by Docusaurus, rather than direct API calls.
