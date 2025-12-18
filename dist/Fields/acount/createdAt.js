/**
 * Built-in schema definition for createdAt field.
 * Represents the creation date of a record.
 */
export const createdAtFieldSchema = {
    fieldType: "createdAt",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional date field */
            isDate: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            isDate: true,
            /** Date cannot be in the future */
            maxDate: "today"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            isDate: true,
            maxDate: "today"
        }
    }
};
