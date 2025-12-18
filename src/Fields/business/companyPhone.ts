
import { FieldSchema } from "../../type";

/**
 * Company phone field schema.
 *
 * Represents the official phone number of the company.
 * Validation rules are grouped by strictness levels: soft, normal, strict.
 */
export const companyPhoneFieldSchema: FieldSchema = {
    fieldType: 'companyPhone',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            isPhoneNumber: true // Basic phone number format validation
        },

        // ------------------- Normal Level -------------------
        normal: { 
            required: true,             // Field must be present
            isPhoneNumber: { 
                minLength: 11           // Minimum length for standard phone numbers
            }
        },

        // ------------------- Strict Level -------------------
        strict: { 
            required: true,             // Field must be present
            isPhoneNumber: { 
                minLength: 11,          // Minimum length
                maxLength: 15           // Maximum length to cover international formats
            }
        }
    }
};