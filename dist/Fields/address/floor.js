/**
    * Built-in schema definition for floor field.
    * Used to validate building floor numbers, including basements.
*/
export const floorFieldSchema = {
    /** Unique identifier for floor field */
    fieldType: "floor",
    /**
        * Default validation level.
        * Soft level is used since floor information may be optional.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures the value is an integer number.
                * No range restrictions applied.
            */
            isNumber: true,
            isInteger: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: allows reasonable floor range,
                * including basements (negative values).
            */
            isNumber: true,
            isInteger: true,
            minNumber: -2,
            maxNumber: 50
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces above-ground floors only.
                * Intended for standardized residential buildings.
            */
            isNumber: true,
            isInteger: true,
            minNumber: 1,
            maxNumber: 20
        }
    }
};
