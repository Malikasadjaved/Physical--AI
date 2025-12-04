# Data Model: Translate Urdu Content

## Entity: Module Content

**Description**: Represents the translatable content within a Docusaurus module, including text, images, and other media.

**Attributes**:
- `id`: Unique identifier for the content block (implicit, handled by Docusaurus content structure).
- `default_language_text`: Original content in the default language (e.g., English).
- `urdu_text`: Translated content in Urdu.
- `status`: Translation status (e.g., 'translated', 'partial', 'untranslated').

**Relationships**:
- Associated with a Docusaurus module/page.

**Validation Rules**:
- `default_language_text` must always be present.
- `urdu_text` may be null if translation is not available (fallback to default language).

## Entity: Language Preference

**Description**: Represents the user's chosen language for displaying content.

**Attributes**:
- `user_id`: Identifier for the user (if authenticated, otherwise implicit for session).
- `selected_locale`: The chosen language locale (e.g., 'en', 'ur').

**Relationships**:
- Directly influences the `Module Content` displayed to the user.

**Validation Rules**:
- `selected_locale` must be a valid and supported locale (e.g., 'en', 'ur').
- `selected_locale` should persist across sessions (e.g., using browser local storage or Docusaurus's i18n persistence mechanisms).
