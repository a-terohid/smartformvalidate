import { FieldSchema } from "../../type";

/**
    * Built-in schema definition for mobile (cellphone) fields.
    * Intended primarily for validating mobile numbers rather than landlines.
*/
export const mobileFieldSchema: FieldSchema = {
    /** Unique identifier for mobile fields */
    fieldType: 'mobile',

    /**
        * Default validation level applied
        * when no explicit level is provided.
    */
    defaultLevel: 'normal',

    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Lenient phone number validation.
                * Only checks the general length range.
            */
            isPhoneNumberValid: {
                minLength: 8,
                maxLength: 15
            }
        },

        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,

            /**
                * Standard phone number validation.
                * Assumes a fixed-length local format.
            */
            isPhoneNumberValid: {
                minLength: 11,
                maxLength: 11
            }
        },

        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,

            /**
                * Strict phone number validation.
                * Enforces an exact length with no flexibility.
            */
            isPhoneNumberValid: {
                minLength: 11,
                maxLength: 11
            }
        }
    }
};