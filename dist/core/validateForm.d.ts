import { ValidationResult, UserFormConfig } from '../type';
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
export declare function smartValidate(formData: Record<string, any>, config?: UserFormConfig): ValidationResult;
