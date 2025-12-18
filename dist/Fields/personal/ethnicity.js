const ETHNICITY_OPTIONS = [
    "Persian",
    "Azeri",
    "Kurdish",
    "Gilaki",
    "Mazandarani",
    "Arab",
    "Other"
];
/**
    * Built-in schema definition for ethnicity field.
    * Used to validate a user's declared ethnic background.
*/
export const ethnicityFieldSchema = {
    fieldType: "ethnicity",
    defaultLevel: "normal",
    rules: {
        soft: {
            isEnum: ETHNICITY_OPTIONS
        },
        normal: {
            required: true,
            isEnum: ETHNICITY_OPTIONS.slice(0, 6)
        },
        strict: {
            required: true,
            isEnum: ["Persian", "Azeri", "Kurdish"]
        }
    }
};
