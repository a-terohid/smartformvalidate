/**
    * Built-in schema definition for passport number field.
    * Used to validate a user's passport number with varying strictness levels.
*/
export const passportNumberFieldSchema = {
    /** Unique identifier for passport number field */
    fieldType: "passportNumber",
    /**
        * Default validation level.
        * Normal level enforces required presence with alphanumeric constraints.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with minimal length of 6.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 6
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with length between 6 and 15.
                * Only alphanumeric characters allowed.
            */
            isString: true,
            minLength: 6,
            maxLength: 15,
            regex: /^[a-zA-Z0-9]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with exact length of 9.
                * Must match pattern of two uppercase letters followed by seven digits (e.g., AA1234567).
            */
            isString: true,
            minLength: 9,
            maxLength: 9,
            regex: /^[A-Z]{2}\d{7}$/
        }
    }
};
