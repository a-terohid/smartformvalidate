/**
    * Built-in schema definition for field of study field.
    * Represents the user's academic major or area of specialization.
*/
export const fieldOfStudyFieldSchema = {
    /** Unique identifier for field of study field */
    fieldType: "fieldOfStudy",
    /**
        * Default validation level.
        * Normal level enforces required presence with flexible length constraints.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with minimal length.
                * Optional field with very basic validation.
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
                * Allows common academic field names and variations.
            */
            isString: true,
            minLength: 3,
            maxLength: 100
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces string type and allowed character set.
                * Intended for formal or official academic records.
            */
            isString: true,
            minLength: 3,
            maxLength: 100,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
