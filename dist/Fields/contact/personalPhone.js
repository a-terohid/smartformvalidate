/**
    * Built-in schema definition for personal phone field.
    * Used to validate personal or mobile phone numbers.
*/
export const personalPhoneFieldSchema = {
    /** Unique identifier for personal phone field */
    fieldType: "personalPhone",
    /**
        * Default validation level.
        * Normal level enforces required presence and basic phone number length.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: checks if input resembles a phone number.
                * Optional field, minimal enforcement.
            */
            isPhoneNumber: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: ensures input is a phone number
                * with at least 11 digits.
            */
            isPhoneNumber: { minLength: 11 }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: ensures input is a phone number
                * with at least 11 digits.
                * Currently identical to normal level.
            */
            isPhoneNumber: { minLength: 11 }
        }
    }
};
