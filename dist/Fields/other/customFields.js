/**
 * customFieldsFieldSchema
 *
 * Field representing user-defined custom fields.
 * Soft: Optional object.
 * Normal: Object with values of type string, number, or boolean.
 * Strict: Required object, with a maximum total size of 10 KB.
 */
export const customFieldsFieldSchema = {
    fieldType: "customFields",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be an object
             */
            isObject: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Object values must be string, number, or boolean
             */
            isObject: true,
            validateValues: { type: ['string', 'number', 'boolean'] }
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an object
             * - Total size of all fields must not exceed 10 KB
             */
            required: true,
            isObject: true,
            maxLengthInBytes: 10240
        }
    }
};
