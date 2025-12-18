/**
 * metadataFieldSchema
 *
 * Field representing metadata of an entity.
 * Soft: Optional, must be an object.
 * Normal: Optional, must be an object with up to 20 properties.
 * Strict: Required, must be an object containing 'author' and 'createdAt' keys.
 */
export const metadataFieldSchema = {
    fieldType: "metadata",
    defaultLevel: "soft",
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
             * - Must be an object
             * - Maximum 20 properties
             */
            isObject: true,
            maxProperties: 20
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be an object
             * - Must include keys: 'author' and 'createdAt'
             */
            required: true,
            isObject: true,
            mustHaveKeys: ["author", "createdAt"]
        }
    }
};
