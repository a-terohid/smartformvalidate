import { ValidatorFn, FieldError } from "../type";

type NationalCompanyIdConfig = {
    country: string;               // ISO code: IR, DE, FR, US
    type: string;                  // NATIONAL_ID, TAX_ID, COMPANY_ID
    length?: number | number[];    // Allowed length(s)
    regex?: RegExp;                // Pattern to validate format
    checksum?: (value: string) => boolean; // Optional checksum function
};

/**
 * isNationalCompanyIdValidator
 *
 * Description:
 * Validates national or company identifiers based on country-specific rules.
 * Can validate format, length, and optional checksum.
 *
 * RuleConfig: NationalCompanyIdConfig
 */
export const isNationalCompanyIdValidator: ValidatorFn<string, NationalCompanyIdConfig> =
(value, config): FieldError | null => {

    // Skip validation if no config or value is not a string
    if (!config || typeof value !== "string") return null;

    // Normalize: remove spaces and dashes
    const normalized = value.replace(/[\s-]/g, "");

    // ------------------- Format Validation -------------------
    if (config.regex && !config.regex.test(normalized)) {
        return {
            rule: "isNationalCompanyIdValid",
            code: "INVALID_FORMAT",
            message: "Identifier format is invalid.",
            suggestion: "Check the required format for this identifier."
        };
    }

    // ------------------- Length Validation -------------------
    if (config.length) {
        const lengths = Array.isArray(config.length) ? config.length : [config.length];

        if (!lengths.includes(normalized.length)) {
            return {
                rule: "isNationalCompanyIdValid",
                code: "INVALID_LENGTH",
                message: "Identifier length is invalid.",
                suggestion: `Expected length: ${lengths.join(" or ")} characters.`
            };
        }
    }

    // ------------------- Checksum Validation -------------------
    if (config.checksum && !config.checksum(normalized)) {
        return {
            rule: "isNationalCompanyIdValid",
            code: "INVALID_CHECKSUM",
            message: "Identifier checksum validation failed.",
            suggestion: "Please verify the identifier number."
        };
    }

    return null;
};