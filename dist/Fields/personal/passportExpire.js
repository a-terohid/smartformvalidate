/**
    * Built-in schema definition for passport expiration date field.
    * Used to validate the expiration date of a user's passport.
*/
export const passportExpireFieldSchema = {
    /** Unique identifier for passport expiration field */
    fieldType: "passportExpire",
    /**
        * Default validation level.
        * Normal level enforces required presence and ensures the date is not in the past.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a valid date.
                * Optional field, minimal enforcement.
            */
            isDate: true
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: date type enforced.
                * Expiration date must not be in the past (minDate = today).
            */
            isDate: true,
            minDate: "today"
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: date type enforced.
                * Expiration date must be at least 6 months from now to meet stricter criteria.
            */
            isDate: true,
            minDate: "6_months_from_now"
        }
    }
};
