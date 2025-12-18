/**
    * Built-in schema definition for birth place field.
    * Used to validate a user's place of birth, supporting Latin and Persian characters.
*/
export const birthPlaceFieldSchema = {
    /** Unique identifier for birth place field */
    fieldType: "birthPlace",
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
                * Soft validation: ensures value is a string with at least 2 characters.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 2
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with length between 3 and 50.
                * Allows letters (Latin & Persian), spaces, and hyphens.
            */
            isString: true,
            minLength: 3,
            maxLength: 50,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with length between 4 and 40.
                * Allows letters (Latin & Persian), spaces, and hyphens.
                * Enforces more concise and standard place names.
            */
            isString: true,
            minLength: 4,
            maxLength: 40,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
