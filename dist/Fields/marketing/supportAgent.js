/**
 * Support Agent field schema.
 *
 * Description:
 * Identifies the agent responsible for handling a support ticket.
 * Helps in assignment tracking, accountability, and performance reporting.
 */
export const supportAgentFieldSchema = {
    fieldType: "supportAgent",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can be any string (agent name)
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Agent name must have at least 3 characters
             */
            required: true,
            isString: true,
            minLength: 3
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a system UUID to uniquely identify the agent
             */
            required: true,
            isUuid: true
        }
    }
};
