/**
    * Built-in schema definition for building number field.
    * Used to validate building or house numbers in postal addresses.
*/
export const buildingNumberFieldSchema = {
    /** Unique identifier for building number field */
    fieldType: "buildingNumber",
    /**
        * Default validation level.
        * Normal level enforces required presence with reasonable length limits.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string
                * with minimal length enforcement.
            */
            isString: true,
            minLength: 1
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: allows alphanumeric characters
                * and hyphen (e.g. "12-A", "45B").
            */
            isString: true,
            minLength: 1,
            maxLength: 10,
            regex: /^[a-zA-Z0-9\-]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: only alphanumeric characters allowed.
                * Hyphens are disallowed for stricter normalization.
            */
            isString: true,
            minLength: 1,
            maxLength: 6,
            regex: /^[a-zA-Z0-9]+$/
        }
    }
};
