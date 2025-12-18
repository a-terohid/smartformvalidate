import { contactFields } from "../Fields/contactFields";
import { perosnalFields } from "../Fields/perosnalFields";
import { adressFields } from "../Fields/adressFields";
import { acountFields } from "../Fields/acountFields";
import { financeFields } from "../Fields/financeFields";
import { businessFields } from "../Fields/businessFields";
import { marketingFields } from "../Fields/marketingFields";
import { productFields } from "../Fields/productFields";
import { documentsFields } from "../Fields/documentsFields";
import { otherFields } from "../Fields/otherFields";
/**
    * The main repository for all built-in field schemas.
    * Users can extend or override fields defined here.
*/
export const defaultRegisteredFields = {
    ...contactFields,
    ...perosnalFields,
    ...adressFields,
    ...acountFields,
    ...financeFields,
    ...businessFields,
    ...marketingFields,
    ...productFields,
    ...documentsFields,
    ...otherFields, //other
};
