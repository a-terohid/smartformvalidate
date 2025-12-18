/**
 * Built-in schema definition for old password field.
 * Typically used when verifying the user's current password before allowing updates.
 */
export const oldPasswordFieldSchema = {
    fieldType: "oldPassword",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Field must be present, minimal enforcement */
            required: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true
        }
    }
};
