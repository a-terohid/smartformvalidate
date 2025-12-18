import { FieldSchema } from "../../type";

/**
 * Card expiration date field schema.
 * Expected format: MM/YY
 *
 * Validation levels:
 * - soft: Only validates format and basic expiration
 * - normal: Required and must not be expired
 * - strict: Required and must be valid for at least 1 more month
 *
 * This schema is designed for payment-related flows where
 * stricter validation is required.
 */
export const cardExpireFieldSchema: FieldSchema = {
	fieldType: "cardExpire",
	defaultLevel: "strict",
	rules: {
		soft: {
			// Basic format and expiration validation
			cardExpire: true
		},
		normal: {
			// Required field, card must not be expired
			required: true,
			cardExpire: { minMonthsAhead: 0 }
		},
		strict: {
			// Required field, card must remain valid for at least 1 more month
			required: true,
			cardExpire: { minMonthsAhead: 1 }
		}
	}
};