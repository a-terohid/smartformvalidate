import { FieldSchema } from "../../type";

/**
 * Company licenses or permits information.
 *
 * Soft:
 *  - Allows a brief textual description of licenses.
 *
 * Normal:
 *  - Requires a string with reasonable length.
 *  - Enforces a numeric-based format (e.g. license numbers separated by commas or dashes).
 *
 * Strict:
 *  - Requires a more detailed description.
 *  - Intended for validated, production-ready company records.
 */
export const licensesFieldSchema: FieldSchema = {
    fieldType: 'licenses',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            isString: true, 
            minLength: 10
        },

        // ------------------- Normal Level -------------------
        normal: { 
            required: true, 
            isString: true, 
            minLength: 20, 
            maxLength: 200,
            // Ensures at least one numeric license identifier exists
            // Examples: "12345", "12345, 67890", "12345-67890"
            regex: /^\d[\d,\s\-]+$/ 
        },

        // ------------------- Strict Level -------------------
        strict: { 
            required: true, 
            isString: true, 
            minLength: 30, 
            maxLength: 150
        }
    }
};