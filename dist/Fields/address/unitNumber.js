/**
    * Built-in schema definition for unit number field.
    * Used to validate apartment, unit, or suite numbers in addresses.
*/
export const unitNumberFieldSchema = {
    /** Unique identifier for unit number field */
    fieldType: "unitNumber",
    /**
        * Default validation level.
        * Soft level is used since unit number may not always exist.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: ensures value is a string
                * with minimal length enforcement.
            */
            isString: true,
            minLength: 1
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: allows alphanumeric characters,
                * hyphen and slash (e.g. "3-A", "12/4").
            */
            isString: true,
            minLength: 1,
            maxLength: 10,
            regex: /^[a-zA-Z0-9\-\/]+$/
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: only alphanumeric characters allowed.
                * Intended for normalized and database-safe values.
            */
            isString: true,
            minLength: 1,
            maxLength: 5,
            regex: /^[a-zA-Z0-9]+$/
        }
    }
};
