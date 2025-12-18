/**
    * Built-in schema definition for latitude coordinate field.
    * Used to validate geographical latitude values in decimal format.
*/
export const latitudeFieldSchema = {
    /** Unique identifier for latitude field */
    fieldType: "latitude",
    /**
        * Default validation level.
        * Strict level is used by default since coordinates are usually required.
    */
    defaultLevel: "strict",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures the value is numeric
                * and falls within valid latitude coordinate range.
            */
            isNumber: true,
            isCoordinate: "latitude"
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: enforces numeric type
                * with valid latitude coordinate constraints.
            */
            isNumber: true,
            isCoordinate: "latitude"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: identical to normal level.
                * Ensures latitude is always provided and strictly valid.
            */
            isNumber: true,
            isCoordinate: "latitude"
        }
    }
};
