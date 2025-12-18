/**
 * selectedOptionFieldSchema
 *
 * Field for capturing a selected option from a set of choices.
 * Soft: Can be any string.
 * Normal: Must match one of the options defined in the `options` field.
 * Strict: Required string with stricter system-level validation.
 */
export const selectedOptionFieldSchema = {
    fieldType: "selectedOption",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any string allowed
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a string
             * - Value must exist in the referenced `options` field
             */
            required: true,
            isString: true,
            isEnum: { referenceField: "options" }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a string
             * - Additional strict validations can be applied if needed
             */
            required: true,
            isString: true
        }
    }
};
