import { FieldConfig, FieldError, LevelRules, ValidatorFn, ErrorFormatter } from "../type";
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
export default function runFieldValidators(fieldConfig: FieldConfig, fieldName: string, fieldValue: any, finalRules: LevelRules, validators: Record<string, ValidatorFn>, formData: Record<string, any>, errorFormatter?: ErrorFormatter): FieldError[];
