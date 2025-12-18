/**
 * cardExpireValidator
 *
 * Description:
 * Validates a credit/debit card expiration date in MM/YY format.
 * Can also enforce a minimum validity period in months.
 *
 * RuleConfig example: { minMonthsAhead: 3 }
 */
export const cardExpireValidator = (value, config, formData) => {
    // If no value provided, skip validation
    if (!value)
        return null;
    // Match MM/YY format
    const match = value.match(/^(0[1-9]|1[0-2])\/(\d{2})$/);
    if (!match) {
        return {
            rule: "cardExpire",
            code: "INVALID_FORMAT",
            message: "Expiration date must be in MM/YY format.",
            suggestion: "Enter a valid expiration date like 09/27."
        };
    }
    const month = parseInt(match[1], 10);
    const year = 2000 + parseInt(match[2], 10);
    // Last moment of the expiry month
    const expiryDate = new Date(year, month, 0, 23, 59, 59);
    const now = new Date();
    // Check if card is already expired
    if (expiryDate < now) {
        return {
            rule: "cardExpire",
            code: "CARD_EXPIRED",
            message: "The card has already expired.",
            suggestion: "Use a card with a valid expiration date."
        };
    }
    // Check minimum months ahead if configured
    if (config === null || config === void 0 ? void 0 : config.minMonthsAhead) {
        const minDate = new Date();
        minDate.setMonth(minDate.getMonth() + config.minMonthsAhead);
        if (expiryDate < minDate) {
            return {
                rule: "cardExpire",
                code: "EXPIRY_TOO_SOON",
                message: `The card must be valid for at least ${config.minMonthsAhead} more month(s).`,
                suggestion: "Use a card with a later expiration date."
            };
        }
    }
    return null;
};
