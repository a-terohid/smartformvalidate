/**
    * Built-in schema definition for identity card number field.
    * Used to validate a user's national or identity card number.
*/
export const identityCardNumberFieldSchema = {
    /** Unique identifier for identity card number field */
    fieldType: "identityCardNumber",
    /**
        * Default validation level.
        * Normal level enforces required presence with exact length and national ID validation.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with minimal length of 8.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 8
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with exact length of 10.
                * Validates national ID format.
            */
            isString: true,
            isNationalId: true,
            minLength: 10,
            maxLength: 10
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with exact length of 10.
                * National ID format strictly validated.
            */
            isString: true,
            isNationalId: true,
            minLength: 10,
            maxLength: 10
        }
    }
};
