const EMPLOYMENT_STATUS_OPTIONS = [
    'Employed (Full-Time)',
    'Employed (Part-Time)',
    'Self-Employed',
    'Unemployed',
    'Student',
    'Retired',
    'Homemaker'
];
/**
    * Built-in schema definition for employment status field.
    * Represents the current employment status of the user.
*/
export const employmentStatusFieldSchema = {
    /** Unique identifier for employment status field */
    fieldType: "employmentStatus",
    /**
        * Default validation level.
        * Normal level enforces required presence with all employment options.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: allows any employment status.
                * Optional field with minimal enforcement.
            */
            isEnum: EMPLOYMENT_STATUS_OPTIONS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: ensures value is one of all employment options.
            */
            isEnum: EMPLOYMENT_STATUS_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: limits allowed values to primary employment statuses only.
                * Typically used in stricter forms or critical workflows.
            */
            isEnum: EMPLOYMENT_STATUS_OPTIONS.slice(0, 3) // Only full-time, part-time, self-employed
        }
    }
};
