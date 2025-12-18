/**
    * Built-in schema definition for nationality field.
    * Used to validate a user's nationality, supporting Latin and Persian characters.
*/
export const nationalityFieldSchema = {
    /** Unique identifier for nationality field */
    fieldType: "nationality",
    /**
        * Default validation level.
        * Normal level enforces required presence with reasonable length constraints.
    */
    defaultLevel: "normal",
    /**
    * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with at least 3 characters.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 3
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with length between 3 and 50.
                * Allows letters (Latin & Persian) and spaces.
            */
            isString: true,
            minLength: 3,
            maxLength: 50,
            pattern: /^[a-zA-Z\u0600-\u06FF\s]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with length between 3 and 30.
                * Allows letters (Latin & Persian) and spaces.
                * Enforces more concise and standard nationality names.
            */
            isString: true,
            minLength: 3,
            maxLength: 30,
            pattern: /^[a-zA-Z\u0600-\u06FF\s]+$/
        }
    }
};
