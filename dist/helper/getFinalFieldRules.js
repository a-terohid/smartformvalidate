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
export default function getFinalFieldRules(fieldConfig, formConfig, allRegisteredFields) {
    var _a, _b;
    // Initialize the resolved rules object
    let resolvedRules = {};
    // --------------------------------------------------
    // 1. Resolve rules from the referenced schema if `extends` is used
    // --------------------------------------------------
    if (fieldConfig.extends) {
        const schema = allRegisteredFields[fieldConfig.extends];
        if (schema) {
            // Determine the active validation level
            const activeLevel = (_b = (_a = fieldConfig.level) !== null && _a !== void 0 ? _a : formConfig.defaultLevel) !== null && _b !== void 0 ? _b : schema.defaultLevel; // Schema default level
            // Merge base rules and level-specific rules from the schema
            resolvedRules = {
                ...(schema.rules.base || {}),
                ...(schema.rules[activeLevel] || {}), // Level-specific rules
            };
        }
    }
    // --------------------------------------------------
    // 2. Apply explicit `required` override at field level
    // --------------------------------------------------
    if (fieldConfig.required !== undefined) {
        resolvedRules.required = fieldConfig.required;
    }
    // --------------------------------------------------
    // 3. Apply custom override rules (highest priority)
    // --------------------------------------------------
    if (fieldConfig.overrideRules) {
        resolvedRules = {
            ...resolvedRules,
            ...fieldConfig.overrideRules,
        };
    }
    // Return the final merged rules
    return resolvedRules;
}
