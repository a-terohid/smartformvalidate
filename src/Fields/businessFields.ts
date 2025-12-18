import { annualRevenueFieldSchema } from "./business/annualRevenue";
import { branchCountFieldSchema } from "./business/branchCount";
import { businessDescriptionFieldSchema } from "./business/businessDescription";
import { businessHoursFieldSchema } from "./business/businessHours";
import { ceoNameFieldSchema } from "./business/ceoName";
import { companyAddressFieldSchema } from "./business/companyAddress";
import { companyEmailFieldSchema } from "./business/companyEmail";
import { companyNameFieldSchema } from "./business/companyName";
import { companyPhoneFieldSchema } from "./business/companyPhone";
import { companyTypeFieldSchema } from "./business/companyType";
import { companyWebsiteFieldSchema } from "./business/companyWebsite";
import { contractEndFieldSchema } from "./business/contractEnd";
import { contractStartFieldSchema } from "./business/contractStart";
import { economicCodeFieldSchema } from "./business/economicCode";
import { foundedYearFieldSchema } from "./business/foundedYear";
import { industryFieldSchema } from "./business/industry";
import { licensesFieldSchema } from "./business/licenses";
import { registrationNumberFieldSchema } from "./business/registrationNumber";
import { shareholdersFieldSchema } from "./business/shareholders";
import { workforceCountFieldSchema } from "./business/workforceCount";

export const businessFields = {
    companyName: companyNameFieldSchema ,
    companyType: companyTypeFieldSchema ,
    registrationNumber: registrationNumberFieldSchema ,
    economicCode: economicCodeFieldSchema ,
    workforceCount:workforceCountFieldSchema ,
    annualRevenue: annualRevenueFieldSchema ,
    industry: industryFieldSchema , 
    companyWebsite: companyWebsiteFieldSchema ,
    companyEmail: companyEmailFieldSchema ,
    companyPhone: companyPhoneFieldSchema,
    companyAddress: companyAddressFieldSchema ,
    branchCount: branchCountFieldSchema ,
    foundedYear: foundedYearFieldSchema,
    ceoName:ceoNameFieldSchema ,
    shareholders: shareholdersFieldSchema ,
    licenses: licensesFieldSchema,
    businessHours: businessHoursFieldSchema,
    contractStart: contractStartFieldSchema,
    contractEnd: contractEndFieldSchema,
    businessDescription: businessDescriptionFieldSchema,
}