import { FieldSchema } from "../../type";

const COUNTRY_OPTIONS = [
  'US', // United States
  'CN', // China
  'IN', // India
  'JP', // Japan
  'DE', // Germany
  'GB', // United Kingdom
  'FR', // France
  'IT', // Italy
  'BR', // Brazil
  'CA', // Canada
  'RU', // Russia
  'KR', // South Korea
  'AU', // Australia
  'ES', // Spain
  'MX', // Mexico
  'ID', // Indonesia
  'TR', // Turkey
  'NL', // Netherlands
  'SA', // Saudi Arabia
  'CH', // Switzerland
  'SE', // Sweden
  'BE', // Belgium
  'AR', // Argentina
  'PL', // Poland
  'NO', // Norway
  'TH', // Thailand
  'EG', // Egypt
  'IR', // Iran
  'PH', // Philippines
  'MY', // Malaysia
  'SG', // Singapore
  'CO', // Colombia
  'UA', // Ukraine
  'PK', // Pakistan
  'CL', // Chile
  'NZ', // New Zealand
  'VN', // Vietnam
  'FI', // Finland
  'DK', // Denmark
  'IE', // Ireland
  'PT', // Portugal
  'GR', // Greece
  'HU', // Hungary
  'CZ', // Czech Republic
  'RO', // Romania
  'IL', // Israel
  'AE', // United Arab Emirates
  'NG', // Nigeria
  'Other'
];
/**
	* Built-in schema definition for country field.
	* Validates a user's selected country code.
*/
export const countryFieldSchema: FieldSchema = {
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