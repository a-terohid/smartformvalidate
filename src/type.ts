// --- 1. CORE TYPES: Severity and Result Structures ---

/**
 * Defines the severity levels for validation rules.
 * - 'soft': least strict, only basic validation
 * - 'normal': standard validation level
 * - 'strict': strictest validation rules
 */
export type FieldRuleLevel = 'soft' | 'normal' | 'strict';

/**
 * Represents a single validation error.
 */
export type FieldError = {
  /** The name of the rule that failed (e.g., 'minLength', 'regex') */
  rule: string;

  /** A machine-readable error code for programmatic handling (e.g., 'TOO_SHORT') */
  code: string;

  /** Human-readable error message for display */
  message: string;

  /** Optional suggestion for the user to fix the error */
  suggestion?: string;
};

/**
 * Signature for any individual validator function.
 * - Returns a FieldError if validation fails, or null if valid.
 * - Can include meta info, like skipIfEmpty, to control behavior on empty fields.
 */
export type ValidatorFn<Value = any, Config = any> = {
  (
    value: Value,
    config: Config,
    context: ValidatorContext
  ): FieldError | null;

  meta?: {
    /** If true, validator is skipped when value is empty */
    skipIfEmpty?: boolean;
  };
};


// --- 2. VALIDATION RESULTS ---

/**
 * Validation result for a single field.
 */
export type ValidationResultField = {
  /** True if the field passed all validation rules */
  valid: boolean;

  /** Array of FieldError objects, empty if valid */
  errors: FieldError[];
};

/**
 * Validation result for an entire form.
 */
export type ValidationResult = {
  /** True if all fields in the form are valid */
  valid: boolean;

  /** Map of field names to their individual validation results */
  errors: Record<string, ValidationResultField>;
};


// --- 3. FIELD SCHEMA & RULES (Built-in and reusable field types) ---

/**
 * Validation rules associated with a specific severity level.
 * Each key is a rule name; value is the configuration for that rule.
 */
export type LevelRules = {
  [ruleName: string]: any;

  required?: boolean;
  minLength?: number;
  maxLength?: number;
  regex?: any;
  isString?: any;
  mustInclude?: any;
  mustExclude?: any;
  isNumber?: any;
  minNumber?: any;
  maxNumber?: any;
  isInteger?: any;
  minItems?: any;
  maxItems?: any;
  uniqueItems?: any;
  isDate?: any;
  minDate?: any;
  maxDate?: any;
  isSameAs?: any;
  isBloodType?: any;
  isNationalId?: any;
  isValidBirthDate?: any;
  isPhoneNumber?: any;
  isEnum?: any;
  isUrl?: any;
  isSocial?: any;
  isCoordinate?: any;
  isStrongPassword?: any;
  isFileType?: any;
  isTimezone?: any;
  isUuid?: any;
  isCreditCard?: any;
  isIban?: any;
  isNumericString?: any;
  cardExpire?: any;
  requiredIf?: any;
  isCryptoAddress?: any;
  isNationalCompanyId?: any;
  isBoolean?: any;
  isObject?: any;
  maxProperties?: any;
  mustHaveKeys?: any;
};

/**
 * Defines a reusable field type (e.g., 'email').
 */
export type FieldSchema = {
  /** Unique identifier for the field type */
  fieldType: string;

  /** Default validation level for this field type */
  defaultLevel: FieldRuleLevel;

  /** Rules defined per severity level plus optional base rules */
  rules: {
    soft: LevelRules;
    normal: LevelRules;
    strict: LevelRules;
    base?: LevelRules; // Applied regardless of severity
  };
};

/**
 * Registry of all built-in and user-registered field types.
 */
export type RegisteredFields = Record<string, FieldSchema>;


// --- 4. USER CONFIGURATION (How users define their forms) ---

/**
 * User-provided configuration for a single field.
 */
export type FieldConfig = {
  /** Inherit rules from a registered field type */
  extends?: string;

  /** Validation severity level for this field (overrides form default) */
  level?: FieldRuleLevel;

  /** Optional override for required rule */
  required?: boolean;

  /** Custom rules to merge with or override inherited rules */
  overrideRules?: LevelRules;

  /** Additional custom validator functions */
  customValidators?: ValidatorFn[];
};

/**
 * Context passed to every validator.
 */
export type ValidatorContext = {
  fieldName: string;
  formData: Record<string, any>;
};

/**
 * Configuration for the entire form provided by the user.
 */
export type UserFormConfig = {
  defaultLevel?: FieldRuleLevel;
  fields?: Record<string, FieldConfig>;
  registerFields?: Record<string, FieldSchema>;
  errorFormatter?: ErrorFormatter;
  validators?: Record<string, ValidatorFn>;
};

/**
 * Function to customize how validation errors are formatted.
 */
export type ErrorFormatter = (
  error: FieldError,
  context: ValidatorContext & {
    ruleConfig?: any;
  }
) => FieldError;