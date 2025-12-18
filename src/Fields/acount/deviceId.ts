import { FieldSchema } from "../../type";

/**
 * Built-in schema definition for deviceId field.
 * Represents a unique identifier for the user's device.
 */
export const deviceIdFieldSchema: FieldSchema = {
	fieldType: "deviceId",
	defaultLevel: "strict",
	rules: {
		// ------------------- Soft Level Rules -------------------
		soft: {
			/** Optional field; any string accepted */
			isString: true
		},

		// ------------------- Normal Level Rules -------------------
		normal: {
			required: true,
			/** Must be a valid UUID */
			isUuid: true
		},

		// ------------------- Strict Level Rules -------------------
		strict: {
			required: true,
			/** Must be a valid UUID */
			isUuid: true
		}
	}
};