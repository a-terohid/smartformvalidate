/**
* Built-in schema definition for emergency contact phone numbers.
* This field represents a critical contact and is required at all validation levels.
*/
export const emergencyPhoneFieldSchema = {
    /** Unique identifier for emergency phone fields */
    fieldType: "emergencyPhone",
    /**
        * Default validation level.
        * Emergency contact numbers should be validated strictly by default.
    */
    defaultLevel: "strict",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Emergency contact must always be provided */
            required: true,
            /**
                * Lenient emergency phone validation.
                * Ensures only a minimal viable length for contactability.
            */
            isPhoneNumberValid: {
                minLength: 8
            }
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Emergency contact must always be provided */
            required: true,
            /**
                * Standard emergency phone validation.
                * Assumes a fixed-length local phone number format.
            */
            isPhoneNumberValid: {
                minLength: 11,
                maxLength: 11
            }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Emergency contact must always be provided */
            required: true,
            /**
                * Strict emergency phone validation.
                * Enforces an exact phone number length with no flexibility.
            */
            isPhoneNumberValid: {
                minLength: 11,
                maxLength: 11
            }
        }
    }
};
