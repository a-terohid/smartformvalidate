/**
 * Built-in schema definition for timezone field.
 * Used to validate the user's selected timezone.
 */
export const timezoneFieldSchema = {
    fieldType: "timezone",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Soft validation: optional, checks if value is a valid timezone string */
            isTimezone: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Validates timezone format */
            isTimezone: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: ensures the timezone string is valid */
            isTimezone: true
        }
    }
};
