/**
    * Built-in schema definition for insurance number field.
    * Used to validate a user's insurance or social security number.
*/
export const insuranceNumberFieldSchema = {
    /** Unique identifier for insurance number field */
    fieldType: "insuranceNumber",
    /**
        * Default validation level.
        * Normal level enforces required presence with exact length and numeric format.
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
                * Normal validation: string type with exact length of 16.
                * Ensures numeric-only format.
            */
            isString: true,
            minLength: 16,
            maxLength: 16,
            regex: /^\d+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces same rules as normal level.
                * Maintains exact length and numeric-only requirement.
            */
            isString: true,
            minLength: 16,
            maxLength: 16,
            regex: /^\d+$/
        }
    }
};
