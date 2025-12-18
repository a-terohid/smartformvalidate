/**
 * isStrongPasswordValidator
 *
 * Description:
 * Validates that a password meets minimum length and character type requirements.
 *
 * RuleConfig example:
 * {
 *   minLength: 8,
 *   requiredTypes: ['uppercase', 'lowercase', 'number', 'special']
 * }
 */
export const isStrongPasswordValidator = (value, ruleConfig, formData) => {
    if (!ruleConfig || typeof value !== 'string')
        return null;
    const strValue = value;
    const config = typeof ruleConfig === 'object' ? ruleConfig : {};
    const minLength = config.minLength || 8;
    const requiredTypes = config.requiredTypes || ['uppercase', 'lowercase', 'number'];
    // ------------------- Length Check -------------------
    if (strValue.length < minLength) {
        return {
            rule: 'isStrongPassword',
            code: 'LENGTH_WEAK',
            message: `Password must be at least ${minLength} characters long.`,
            suggestion: `Increase the length of your password.`
        };
    }
    // ------------------- Complexity Check -------------------
    const typeRegex = {
        uppercase: /[A-Z]/,
        lowercase: /[a-z]/,
        number: /\d/,
        special: /[!@#$%^&*(),.?":{}|<>\/`~\\$]/
    };
    const missingTypes = requiredTypes.filter(type => !typeRegex[type].test(strValue));
    if (missingTypes.length > 0) {
        return {
            rule: 'isStrongPassword',
            code: 'COMPLEXITY_WEAK',
            message: `Password must include: ${missingTypes.join(', ')}.`,
            suggestion: `Add missing character types (e.g., uppercase, lowercase, number, special).`
        };
    }
    return null;
};
