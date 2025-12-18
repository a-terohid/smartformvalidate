const DISABILITY_OPTIONS = [
    "None",
    "Physical",
    "Sensory",
    "Mental",
    "Other"
];
/**
    * Built-in schema definition for disability status field.
    * Indicates whether the user has any type of disability.
*/
export const disabilityFieldSchema = {
    /** Unique identifier for disability field */
    fieldType: "disability",
    /**
        * Default validation level.
        * Soft level provides minimal enforcement.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: ensures value is one of the predefined options */
            isEnum: DISABILITY_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: value must match one of the defined options */
            isEnum: DISABILITY_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: same as normal but enforces user selection strictly */
            isEnum: DISABILITY_OPTIONS
        }
    }
};
