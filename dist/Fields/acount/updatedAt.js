/**
 * Built-in schema definition for updatedAt field.
 * Represents the last update timestamp of a record.
 */
export const updatedAtFieldSchema = {
    fieldType: "updatedAt",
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
