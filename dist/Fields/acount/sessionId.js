/**
 * Built-in schema definition for sessionId field.
 * Represents a unique identifier for a user session.
 */
export const sessionIdFieldSchema = {
    fieldType: "sessionId",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional field; any string accepted */
            isString: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            /** Must be a valid UUID format */
            isUuidValid: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            /** Must be a valid UUID format */
            isUuidValid: true
        }
    }
};
