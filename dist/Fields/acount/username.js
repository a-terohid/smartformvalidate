/**
 * Schema definition for username field.
 * Used for authentication, display names, and identification.
 */
export const usernameFieldSchema = {
    fieldType: "username",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation allows minimal username length.
             * Suitable for optional username input or pre-validation.
             */
            isString: true,
            minLength: 4,
            maxLength: 30,
            regex: /^[a-zA-Z0-9_]+$/
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation enforces required presence,
             * reasonable length, and allowed characters (letters, numbers, underscore).
             */
            required: true,
            isString: true,
            minLength: 6,
            maxLength: 30,
            regex: /^[a-zA-Z0-9_]+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation is for highly secure or critical systems.
             * Slightly tighter length, letters and numbers only (underscore optional).
             */
            required: true,
            isString: true,
            minLength: 8,
            maxLength: 20,
            regex: /^[a-zA-Z0-9_]+$/
        }
    }
};
