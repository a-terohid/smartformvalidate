/**
    * Built-in schema definition for Instagram ID fields.
    * Used to validate usernames or account identifiers on Telegram.
*/
export const instagramIdFieldSchema = {
    /** Unique identifier for Instagram ID fields */
    fieldType: 'instagramId',
    /**
        * Default validation level.
        * Soft level allows minimal checks, mostly presence of a string.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: just mark as a social ID.
                * No minimum length or presence enforced.
            */
            isSocial: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: require minimal length.
                * Still optional, but enforces some content.
            */
            isSocial: { minLength: 5 }
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: ensures presence and minimum length.
                * Helps prevent empty or trivially short usernames.
            */
            isSocial: { minLength: 5 }
        }
    }
};
