// List of states/provinces in Iran; in a full implementation, should be filtered based on selected country
const STATE_OPTIONS_IRAN = ['Tehran', 'Fars', 'Isfahan', 'Khorasan Razavi', 'Other'];
/**
    * Built-in schema definition for state field.
    * Validates a user's selected state or province within a country.
*/
export const stateFieldSchema = {
    /** Unique identifier for state field */
    fieldType: "state",
    /**
        * Default validation level.
        * Normal level enforces required presence with allowed state values.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: string with minimum length 2 */
            isString: true,
            minLength: 2
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: value must be one of the allowed states */
            isEnum: STATE_OPTIONS_IRAN
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: string type with length limits and only Persian/English letters and spaces */
            isString: true,
            minLength: 3,
            maxLength: 50,
            regex: /^[a-zA-Z\u0600-\u06FF\s]+$/
        }
    }
};
