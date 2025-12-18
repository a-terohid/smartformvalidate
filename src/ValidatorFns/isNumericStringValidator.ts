import { ValidatorFn, FieldError } from "../type";

/**
 * isNumericStringValidator
 *
 * Description:
 * Validates that a value is a string consisting only of numeric characters.
 *
 * Example valid values: "123", "0456"
 */
export const isNumericStringValidator: ValidatorFn<any, boolean> = (
    value
): FieldError | null => {

    // If the value is not a string, return an error
    if (typeof value !== "string") {
        return {
            rule: "isNumericString",
            code: "NOT_A_STRING",
            message: "Input must be a string containing only digits.",
            suggestion: "Provide the value as a string."
        };
    }

    // Check if the string contains only digits
    if (!/^\d+$/.test(value)) {
        return {
            rule: "isNumericString",
            code: "NOT_NUMERIC_STRING",
            message: "String must contain only numeric characters.",
            suggestion: "Remove any non-numeric characters."
        };
    }

    return null;
};