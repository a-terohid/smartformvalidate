import { FieldSchema } from "../../type";

/**
 * CEO full name of the company.
 *
 * Validates that the CEO's name is properly formatted.
 * Soft level allows short names, normal enforces reasonable length, strict allows only letters and spaces.
 */
export const ceoNameFieldSchema: FieldSchema = {
    fieldType: 'ceoName',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            isString: true,
            minLength: 3 // Accept short names
        },

        // ------------------- Normal Level -------------------
        normal: { 
            required: true,
            isString: true,
            minLength: 5,
            maxLength: 100
        },

        // ------------------- Strict Level -------------------
        strict: { 
            required: true,
            isString: true,
            minLength: 10,
            maxLength: 70,
            // Only letters and spaces allowed
            regex: /^[a-zA-Z\u0600-\u06FF\s]+$/
        }
    }
};