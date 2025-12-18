/**
    * Built-in schema definition for the primary address line (addressLine1) field.
    * Validates the main street address of a user with appropriate character restrictions.
*/
export const addressLine1FieldSchema = {
    /** Unique identifier for the addressLine1 field */
    fieldType: "addressLine1",
    /**
        * Default validation level.
        * Strict level enforces full-length address with allowed characters.
    */
    defaultLevel: "strict",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Soft validation: string type with minimal length of 5 */
            isString: true,
            min: 5
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: string type with length between 10–200 characters */
            isString: true,
            minLength: 10,
            maxLength: 200
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type with length between 15–150 characters.
                * Allowed characters include letters, numbers, spaces, dash, slash, dot, and comma.
            */
            isString: true,
            minLength: 15,
            maxLength: 150,
            regex: /^[a-zA-Z0-9\u0600-\u06FF\s\/\-\.,]+$/
        }
    }
};
