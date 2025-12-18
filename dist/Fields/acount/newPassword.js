/**
 * Built-in schema definition for new password field.
 * Used when setting or updating a user's password.
 * Ensures password strength and prevents reuse of the old password.
 */
export const newPasswordFieldSchema = {
    fieldType: "newPassword",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Minimal password strength check */
            isStrongPassword: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Enforces strong password with min length 8 and uppercase, lowercase, number */
            isStrongPassword: { minLength: 8, requiredTypes: ["uppercase", "lowercase", "number"] },
            /** Must not be the same as old password */
            mustExclude: { field: "oldPassword" }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Enforces stricter password with min length 10 and includes special character */
            isStrongPassword: { minLength: 10, requiredTypes: ["uppercase", "lowercase", "number", "special"] },
            /** Must not be the same as old password */
            mustExclude: { field: "oldPassword" }
        }
    }
};
