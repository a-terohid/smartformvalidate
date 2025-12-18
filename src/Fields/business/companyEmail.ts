import { FieldSchema } from "../../type";

/**
 * Centralized email validation regex patterns.
 * Each level represents a trade-off between strictness and user-friendliness.
 */
const EMAIL_REGEX = {
    /**
     * Very permissive pattern.
     * Only checks for the general shape: something@something.something
     * Useful for early validation or lenient forms.
     */
    soft: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,

    /**
     * Commonly accepted email pattern.
     * Covers most real-world valid email addresses without being overly strict.
     */
    normal: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,

    /**
     * RFC-inspired strict pattern.
     * Enforces length limits, valid characters, and domain structure.
     * Intended for high-confidence validation scenarios.
     */
    strict: /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}(?:\.[a-zA-Z0-9]{2,})?$/
};

/**
 * Company email field schema.
 *
 * Represents the official email address of the company.
 * Validation rules are grouped by strictness levels: soft, normal, strict.
 */
export const companyEmailFieldSchema: FieldSchema = {
    fieldType: "companyEmail",
    defaultLevel: "strict",
    rules: {
        // ------------------- Soft Level -------------------
        soft: {
            required: true,      // Field must be present
            isString: true,      // Value must be a string
            minLength: 5,        // Rough minimum length
            maxLength: 254,      // Maximum length per standards
            regex: EMAIL_REGEX.soft // Basic email format
        },

        // ------------------- Normal Level -------------------
        normal: {
            required: true,
            isString: true,
            minLength: 8,        // More realistic minimum
            maxLength: 254,
            regex: EMAIL_REGEX.normal // Widely accepted email regex
        },

        // ------------------- Strict Level -------------------
        strict: {
            required: true,
            isString: true,
            minLength: 12,       // Enforces longer, realistic addresses
            maxLength: 254,
            regex: EMAIL_REGEX.strict, // RFC-inspired strict validation
            mustExclude: [       // Disallow disposable email domains
                "@mailinator.com",
                "@tempmail.com"
            ]
        }
    }
};