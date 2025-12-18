/**
    * Built-in schema definition for military status field.
    * Used to validate a user's military service status selection.
*/
const MILITARY_STATUS_OPTIONS = [
    'Completed',
    'Exempt - Permanent',
    'Exempt - Medical',
    'Educational Deferment',
    'Unfinished'
];
export const militaryStatusFieldSchema = {
    /** Unique identifier for military status field */
    fieldType: "militaryStatus",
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
                * Soft validation: optional selection from all available military status options.
            */
            isEnum: MILITARY_STATUS_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: required selection from all main military status options.
            */
            isEnum: MILITARY_STATUS_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: required selection only from 'Completed' or 'Exempt - Permanent'.
                * Excludes other deferments or unfinished statuses for stricter enforcement.
            */
            isEnum: ['Completed', 'Exempt - Permanent']
        }
    }
};
