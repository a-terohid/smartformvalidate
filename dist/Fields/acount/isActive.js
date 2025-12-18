/**
 * Built-in schema definition for isActive field.
 * Indicates whether a user or entity is active.
 */
export const isActiveFieldSchema = {
    fieldType: "isActive",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional boolean indicating active status */
            isBoolean: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            isBoolean: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            isBoolean: true
        }
    }
};
