/**
    * Built-in schema definition for blood type field.
    * Used to validate a user's blood type (e.g., A+, O-, AB+, etc.).
*/
export const bloodTypeFieldSchema = {
    /** Unique identifier for blood type field */
    fieldType: "bloodType",
    /**
        * Default validation level.
        * Normal level enforces required presence with standard blood type validation.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: validates format as a blood type.
                * Optional field, minimal enforcement.
            */
            isBloodType: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: validates format as a blood type.
            */
            isBloodType: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: validates format as a blood type.
                * Same as normal, but strictly required.
            */
            isBloodType: true
        }
    }
};
