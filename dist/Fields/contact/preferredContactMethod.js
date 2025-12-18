const CONTACT_METHODS = ['Email', 'Mobile', 'Phone', 'WhatsApp', 'Telegram'];
/**
    * Built-in schema definition for preferred contact method field.
    * Used to specify how a user prefers to be contacted.
*/
export const preferredContactMethodFieldSchema = {
    /** Unique identifier for preferred contact method field */
    fieldType: "preferredContactMethod",
    /**
        * Default validation level.
        * Normal level enforces required presence but allows multiple options.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is one of the allowed contact methods.
                * Optional field, minimal enforcement.
            */
            isEnum: CONTACT_METHODS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: enforces value to be one of all allowed contact methods.
            */
            isEnum: CONTACT_METHODS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: only allows Email, Mobile, or Phone.
                * Limits selection to the most reliable contact methods.
            */
            isEnum: CONTACT_METHODS.slice(0, 3)
        }
    }
};
