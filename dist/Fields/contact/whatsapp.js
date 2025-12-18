/**
    * Built-in schema definition for WhatsApp contact fields.
    * Primarily intended for phone numbers used in WhatsApp accounts.
*/
export const whatsappFieldSchema = {
    /** Unique identifier for WhatsApp fields */
    fieldType: "whatsapp",
    /**
        * Default validation level.
        * Soft level allows minimal checks, mostly for presence of a number.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: only marks field as a phone number.
                * Does not enforce minimum length or presence.
            */
            isPhoneNumber: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: ensures a minimal viable length for WhatsApp number.
                * Optional field but must have at least 10 digits if provided.
            */
            isPhoneNumber: { minLength: 10 }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: enforces required and a longer minimum length.
                * Helps ensure international format or full valid number.
            */
            isPhoneNumber: { minLength: 12 }
        }
    }
};
