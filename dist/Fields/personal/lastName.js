/**
    * Built-in schema definition for last name field.
    * Used to validate the last name of a user, supporting Latin and Persian characters.
*/
export const lastNameFieldSchema = {
    /** Unique identifier for last name field */
    fieldType: "lastName",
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
                * Normal validation: string type enforced with length between 2 and 60.
                * Allows letters (Latin & Persian), spaces, and hyphens.
            */
            isString: true,
            minLength: 2,
            maxLength: 60,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with length between 3 and 50.
                * Letters only (Latin & Persian), spaces, and hyphens.
                * Enforces more concise and standard last names.
            */
            isString: true,
            minLength: 3,
            maxLength: 50,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
