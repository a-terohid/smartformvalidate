/**
    * Built-in schema definition for weight field.
    * Used to validate a user's weight in kilograms.
*/
export const weightFieldSchema = {
    /** Unique identifier for weight field */
    fieldType: "weight",
    /**
        * Default validation level.
        * Normal level enforces required presence with reasonable weight range.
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
                * Minimum weight: 10 kg.
                * Optional field, minimal enforcement.
            */
            isNumber: true,
            minNumber: 10
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: number enforced between 10 and 300 kg.
                * Suitable for general population.
            */
            isNumber: true,
            minNumber: 10,
            maxNumber: 300
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: number enforced between 25 and 200 kg.
                * Enforces realistic weight range for specific use-cases.
            */
            isNumber: true,
            minNumber: 25,
            maxNumber: 200
        }
    }
};
