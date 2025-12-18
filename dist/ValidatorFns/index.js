// ------------------- Basic Validators -------------------
import { requiredValidator } from "./requiredValidator";
import { requiredIfValidator } from "./requiredIfValidator";
import { minLengthValidator } from "./minLengthValidator";
import { maxLengthValidator } from "./maxLengthValidator";
import { regexValidator } from "./regexValidator";
import { mustIncludeValidator } from "./mustIncludeValidator";
import { mustExcludeValidator } from "./mustExcludeValidator";
import { isSameAsValidator } from "./isSameAsValidator";
// ------------------- Number Validators -------------------
import { isNumberValidator } from "./isNumberValidator";
import { isIntegerValidator } from "./isIntegerValidator";
import { minNumberValidator } from "./minNumberValidator";
import { maxNumberValidator } from "./maxNumberValidator";
// ------------------- Array Validators -------------------
import { minItemsValidator } from "./minItemsValidator";
import { maxItemsValidator } from "./maxItemsValidator";
import { uniqueItemsValidator } from "./uniqueItemsValidator";
// ------------------- Date Validators -------------------
import { isDateValidator } from "./isDateValidator";
import { minDateValidator } from "./minDateValidator";
import { maxDateValidator } from "./maxDateValidator";
import { isValidBirthDateValidator } from "./isValidBirthDateValidator";
// ------------------- String Validators -------------------
import { isStringValidator } from "./isStringValidator";
import { isNumericStringValidator } from "./isNumericStringValidator";
import { isStrongPasswordValidator } from "./isStrongPasswordValidator";
// ------------------- Enum / Boolean Validators -------------------
import { isEnumValidator } from "./isEnumValidator";
import { isBooleanValidator } from "./isBooleanValidator";
// ------------------- Identification Validators -------------------
import { isBloodTypeValidator } from "./isBloodTypeValidator";
import { isNationalIdValidator } from "./isNationalIdValidator";
import { isSocialIdValidator } from "./isSocialIdValidator";
import { isPhoneNumberValidator } from "./isPhoneNumberValidator";
import { isUuidValidator } from "./isUuidValidator";
import { isNationalCompanyIdValidator } from "./isNationalCompanyIdValidator";
// ------------------- URL / File / Object Validators -------------------
import { isUrlValidator } from "./isUrlValidator";
import { isFileTypeValidator } from "./isFileTypeValidator";
import { isObjectValidator } from "./isObjectValidator";
import { maxPropertiesValidator } from "./maxPropertiesValidator";
import { mustHaveKeysValidator } from "./mustHaveKeysValidator";
// ------------------- Financial / Payment Validators -------------------
import { isCreditCardValidator } from "./isCreditCardValidator";
import { isIbanValidator } from "./isIbanValidator";
import { cardExpireValidator } from "./cardExpireValidator";
import { isCryptoAddressValidator } from "./isCryptoAddressValidator";
// ------------------- Misc Validators -------------------
import { isCoordinateValidator } from "./isCoordinateValidator";
import { isTimezoneValidator } from "./isTimezoneValidator";
/**
 * Repository for all available validators.
 * Key: rule name used in FieldSchema
 * Value: actual validator function
 */
export const availableValidators = {
    // Basic Validators
    required: requiredValidator,
    requiredIf: requiredIfValidator,
    minLength: minLengthValidator,
    maxLength: maxLengthValidator,
    regex: regexValidator,
    mustInclude: mustIncludeValidator,
    mustExclude: mustExcludeValidator,
    isSameAs: isSameAsValidator,
    // Number Validators
    isNumber: isNumberValidator,
    isInteger: isIntegerValidator,
    minNumber: minNumberValidator,
    maxNumber: maxNumberValidator,
    // Array Validators
    minItems: minItemsValidator,
    maxItems: maxItemsValidator,
    uniqueItems: uniqueItemsValidator,
    // Date Validators
    isDate: isDateValidator,
    minDate: minDateValidator,
    maxDate: maxDateValidator,
    isValidBirthDate: isValidBirthDateValidator,
    // String Validators
    isString: isStringValidator,
    isNumericString: isNumericStringValidator,
    isStrongPassword: isStrongPasswordValidator,
    // Enum / Boolean Validators
    isEnum: isEnumValidator,
    isBoolean: isBooleanValidator,
    // Identification Validators
    isBloodType: isBloodTypeValidator,
    isNationalId: isNationalIdValidator,
    isSocial: isSocialIdValidator,
    isPhoneNumber: isPhoneNumberValidator,
    isUuid: isUuidValidator,
    isNationalCompanyId: isNationalCompanyIdValidator,
    // URL / File / Object Validators
    isUrl: isUrlValidator,
    isFileType: isFileTypeValidator,
    isObject: isObjectValidator,
    maxProperties: maxPropertiesValidator,
    mustHaveKeys: mustHaveKeysValidator,
    // Financial / Payment Validators
    isCreditCard: isCreditCardValidator,
    isIban: isIbanValidator,
    cardExpire: cardExpireValidator,
    isCryptoAddress: isCryptoAddressValidator,
    // Misc Validators
    isCoordinate: isCoordinateValidator,
    isTimezone: isTimezoneValidator
};
