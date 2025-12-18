/**
    * Built-in schema definition for job title field.
    * Represents the user's specific role or position within a job.
*/
export const jobTitleFieldSchema = {
    /** Unique identifier for job title field */
    fieldType: "jobTitle",
    /**
        * Default validation level.
        * Normal level enforces required presence with practical length constraints.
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
                * Optional field with very basic format enforcement.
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
                * Suitable for most real-world job titles.
            */
            isString: true,
            minLength: 3,
            maxLength: 50
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces string type and allowed character set.
                * Intended for official or formal records where job titles
                * must contain only letters, spaces, and hyphens.
            */
            isString: true,
            minLength: 3,
            maxLength: 50,
            regex: /^[a-zA-Z\u0600-\u06FF\s\-]+$/
        }
    }
};
