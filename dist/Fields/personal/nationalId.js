/**
    * Built-in schema definition for national ID field.
    * Used to validate a user's national identification number.
*/
export const nationalIdFieldSchema = {
    /** Unique identifier for national ID field */
    fieldType: "nationalId",
    /**
    * Default validation level.
    * Strict level enforces required presence with exact length and format validation.
    */
    defaultLevel: "strict",
    /**
    * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
            * Soft validation: ensures value is a string with length between 8 and 12.
            * Validates format using isNationalIdValid.
            * Optional field, minimal enforcement.
            */
            isString: true,
            minLength: 8,
            maxLength: 12,
            isNationalId: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
            * Normal validation: string type enforced with exact length of 10.
            * Validates format using isNationalIdValid.
            */
            isString: true,
            minLength: 10,
            maxLength: 10,
            isNationalId: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
            * Strict validation: string type enforced with exact length of 10.
            * Validates format using isNationalIdValid.
            * Enforces official national ID format.
            */
            isString: true,
            minLength: 10,
            maxLength: 10,
            isNationalId: true
        }
    }
};
