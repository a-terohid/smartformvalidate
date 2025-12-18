/**
    * Built-in schema definition for university field.
    * Represents the name of the university or higher education institution.
*/
export const universityFieldSchema = {
    /** Unique identifier for university field */
    fieldType: "university",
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
                * Normal validation: enforces string type with generous length limits.
                * Allows full university names and common naming variations.
            */
            isString: true,
            minLength: 3,
            maxLength: 150
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces string type and allowed character set.
                * Intended for official academic or institutional records.
            */
            isString: true,
            minLength: 3,
            maxLength: 150,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
