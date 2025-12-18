import { FieldConfig, UserFormConfig, LevelRules, RegisteredFields } from "../type";
/**
     * Builds the final set of validation rules for a single field.
     *
     * The final rules are computed by merging:
     *   1. Base rules from the referenced schema (if `extends` is used)
     *   2. Rules for the active validation level (soft | normal | strict)
     *   3. Field-specific overrides such as `required` and `overrideRules`
     *
     * Priority (low → high):
     *   base rules < level rules < field.required < field.overrideRules
     *
     * @param fieldName - The name of the field being validated
     * @param fieldConfig - Configuration object for this field
     * @param formConfig - The overall user form configuration
     * @param allRegisteredFields - All registered field schemas available
     * @returns LevelRules - Final resolved validation rules for the field
*/
export default function getFinalFieldRules(fieldConfig: FieldConfig, formConfig: UserFormConfig, allRegisteredFields: RegisteredFields): LevelRules;
