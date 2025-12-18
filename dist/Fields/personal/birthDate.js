/**
    * Built-in schema definition for birth date field.
    * Used to validate a user's date of birth.
*/
export const birthDateFieldSchema = {
    /** Unique identifier for birth date field */
    fieldType: "birthDate",
    /**
        * Default validation level.
        * Normal level enforces required presence with age constraints.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string representing a valid date.
                * Optional field, minimal enforcement.
            */
            isString: true,
            isDateValid: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: string type enforced.
                * User's age must be between 18 and 120.
            */
            isString: true,
            isValidBirthDate: {
                maxAge: 120,
                minAge: 18
            }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: string type enforced.
                * User's age must be between 25 and 100.
                * Ensures more stringent age range for specific use-cases.
            */
            isString: true,
            isValidBirthDate: {
                maxAge: 100,
                minAge: 25
            }
        }
    }
};
