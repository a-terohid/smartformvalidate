const FUNNEL_STAGES = [
    "Awareness",
    "Interest",
    "Consideration",
    "Intent",
    "Evaluation",
    "Purchase"
];
/**
 * Funnel Stage field schema.
 *
 * Description:
 * Represents the current stage of a lead or customer
 * within the marketing or sales funnel.
 * This field is critical for lead scoring,
 * sales prioritization, and funnel analytics.
 */
export const funnelStageFieldSchema = {
    fieldType: "funnelStage",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Accepts all funnel stages
             * - Useful for early tracking or incomplete lead data
             */
            isEnum: FUNNEL_STAGES
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Supports the full funnel lifecycle
             * - Suitable for most CRM and marketing systems
             */
            required: true,
            isEnum: FUNNEL_STAGES
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Restricted to high-intent, late-stage leads
             * - Ideal for sales-qualified or revenue-focused flows
             */
            required: true,
            isEnum: ["Purchase", "Evaluation"]
        }
    }
};
