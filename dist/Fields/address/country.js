const COUNTRY_OPTIONS = [
    'US',
    'CN',
    'IN',
    'JP',
    'DE',
    'GB',
    'FR',
    'IT',
    'BR',
    'CA',
    'RU',
    'KR',
    'AU',
    'ES',
    'MX',
    'ID',
    'TR',
    'NL',
    'SA',
    'CH',
    'SE',
    'BE',
    'AR',
    'PL',
    'NO',
    'TH',
    'EG',
    'IR',
    'PH',
    'MY',
    'SG',
    'CO',
    'UA',
    'PK',
    'CL',
    'NZ',
    'VN',
    'FI',
    'DK',
    'IE',
    'PT',
    'GR',
    'HU',
    'CZ',
    'RO',
    'IL',
    'AE',
    'NG',
    'Other'
];
/**
    * Built-in schema definition for country field.
    * Validates a user's selected country code.
*/
export const countryFieldSchema = {
    /** Unique identifier for country field */
    fieldType: "country",
    /**
        * Default validation level.
        * Normal level enforces required presence with allowed country codes.
    */
    defaultLevel: "normal",
    /**
        * Validation rules grouped by strictness level.
    */
    rules: {
        // ------------------- Soft Level Rules -------------------
        soft: {
            /** Optional validation: string of minimal length 2 */
            isString: true,
            minLength: 2
        },
        // ------------------- Normal Level Rules -------------------
        normal: {
            /** Field must be present */
            required: true,
            /** Normal validation: value must be one of the allowed country codes */
            isEnum: COUNTRY_OPTIONS
        },
        // ------------------- Strict Level Rules -------------------
        strict: {
            /** Field must be present */
            required: true,
            /** Strict validation: only 'IR' is allowed */
            isEnum: ['IR']
        }
    }
};
