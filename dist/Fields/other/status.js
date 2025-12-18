/**
 * Status field schema.
 *
 * Description:
 * Defines the current state of an entity (e.g., content, product, or record).
 * Soft level allows any status; strict level restricts to permanent or relevant statuses.
 */
const STATUS_OPTIONS = ['Draft', 'Pending', 'Active', 'Archived', 'Deleted'];
export const statusFieldSchema = {
    fieldType: 'status',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any defined status is allowed
             */
            isEnum: STATUS_OPTIONS
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must match one of the predefined statuses
             */
            required: true,
            isEnum: STATUS_OPTIONS
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only permanent or relevant statuses accepted
             */
            required: true,
            isEnum: ['Active', 'Archived']
        }
    }
};
