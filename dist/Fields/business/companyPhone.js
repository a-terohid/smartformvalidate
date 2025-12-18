/**
 * Company phone field schema.
 *
 * Represents the official phone number of the company.
 * Validation rules are grouped by strictness levels: soft, normal, strict.
 */
export const companyPhoneFieldSchema = {
    fieldType: 'companyPhone',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            isPhoneNumber: true // Basic phone number format validation
        },
        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            isPhoneNumber: {
                minLength: 11 // Minimum length for standard phone numbers
            }
        },
        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            isPhoneNumber: {
                minLength: 11,
                maxLength: 15 // Maximum length to cover international formats
            }
        }
    }
};
