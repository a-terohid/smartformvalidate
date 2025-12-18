/**
 * Campaign ID field schema.
 *
 * Description:
 * Represents the unique identifier of a marketing or sales campaign.
 * This field is typically used for tracking, analytics,
 * attribution, and data integrity across systems.
 */
export const campaignIdFieldSchema = {
    fieldType: "campaignId",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Only checks that the value is a string
             * - Useful for early-stage data or loosely validated inputs
             */
            isString: true
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Optional
             * - Must be a valid UUID
             * - Suitable for most production scenarios
             */
            isUuid: true
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Must be a valid UUID
             * - Ensures strong referential integrity
             * - Ideal for analytics, billing, or attribution systems
             */
            required: true,
            isUuid: true
        }
    }
};
