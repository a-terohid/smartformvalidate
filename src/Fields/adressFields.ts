import { countryFieldSchema } from "./address/country";
import { stateFieldSchema } from "./address/state";
import { cityFieldSchema } from "./address/city";
import { districtFieldSchema } from "./address/district";
import { addressLine1FieldSchema } from "./address/addressLine1";
import { addressLine2FieldSchema } from "./address/addressLine2";
import { postalCodeFieldSchema } from "./address/postalCode";
import { latitudeFieldSchema } from "./address/latitude";
import { longitudeFieldSchema } from "./address/longitude";
import { buildingNumberFieldSchema } from "./address/buildingNumber";
import { unitNumberFieldSchema } from "./address/unitNumber";
import { floorFieldSchema } from "./address/floor";
import { nearbyLandmarkFieldSchema } from "./address/nearbyLandmark";
import { residenceTypeFieldSchema } from "./address/residenceType";
import { homeOwnershipFieldSchema } from "./address/homeOwnership";
import { billingAddressFieldSchema } from "./address/billingAddress";

export const adressFields = {
    country : countryFieldSchema,
    state : stateFieldSchema,
    city : cityFieldSchema,
    district : districtFieldSchema,
    addressLine1 : addressLine1FieldSchema,
    addressLine2 : addressLine2FieldSchema,
    postalCode : postalCodeFieldSchema ,
    latitude : latitudeFieldSchema ,
    longitude : longitudeFieldSchema,
    buildingNumber : buildingNumberFieldSchema,
    unitNumber : unitNumberFieldSchema,
    floor : floorFieldSchema,
    nearbyLandmark : nearbyLandmarkFieldSchema,
    residenceType : residenceTypeFieldSchema,
    homeOwnership : homeOwnershipFieldSchema,
    billingAddress : billingAddressFieldSchema,
}