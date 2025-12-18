const RELIGION_OPTIONS = [
    "Islam",
    "Christianity",
    "Judaism",
    "Zoroastrianism",
    "Other",
    "Prefer Not To Say"
];
/**
    * Built-in schema definition for religion field.
    * Validates a user's declared religious affiliation.
*/
export const religionFieldSchema = {
    /** Unique identifier for religion field */
    fieldType: "religion",
    /**
        * Default validation level.
        * Normal level enforces required presence with selected options.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: value must match one of the defined options */
            isEnum: RELIGION_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: restricts value to main religions */
            isEnum: RELIGION_OPTIONS.slice(0, 4)
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: only 'Christianity' allowed */
            isEnum: ["Christianity"]
        }
    }
};
