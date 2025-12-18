/**
    * Built-in schema definition for contact note field.
    * Used to store additional notes or comments provided by the user.
*/
export const contactNoteFieldSchema = {
    /** Unique identifier for contact note field */
    fieldType: "contactNote",
    /**
        * Default validation level.
        * Soft level allows longer optional notes.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string.
                * Maximum length allowed: 200 characters.
            */
            isString: true,
            maxLength: 200
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: string type enforced.
                * Maximum length reduced to 150 characters for standard notes.
            */
            isString: true,
            maxLength: 150
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
                * Strict validation: string type enforced.
                * Maximum length limited to 100 characters to ensure brevity.
            */
            isString: true,
            maxLength: 100
        }
    }
};
