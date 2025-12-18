const TICKET_PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
/**
 * Ticket Priority field schema.
 *
 * Description:
 * Defines the urgency level of a support ticket or service request.
 * Useful for prioritizing responses and managing SLAs.
 */
export const ticketPriorityFieldSchema = {
    fieldType: "ticketPriority",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can be any predefined priority level
             */
            isEnum: TICKET_PRIORITIES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must match one of the defined priority levels
             */
            required: true,
            isEnum: TICKET_PRIORITIES
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Only allows high-urgency priorities
             * - Ensures attention is focused on critical tickets
             */
            required: true,
            isEnum: ['High', 'Urgent']
        }
    }
};
