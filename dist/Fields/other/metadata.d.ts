import { FieldSchema } from "../../type";
/**
 * metadataFieldSchema
 *
 * Field representing metadata of an entity.
 * Soft: Optional, must be an object.
 * Normal: Optional, must be an object with up to 20 properties.
 * Strict: Required, must be an object containing 'author' and 'createdAt' keys.
 */
export declare const metadataFieldSchema: FieldSchema;
