/**
    * Built-in schema definition for city field.
    * Used to validate a user's city within a state or province.
*/
export const cityFieldSchema = {
    /** Unique identifier for city field */
    fieldType: "city",
    /**
        * Default validation level.
        * Normal level enforces required presence with basic string validation.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: string with minimal length 2 */
            isString: true,
            minLength: 2
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: string type with length between 3 and 70 */
            isString: true,
            minLength: 3,
            maxLength: 70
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
