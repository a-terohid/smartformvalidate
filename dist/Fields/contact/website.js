/**
    * Built-in schema definition for website fields.
    * Primarily intended to validate URLs provided by users.
*/
export const websiteFieldSchema = {
    /** Unique identifier for website fields */
    fieldType: "website",
    /**
        * Default validation level.
        * Soft level allows minimal checks, mostly to ensure the input resembles a URL.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: only marks field as a URL.
                * Does not enforce presence.
            */
            isUrl: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: ensures input resembles a valid URL.
                * Field is still optional.
            */
            isUrl: true
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: required field that must be a valid URL.
                * Ensures presence and format correctness.
            */
            isUrl: true
        }
    }
};
