const CATEGORY_OPTIONS = ['Technical', 'Billing', 'Sales', 'Feature Request', 'Bug Report', 'General'];
/**
 * Ticket Category field schema.
 *
 * Description:
 * Categorizes support tickets to streamline handling and reporting.
 * Useful for routing tickets to the appropriate team and analyzing trends.
 */
export const ticketCategoryFieldSchema = {
    fieldType: "ticketCategory",
    defaultLevel: "normal",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Optional
             * - Can be any predefined category
             */
            isEnum: CATEGORY_OPTIONS
        },
        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required
             * - Must match one of the defined categories
             */
            required: true,
            isEnum: CATEGORY_OPTIONS
        },
        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required
             * - Focused on critical categories
             * - Ensures attention to technical and bug-related tickets
             */
            required: true,
            isEnum: ['Technical', 'Bug Report']
        }
    }
};
