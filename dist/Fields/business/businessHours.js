/**
 * Business Hours field schema.
 *
 * Description:
 * Defines the official working hours of a business.
 * This field is used for customer information,
 * operational clarity, and service availability validation.
 */
export const businessHoursFieldSchema = {
    fieldType: "businessHours",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts a short free-text description of business hours
             * - Minimal length to avoid empty or meaningless values
             */
            isString: true,
            minLength: 5
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a readable string
             * - Supports simple human-friendly formats
             *   (e.g. "Mon-Fri 9-17", "Saturday 10:00 - 18:00")
             */
            required: true,
            isString: true,
            minLength: 10,
            maxLength: 50,
            regex: /^[a-zA-Z\s\d:\-]+$/
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Enforces a well-defined and predictable format
             * - Suitable for automation, integrations, and structured parsing
             *
             * Examples:
             * - "Mon-Fri: 9:00 - 17:00"
             * - "Sat: 10 - 14"
             * - "24/7: 0 - 24"
             */
            required: true,
            isString: true,
            regex: /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun|Mon-Fri|Mon-Sat|24\/7):\s\d{1,2}(:\d{2})?\s*-\s*\d{1,2}(:\d{2})?$/
        }
    }
};
