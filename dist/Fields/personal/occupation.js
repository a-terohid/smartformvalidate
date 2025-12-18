/**
    * Built-in schema definition for occupation field.
    * Represents the user's primary job or professional role.
*/
export const occupationFieldSchema = {
    /** Unique identifier for occupation field */
    fieldType: "occupation",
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
                * Soft validation: ensures value is a string with a minimal length.
                * Optional field with basic format enforcement.
            */
            isString: true,
            minLength: 3
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: enforces string type with reasonable length limits.
                * Allows flexibility for common real-world occupation names.
            */
            isString: true,
            minLength: 3,
            maxLength: 70
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces string type and character set.
                * Intended for formal or official contexts where only letters,
                * spaces, and hyphens are allowed.
            */
            isString: true,
            minLength: 3,
            maxLength: 70,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
