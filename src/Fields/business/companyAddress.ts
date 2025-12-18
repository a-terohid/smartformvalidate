
import { FieldSchema } from "../../type";

/**
 * Company address field schema.
 *
 * Represents the official physical address of the company.
 * Validation rules are grouped by strictness levels: soft, normal, strict.
 */
export const companyAddressFieldSchema: FieldSchema = {
    fieldType: 'companyAddress',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: { 
            isString: true,             // Must be a string
            minLength: 10               // Minimum length for rough address
        },

        // ------------------- Normal Level -------------------
        normal: { 
            required: true,             // Field must be present
            isString: true,             
            minLength: 15,              // Minimum length for typical addresses
            maxLength: 250              // Maximum reasonable length
        },

        // ------------------- Strict Level -------------------
        strict: { 
            required: true,             
            isString: true,             
            minLength: 20,              
            maxLength: 180,             
            regex: /^[a-zA-Z0-9\u0600-\u06FF\s\/\-\.,]+$/ // General regex for letters, numbers, Persian characters, and common address symbols
        }
    }
};