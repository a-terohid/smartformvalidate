import { FieldSchema } from "../../type";

/**
 * categoryGeneralFieldSchema
 *
 */
export const categoryGeneralFieldSchema: FieldSchema = {
    fieldType: 'categoryGeneral',
    defaultLevel: 'normal',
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
             * - Must be one of the main categories
             */
            required: true,
            isEnum: ['Service', 'Product', 'Digital', 'Physical']
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only the most important categories
             */
            required: true,
            isEnum: ['Service', 'Product']
        }
    }
};