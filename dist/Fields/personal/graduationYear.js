const currentYear = new Date().getFullYear();
const minYear = currentYear - 100;
/**
    * Built-in schema definition for graduation year field.
    * Represents the year when the user graduated or will graduate.
*/
export const graduationYearFieldSchema = {
    /** Unique identifier for graduation year field */
    fieldType: "graduationYear",
    /**
        * Default validation level.
        * Normal level enforces required presence with realistic numeric limits.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is an integer within a broad historical range.
                * Optional field, minimal enforcement.
            */
            isNumber: true,
            isInteger: true,
            minNumber: minYear
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: integer type within realistic graduation range.
                * Allows graduation from any valid institution historically.
            */
            isNumber: true,
            isInteger: true,
            minNumber: minYear,
            maxNumber: currentYear
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces integer type within reasonable modern range.
                * Avoids unrealistically old graduation years for strict use cases.
            */
            isNumber: true,
            isInteger: true,
            minNumber: minYear,
            maxNumber: currentYear
        }
    }
};
