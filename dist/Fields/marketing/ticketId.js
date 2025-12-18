/**
 * Ticket ID field schema.
 *
 * Description:
 * Represents a unique identifier for support tickets, requests, or service entries.
 * Used to track, manage, and reference tickets in CRM or support systems.
 */
export const ticketIdFieldSchema = {
    fieldType: "ticketId",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Must be a string
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must be a valid UUID
             */
            required: true,
            isUuid: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid UUID
             * - Ensures uniqueness and reliability for ticket tracking
             */
            required: true,
            isUuid: true
        }
    }
};
