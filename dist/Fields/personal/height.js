/**
    * Built-in schema definition for height field.
    * Used to validate a user's height in centimeters.
*/
export const heightFieldSchema = {
    /** Unique identifier for height field */
    fieldType: "height",
    /**
        * Default validation level.
        * Normal level enforces required presence with reasonable height range.
    */
    defaultLevel: "normal",
    /**
    * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is an integer number.
                * Minimum height: 100 cm.
                * Optional field, minimal enforcement.
            */
            isNumber: true,
            isInteger: true,
            minNumber: 100
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: integer number enforced between 100 and 250 cm.
                * Suitable for general adult population.
            */
            isNumber: true,
            isInteger: true,
            minNumber: 100,
            maxNumber: 250
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: integer number enforced between 140 and 220 cm.
                * Enforces realistic human height range for specific use-cases.
            */
            isNumber: true,
            isInteger: true,
            minNumber: 140,
            maxNumber: 220
        }
    }
};
