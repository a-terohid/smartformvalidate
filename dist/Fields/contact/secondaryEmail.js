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
     * Built-in schema definition for email fields.
     * Validation behavior changes based on the selected strictness level.
*/
export const secondaryEmailFieldSchema = {
    /** Unique identifier used to match this schema */
    fieldType: 'email',
    /**
        * Default validation level.
        * Applied when no explicit level is provided in the FieldConfig.
    */
    defaultLevel: 'normal',
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Field must be present */
            required: true,
            /** Value must be a string */
            isString: true,
            /** Minimum length to roughly match a@b.c */
            minLength: 5,
            /** Maximum length defined by email standards */
            maxLength: 254,
            /** Basic email format validation */
            regex: EMAIL_REGEX.soft
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            required: true,
            isString: true,
            /** More realistic minimum length for typical emails */
            minLength: 8,
            maxLength: 254,
            /** Widely accepted email regex */
            regex: EMAIL_REGEX.normal
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            required: true,
            isString: true,
            /** Enforces longer, more realistic addresses */
            minLength: 12,
            maxLength: 254,
            /** RFC-inspired strict validation */
            regex: EMAIL_REGEX.strict,
            /**
             * Explicitly disallow known disposable email providers.
             * Helps reduce spam and low-quality registrations.
             */
            mustExclude: ['@mailinator.com', '@tempmail.com']
        }
    }
};
