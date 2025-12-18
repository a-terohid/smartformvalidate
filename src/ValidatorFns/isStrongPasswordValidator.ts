import { ValidatorFn, FieldError } from "../type";

type PasswordType = 'uppercase' | 'lowercase' | 'number' | 'special';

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
export const isStrongPasswordValidator: ValidatorFn = (
    value: any, 
    ruleConfig: { minLength?: number, requiredTypes?: PasswordType[] } | boolean, 
    formData?: Record<string, any>
): FieldError | null => {

    if (!ruleConfig || typeof value !== 'string') return null;

    const strValue = value;
    const config = typeof ruleConfig === 'object' ? ruleConfig : {};
    const minLength = config.minLength || 8;
    const requiredTypes: PasswordType[] = config.requiredTypes || ['uppercase', 'lowercase', 'number'];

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
    const typeRegex: Record<PasswordType, RegExp> = {
        uppercase: /[A-Z]/,
        lowercase: /[a-z]/,
        number: /\d/,
        special: /[!@#$%^&*(),.?":{}|<>\/`~\\$]/
    };

    const missingTypes: PasswordType[] = requiredTypes.filter(type => !typeRegex[type].test(strValue));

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