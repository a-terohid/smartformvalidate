/**
 * Built-in schema definition for "Remember Me" toggle.
 * Ensures the field is a boolean value.
 */
export const rememberMeFieldSchema = {
    fieldType: "rememberMe",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Soft validation: ensure boolean type */
            isBoolean: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Ensure boolean type */
            isBoolean: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Ensure boolean type */
            isBoolean: true
        }
    }
};
