/**
    * Built-in schema definition for insurance provider field.
    * Represents the insurance company or provider associated with the user.
*/
export const insuranceProviderFieldSchema = {
    /** Unique identifier for insurance provider field */
    fieldType: "insuranceProvider",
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
                * Normal validation: string type enforced with min 3 and max 100 characters.
            */
            isString: true,
            minLength: 3,
            maxLength: 100
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced with stricter length (5–70)
                * and regex to allow letters, spaces, dots, hyphens, and ampersands.
            */
            isString: true,
            minLength: 5,
            maxLength: 70,
            regex: /^[a-zA-Z\u0600-\u06FF\s\.\-&]+$/
        }
    }
};
