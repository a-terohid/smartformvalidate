/**
    * Built-in schema definition for work email field.
    * Used to validate professional or corporate email addresses.
*/
export const workEmailFieldSchema = {
    /** Unique identifier for work email field */
    fieldType: "workEmail",
    /**
        * Default validation level.
        * Normal level enforces required presence and valid email format.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: checks only if the input resembles an email.
                * Optional field, minimal enforcement.
            */
            isEmail: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: ensures input is a valid email.
            */
            isEmail: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: ensures valid email and excludes common personal domains.
                * For example, Gmail addresses are not allowed.
            */
            isEmail: true,
            mustExclude: "@gmail.com"
        }
    }
};
