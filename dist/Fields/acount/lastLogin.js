/**
 * Built-in schema definition for lastLogin field.
 * Tracks the timestamp of a user's last login.
 */
export const lastLoginFieldSchema = {
    fieldType: "lastLogin",
    defaultLevel: "soft",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional date field */
            isDate: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            isDate: true,
            /** Date cannot be in the future */
            maxDate: "now"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            isDate: true,
            maxDate: "now"
        }
    }
};
