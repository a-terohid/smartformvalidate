/**
    * Built-in schema definition for mother name field.
    * Used to validate a user's mother name, supporting Latin and Persian characters.
*/
export const motherNameFieldSchema = {
    /** Unique identifier for mother name field */
    fieldType: "motherName",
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
                * Normal validation: string type enforced with length between 2 and 50.
                * Allows letters (Latin & Persian), spaces, and hyphens.
            */
            isString: true,
            minLength: 2,
            maxLength: 50,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with length between 3 and 30.
                * Letters only (Latin & Persian), spaces, and hyphens.
                * Enforces more concise and standard mother names.
            */
            isString: true,
            minLength: 3,
            maxLength: 30,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
