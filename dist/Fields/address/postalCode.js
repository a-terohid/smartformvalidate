/**
    * Built-in schema definition for postal code field.
    * Used to validate national postal codes (10-digit numeric format).
*/
export const postalCodeFieldSchema = {
    /** Unique identifier for postal code field */
    fieldType: "postalCode",
    /**
        * Default validation level.
        * Normal level enforces required presence with exact length validation.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: allows postal code as a string
                * with minimal length enforcement.
            */
            isString: true,
            min: 5
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: enforces exact 10-digit numeric postal code.
            */
            isString: true,
            minLength: 10,
            maxLength: 10,
            regex: /^\d{10}$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: same as normal level.
                * Ensures postal code strictly matches 10-digit numeric format.
            */
            isString: true,
            minLength: 10,
            maxLength: 10,
            regex: /^\d{10}$/
        }
    }
};
