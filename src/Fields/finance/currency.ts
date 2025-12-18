import { FieldSchema } from "../../type";

/**
 * Currency field schema.
 *
 * Represents the currency of an amount. Validation levels enforce progressively stricter rules.
 */
const CURRENCY_OPTIONS = ['IRR', 'USD', 'EUR', 'AED', 'CAD'];

export const currencyFieldSchema: FieldSchema = {
    fieldType: 'currency',
    defaultLevel: 'strict',
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            /**
             * Soft validation:
             * - Value must be one of the allowed currency codes
             */
            isEnum: CURRENCY_OPTIONS
        },

        // ------------------- Normal Level -------------------
        normal: {
            /**
             * Normal validation:
             * - Required field
             * - Must be one of the first three currency codes: IRR, USD, EUR
             */
            required: true,
            isEnum: CURRENCY_OPTIONS.slice(0, 3)
        },

        // ------------------- Strict Level -------------------
        strict: {
            /**
             * Strict validation:
             * - Required field
             * - Only allowed currency is IRR (Iranian Rial)
             */
            required: true,
            isEnum: ['IRR']
        }
    }
};