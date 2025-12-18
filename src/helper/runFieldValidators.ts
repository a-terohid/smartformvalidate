import { 
  FieldConfig,
  FieldError,
  LevelRules,
  ValidatorFn,
  ErrorFormatter
} from "../type";

/**
     * Executes all validation rules for a single field, including:
     * 1. Standard validators defined in `finalRules`
     * 2. Custom field-level validators (if any)
     * 
     * Each rule's validation result is collected, formatted (if `errorFormatter` is provided),
     * and returned as an array of FieldError objects.
     *
     * @param fieldConfig - Configuration object for this field
     * @param fieldName - Name of the field being validated
     * @param fieldValue - Current value of the field
     * @param finalRules - Resolved validation rules for this field
     * @param validators - Map of all available validator functions
     * @param formData - The full form data object
     * @param errorFormatter - Optional function to customize error messages
     * @returns FieldError[] - Array of validation errors for this field
*/

export default function runFieldValidators(
    fieldConfig: FieldConfig,
    fieldName: string,
    fieldValue: any,
    finalRules: LevelRules,
    validators: Record<string, ValidatorFn>,
    formData: Record<string, any>,
    errorFormatter?: ErrorFormatter
): FieldError[] {

    // Array to store validation errors
    const errors: FieldError[] = [];

    // Context object passed to each validator
    const context = { fieldName, formData };

    // --------------------------------------------------
    // 1. Run standard validators based on resolved rules
    // --------------------------------------------------
    for (const ruleName in finalRules) {
        const validator = validators[ruleName];
        if (!validator) continue; // Skip unknown rules

        const ruleConfig = finalRules[ruleName];

        // Check if the field is empty (null, undefined, or blank string)
        const isEmpty =
            fieldValue === null ||
            fieldValue === undefined ||
            (typeof fieldValue === "string" && fieldValue.trim() === "");

        // Skip validation if the validator is configured to skip empty values
        if (isEmpty && validator.meta?.skipIfEmpty) continue;

        // Execute the validator
        const error = validator(fieldValue, ruleConfig, context);
        // Apply optional error formatter
        if (error)  errors.push( errorFormatter ? errorFormatter(error, { ...context, ruleConfig }) : error);
        
    }

    // --------------------------------------------------
    // 2. Run custom field-level validators
    // --------------------------------------------------
    if (fieldConfig.customValidators) {
        for (const fn of fieldConfig.customValidators) {
            const error = fn(fieldValue, undefined as any, context);
            if (error) errors.push(errorFormatter ? errorFormatter(error, { ...context }) : error);
        }
    }

    // Return all collected errors for this field
    return errors;
}