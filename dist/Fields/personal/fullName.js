/**
    * Built-in schema definition for full name field.
    * Used to validate a user's full name, ensuring it contains at least a first and last name.
*/
export const fullNameFieldSchema = {
    /** Unique identifier for full name field */
    fieldType: "fullName",
    /**
        * Default validation level.
        * Normal level enforces required presence with basic spacing check.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with at least 5 characters.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 5
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with length between 5 and 100.
                * Must contain at least one whitespace character to indicate first + last name.
            */
            isString: true,
            minLength: 5,
            maxLength: 100,
            regex: /\s/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with length between 7 and 80.
                * Must start with non-space characters, contain at least one space, and then more non-space characters.
                * Enforces proper first + last name format.
            */
            isString: true,
            minLength: 7,
            maxLength: 80,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+\s[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
