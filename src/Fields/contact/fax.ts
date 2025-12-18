import { FieldSchema } from "../../type";

/**
     * Built-in schema definition for fax number fields.
     * Fax numbers are treated similarly to landline numbers,
     * with generally relaxed validation rules.
*/
export const faxFieldSchema: FieldSchema = {
    /** Unique identifier for fax fields */
    fieldType: 'fax',

    /**
        * Default validation level.
        * Fax numbers are often optional, so the default is lenient.
    */
    defaultLevel: 'soft',

    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Lenient fax number validation.
                * Only checks a reasonable length range.
            */
            isPhoneNumberValid: {
                minLength: 8,
                maxLength: 15
            }
        },

        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Standard fax number validation.
                * Still does not enforce presence.
            */
            isPhoneNumberValid: {
                minLength: 8,
                maxLength: 15
            }
        },

        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Fax number must be provided */
            required: true,

            /**
                * Strict fax number validation.
                * Enforces presence but keeps format flexible.
            */
            isPhoneNumberValid: {
                minLength: 8,
                maxLength: 15
            }
        }
    }
};