/**
    * Built-in schema definition for gender field.
    * Used to validate a user's gender selection.
*/
const GENDER_OPTIONS = ['Male', 'Female', 'Other', 'Prefer Not To Say'];
export const genderFieldSchema = {
    /** Unique identifier for gender field */
    fieldType: "gender",
    /**
        * Default validation level.
        * Normal level enforces required selection from main gender options.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: optional selection from all available options.
            */
            isEnum: GENDER_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: required selection from first three options (Male, Female, Other).
            */
            isEnum: GENDER_OPTIONS.slice(0, 3)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: required selection from only first two options (Male, Female).
                * Excludes 'Other' and 'Prefer Not To Say' for stricter enforcement.
            */
            isEnum: GENDER_OPTIONS.slice(0, 2)
        }
    }
};
