/**
 * Built-in schema definition for password field.
 * Enforces different levels of password strength based on validation strictness.
 */
export const passwordFieldSchema = {
    fieldType: "password",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation: ensures value is a string with minimal length of 6.
             * Optional field, minimal enforcement.
             */
            isString: true,
            minLength: 6
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            /**
             * Normal validation: enforces a strong password with at least 8 characters,
             * requiring uppercase, lowercase, and numeric characters.
             */
            isStrongPassword: {
                minLength: 8,
                requiredTypes: ["uppercase", "lowercase", "number"]
            }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            /**
             * Strict validation: enforces a strong password with at least 10 characters,
             * requiring uppercase, lowercase, numeric, and special characters.
             * Ideally, should also check that password is not same as username.
             */
            isStrongPassword: {
                minLength: 10,
                requiredTypes: ["uppercase", "lowercase", "number", "special"]
            }
        }
    }
};
