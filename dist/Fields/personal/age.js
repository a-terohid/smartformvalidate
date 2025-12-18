/**
    * Built-in schema definition for age field.
    * Used to validate the age of a user.
*/
export const ageFieldSchema = {
    /** Unique identifier for age field */
    fieldType: "age",
    /**
        * Default validation level.
        * Normal level enforces required presence with reasonable age constraints.
    */
    defaultLevel: "normal",
    /**
    * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a number.
                * Minimum age: 10, optional field.
            */
            isNumber: true,
            minNumber: 10
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: number must be an integer between 18 and 100.
                * Suitable for general adult users.
            */
            isNumber: true,
            minNumber: 18,
            maxNumber: 100,
            isInteger: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: integer between 25 and 70.
                * Enforces stricter age range, for specific use-cases.
            */
            isNumber: true,
            minNumber: 25,
            maxNumber: 70,
            isInteger: true
        }
    }
};
