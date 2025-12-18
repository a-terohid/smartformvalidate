/**
 * Notes field schema.
 *
 * Description:
 * Allows storing optional textual notes related to a record.
 * Provides increasing validation strictness for content length and security.
 */
export const notesFieldSchema = {
    fieldType: "notes",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Maximum length 500 characters
             */
            isString: true,
            maxLength: 500
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Maximum length 1000 characters
             */
            isString: true,
            maxLength: 1000
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Optional
             * - Maximum length 2000 characters
             * - Must exclude potentially malicious content
             */
            isString: true,
            maxLength: 2000,
            mustExclude: ['<script>', 'sql_inject']
        }
    }
};
