/**
    * Built-in schema definition for marital status field.
    * Used to validate a user's marital status selection.
*/
const MARITAL_STATUS_OPTIONS = ['Single', 'Married', 'Divorced', 'Widowed'];
export const maritalStatusFieldSchema = {
    /** Unique identifier for marital status field */
    fieldType: "maritalStatus",
    /**
        * Default validation level.
        * Normal level enforces required selection from all main options.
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
            isEnum: MARITAL_STATUS_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: required selection from all main options.
            */
            isEnum: MARITAL_STATUS_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: required selection only from 'Single' or 'Married'.
                * Excludes 'Divorced' and 'Widowed' for stricter enforcement.
            */
            isEnum: ['Single', 'Married']
        }
    }
};
