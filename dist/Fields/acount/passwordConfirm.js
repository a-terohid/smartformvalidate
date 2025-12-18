/**
 * Built-in schema definition for password confirmation field.
 * Ensures that the confirmed password matches the original password.
 */
export const passwordConfirmFieldSchema = {
    fieldType: "passwordConfirm",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation: checks if value matches the 'password' field.
             */
            isSameAs: "password"
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            /**
             * Normal validation: password confirmation must match the original password.
             */
            isSameAs: "password"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            /**
             * Strict validation: confirms that password matches exactly with the original.
             */
            isSameAs: "password"
        }
    }
};
