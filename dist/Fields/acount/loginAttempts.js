/**
 * Built-in schema definition for loginAttempts field.
 * Tracks the number of failed login attempts for a user.
 */
export const loginAttemptsFieldSchema = {
    fieldType: "loginAttempts",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional numeric field, non-negative integer */
            isNumber: true,
            isInteger: true,
            minNumber: 0
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            isNumber: true,
            isInteger: true,
            /** Maximum 5 failed attempts */
            minNumber: 0,
            maxNumber: 5
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            isNumber: true,
            isInteger: true,
            /** Maximum 3 failed attempts */
            minNumber: 0,
            maxNumber: 3
        }
    }
};
