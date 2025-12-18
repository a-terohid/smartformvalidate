import { ageFieldSchema } from "./personal/age";
import { firstNameFieldSchema } from "./personal/firstName";
import { lastNameFieldSchema } from "./personal/lastName";
import { fullNameFieldSchema } from "./personal/fullName";
import { motherNameFieldSchema } from "./personal/motherName";
import { fatherNameFieldSchema } from "./personal/fatherName";
import { heightFieldSchema } from "./personal/height";
import { weightFieldSchema } from "./personal/weight";
import { bloodTypeFieldSchema } from "./personal/bloodType";
import { nationalityFieldSchema } from "./personal/nationality";
import { nationalIdFieldSchema } from "./personal/nationalId";
import { birthDateFieldSchema } from "./personal/birthDate";
import { birthPlaceFieldSchema } from "./personal/birthPlace";
import { genderFieldSchema } from "./personal/gender";
import { maritalStatusFieldSchema } from "./personal/maritalStatus";
import { militaryStatusFieldSchema } from "./personal/militaryStatus";
import { passportNumberFieldSchema } from "./personal/passportNumber";
import { passportExpireFieldSchema } from "./personal/passportExpire";
import { identityCardNumberFieldSchema } from "./personal/identityCardNumber";
import { identitySerialFieldSchema } from "./personal/identitySerial";
import { religionFieldSchema } from "./personal/religion";
import { ethnicityFieldSchema } from "./personal/ethnicity";
import { disabilityFieldSchema } from "./personal/disability";
import { occupationFieldSchema } from "./personal/occupation";
import { jobTitleFieldSchema } from "./personal/jobTitle";
import { educationLevelFieldSchema } from "./personal/educationLevel";
import { fieldOfStudyFieldSchema } from "./personal/fieldOfStudy";
import { universityFieldSchema } from "./personal/university";
import { graduationYearFieldSchema } from "./personal/graduationYear";
import { employmentStatusFieldSchema } from "./personal/employmentStatus";
import { insuranceNumberFieldSchema } from "./personal/insuranceNumber";
import { insuranceProviderFieldSchema } from "./personal/insuranceProvider";

export const perosnalFields = {
    age: ageFieldSchema,
    firstName : firstNameFieldSchema,
    lastName : lastNameFieldSchema,
    fullName : fullNameFieldSchema,
    fatherName : fatherNameFieldSchema,	
    motherName : motherNameFieldSchema,
    height : heightFieldSchema,
    weight: weightFieldSchema,
    bloodType : bloodTypeFieldSchema,
    nationality : nationalityFieldSchema,
    nationalId : nationalIdFieldSchema,
    birthDate : birthDateFieldSchema,
    birthPlace : birthPlaceFieldSchema,
    gender : genderFieldSchema,
    maritalStatus : maritalStatusFieldSchema,
    militaryStatus : militaryStatusFieldSchema,
    passportNumber : passportNumberFieldSchema,
    passportExpire : passportExpireFieldSchema,
    identityCardNumber : identityCardNumberFieldSchema,
    identitySerial : identitySerialFieldSchema,
    religion : religionFieldSchema,
    ethnicity : ethnicityFieldSchema,
    disability : disabilityFieldSchema,
    occupation : occupationFieldSchema,
    jobTitle : jobTitleFieldSchema,
    educationLevel : educationLevelFieldSchema,
    fieldOfStudy : fieldOfStudyFieldSchema,
    university : universityFieldSchema,
    graduationYear : graduationYearFieldSchema,
    employmentStatus : employmentStatusFieldSchema,
    insuranceNumber : insuranceNumberFieldSchema,
    insuranceProvider : insuranceProviderFieldSchema,
}