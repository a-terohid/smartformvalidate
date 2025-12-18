/**
    * Built-in schema definition for district field.
    * Can represent a numeric district code or a named district depending on level.
*/
export const districtFieldSchema = {
    /** Unique identifier for district field */
    fieldType: "district",
    /**
        * Default validation level.
        * Soft level allows optional short strings for numeric codes.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: string up to 10 characters (e.g., numeric code) */
            isString: true,
            maxLength: 10
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Normal validation: string up to 50 characters */
            isString: true,
            /** Can contain numbers, letters, Persian/English characters, spaces, or hyphens */
            maxLength: 50,
            regex: /^[a-zA-Z0-9\u0600-\u06FF\s\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Strict validation: numeric district code (1 to 3 digits) */
            isString: true,
            maxLength: 30,
            regex: /^\d{1,3}$/
        }
    }
};
