const LANGUAGE_OPTIONS = ['en', 'fa', 'ar', 'de'];
/**
 * Built-in schema definition for language selection field.
 * Used to validate the user's preferred language.
 */
export const languageFieldSchema = {
    fieldType: "language",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Soft validation: optional, must be one of the allowed languages */
            isEnum: LANGUAGE_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: only 'en' or 'fa' allowed */
            isEnum: LANGUAGE_OPTIONS.slice(0, 2)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: only English allowed */
            isEnum: ['en']
        }
    }
};
