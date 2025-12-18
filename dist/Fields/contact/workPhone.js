/**
    * Built-in schema definition for work phone field.
    * Used to validate professional or office phone numbers.
*/
export const workPhoneFieldSchema = {
    /** Unique identifier for work phone field */
    fieldType: "workPhone",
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
