const EDUCATION_LEVELS = [
    "None",
    "High School Diploma",
    "Associate Degree",
    "Bachelor's Degree",
    "Master's Degree",
    "PhD"
];
/**
    * Built-in schema definition for education level field.
    * Represents the highest level of formal education achieved by the user.
*/
export const educationLevelFieldSchema = {
    /** Unique identifier for education level field */
    fieldType: "educationLevel",
    /**
        * Default validation level.
        * Normal level enforces required presence with all standard education options.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /**
                * Soft validation: allows any predefined education level.
                * Optional field with no restriction on education depth.
            */
            isEnum: EDUCATION_LEVELS
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /**
                * Normal validation: requires a valid education level selection.
                * Covers all common education levels.
            */
            isEnum: EDUCATION_LEVELS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /**
                * Strict validation: requires higher education levels.
                * Intended for contexts where a minimum of a bachelor's degree is mandatory.
            */
            isEnum: [
                "Bachelor's Degree",
                "Master's Degree",
                "PhD"
            ]
        }
    }
};
