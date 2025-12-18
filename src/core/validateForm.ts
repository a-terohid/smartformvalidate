import {
    ValidationResult,
    RegisteredFields,
    UserFormConfig,
    ValidatorFn
} from '../type';

import getFinalFieldRules from '../helper/getFinalFieldRules';
import runFieldValidators from '../helper/runFieldValidators';
import { defaultRegisteredFields } from './defaultRegisteredFields';
import { availableValidators } from '../ValidatorFns';

/**
     * The core form validation engine.
     * 
     * This function validates the provided `formData` based on the configuration
     * specified in `config` and any registered field schemas.
     * 
     * Unknown fields (i.e., fields not present in the registered fields) are ignored,
     * but validation rules apply strictly to known fields.
     *
     * @param formData - An object representing the form's data, where keys are field names.
     * @param config - Optional configuration object defining rules, validators, and error formatting.
     * @returns ValidationResult - Contains the overall validity and per-field error details.
*/

export function smartValidate(formData: Record<string, any>, config?: UserFormConfig): ValidationResult {

    // Construct the final configuration object using defaults and user overrides
    const finalConfig: UserFormConfig = {
        defaultLevel: config?.defaultLevel || "normal", // Default validation level if none provided
        fields: config?.fields ? { ...config.fields } : {}, // Clone user-defined field configs
        validators: config?.validators, // Optional custom validators
        errorFormatter: config?.errorFormatter // Optional error formatting function
    };

    // Merge default validators with any user-provided validators
    const finalValidators: Record<string, ValidatorFn> = {
        ...availableValidators, // built-in validators
        ...(config?.validators || {}) // user-defined validators override defaults
    };

    // Merge default registered fields with any user-registered fields
    const allRegisteredFields: RegisteredFields = {
        ...defaultRegisteredFields, // default system fields
        ...(config?.registerFields || {}) // optional user-registered fields
    };

    // Initialize the result object
    const result: ValidationResult = {
        valid: true, // Overall form validity (assume true initially)
        errors: {}   // Stores per-field validation results
    };

    // Iterate over each configured field to validate it
    for (const fieldName in finalConfig.fields) {
        if (!(fieldName in formData)) continue; // Skip if the field is not present in formData

        const fieldConfig = finalConfig.fields[fieldName]; // Field-specific configuration
        const fieldValue = formData[fieldName];           // Current field value

        // Determine the final set of rules for this field
        const rules = getFinalFieldRules(
            fieldConfig,
            finalConfig,
            allRegisteredFields
        );

        // Execute validators on the field
        const fieldErrors = runFieldValidators(
            fieldConfig,
            fieldName,
            fieldValue,
            rules,
            finalValidators,
            formData,
            finalConfig.errorFormatter
        );

        // Update result object based on validation outcome
        if (fieldErrors.length) {
            result.valid = false; // If any errors found, mark overall form as invalid
            result.errors[fieldName] = { valid: false, errors: fieldErrors };
        } else {
            result.errors[fieldName] = { valid: true, errors: [] };
        }
    }

    return result; // Return the final validation result
}