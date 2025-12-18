const CONTACT_TIMES = ['Morning', 'Afternoon', 'Evening', 'Any Time'];
/**
    * Built-in schema definition for preferred contact time field.
    * Used to indicate when a user prefers to be contacted.
*/
export const contactTimeFieldSchema = {
    /** Unique identifier for contact time field */
    fieldType: "contactTime",
    /**
        * Default validation level.
        * Soft level allows optional selection from all possible times.
    */
    defaultLevel: "soft",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: value must be one of the allowed times.
                * Field is optional, minimal enforcement.
            */
            isEnum: CONTACT_TIMES
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /**
                * Normal validation: value must be one of all allowed times.
                * Still optional but enforced to be a valid option.
            */
            isEnum: CONTACT_TIMES
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /**
                * Strict validation: limits selection to Morning or Afternoon.
                * Ensures stricter availability constraints.
            */
            isEnum: CONTACT_TIMES.slice(0, 2)
        }
    }
};
