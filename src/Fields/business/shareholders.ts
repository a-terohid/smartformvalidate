import { FieldSchema } from "../../type";

/**
 * Shareholders information of the company.
 *
 * Soft: allows a short description,
 * Normal: enforces a reasonable length for textual listing,
 * Strict: requires a detailed format, potentially structured for server processing (e.g., JSON keys like "name" and "shares").
 */
export const shareholdersFieldSchema: FieldSchema = {
    fieldType: 'shareholders',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            isString: true, 
            minLength: 10 // Short description allowed
        },

        // ------------------- Normal Level -------------------
        normal: { 
            required: true, 
            isString: true, 
            minLength: 50, 
            maxLength: 500
        },

        // ------------------- Strict Level -------------------
        strict: { 
            required: true, 
            isString: true, 
            minLength: 100, 
            maxLength: 300,
            // Optional: enforce structured format (e.g., JSON keys) for server processing
            // mustInclude: ['"name"', '"shares"'] 
        }
    }
};