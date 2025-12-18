/**
 * Schema definition for nearby landmark field.
 * Used to describe a recognizable place close to the address
 * (e.g. school, mosque, hospital, mall).
 */
export const nearbyLandmarkFieldSchema = {
    /** Unique identifier for nearby landmark field */
    fieldType: "nearbyLandmark",
    /**
     * Default validation level.
     * Soft by default since nearby landmarks are often optional.
     */
    defaultLevel: "soft",
    /**
     * Validation rules grouped by strictness level.
     */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
             * Soft validation: only checks basic string existence
             * with a minimal readable length.
             */
            isString: true,
            minLength: 5
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
             * Normal validation: ensures a meaningful description
             * of the nearby landmark.
             */
            isString: true,
            minLength: 10,
            maxLength: 100
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
             * Strict validation: landmark becomes mandatory
             * and must be clearly descriptive.
             */
            regex: /^[a-zA-Z0-9\u0600-\u06FF\s\-\.,]+$/,
            required: true,
            isString: true,
            minLength: 15,
            maxLength: 80
        }
    }
};
