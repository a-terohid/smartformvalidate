/**
 * Priority field schema.
 *
 * Description:
 * Indicates the urgency or importance level of a task, ticket, or item.
 * Soft level allows any priority; strict level focuses on high-urgency items.
 */
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High', 'Critical'];
export const priorityFieldSchema = {
    fieldType: 'priority',
    defaultLevel: 'normal',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Any defined priority level is allowed
             */
            isEnum: PRIORITY_OPTIONS
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must match one of the predefined priorities
             */
            required: true,
            isEnum: PRIORITY_OPTIONS
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only high-urgency priorities accepted
             */
            required: true,
            isEnum: ['High', 'Critical']
        }
    }
};
