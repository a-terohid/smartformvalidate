/**
    * Built-in schema definition for longitude coordinate field.
    * Used to validate geographical longitude values in decimal format.
*/
export const longitudeFieldSchema = {
    /** Unique identifier for longitude field */
    fieldType: "longitude",
    /**
        * Default validation level.
        * Strict level is used by default since longitude is typically required.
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
                * and falls within valid longitude coordinate range.
            */
            isNumber: true,
            isCoordinate: "longitude"
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: enforces numeric type
                * with valid longitude coordinate constraints.
            */
            isNumber: true,
            isCoordinate: "longitude"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: identical to normal level.
                * Ensures longitude is always provided and strictly valid.
            */
            isNumber: true,
            isCoordinate: "longitude"
        }
    }
};
