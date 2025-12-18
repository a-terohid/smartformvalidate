import { FieldSchema } from "../../type";

/**
 * Payment Status field schema.
 *
 * Represents the current status of a payment. Validation levels enforce progressively stricter rules.
 */
const PAYMENT_STATUSES = ['Pending', 'Completed', 'Failed', 'Refunded', 'Cancelled'];

export const paymentStatusFieldSchema: FieldSchema = {
    fieldType: 'paymentStatus',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Value must be one of the allowed statuses
             */
            isEnum: PAYMENT_STATUSES
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Must be one of all defined statuses
             */
            required: true,
            isEnum: PAYMENT_STATUSES
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Only final statuses are allowed: Completed, Failed, Refunded
             */
            required: true,
            isEnum: ['Completed', 'Failed', 'Refunded']
        }
    }
};