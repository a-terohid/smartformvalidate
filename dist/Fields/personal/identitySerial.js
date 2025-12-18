/**
    * Built-in schema definition for identity serial number field.
    * Used to validate the serial component of a user's identity document.
*/
export const identitySerialFieldSchema = {
    /** Unique identifier for identity serial field */
    fieldType: "identitySerial",
    /**
        * Default validation level.
        * Normal level enforces required presence with a flexible alphanumeric pattern.
    */
    defaultLevel: "normal",
    /**
    * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string with minimal length of 3.
                * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 3
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced with length 10–15.
                * Must match pattern of three letters followed by 7–12 digits (case-insensitive).
            */
            isString: true,
            minLength: 10,
            maxLength: 15,
            regex: /^[a-zA-Z]{3}\d{7,12}$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with exact length of 12.
                * Must match pattern of three uppercase letters followed by 9 digits.
            */
            isString: true,
            minLength: 12,
            maxLength: 12,
            regex: /^[A-Z]{3}\d{9}$/
        }
    }
};
