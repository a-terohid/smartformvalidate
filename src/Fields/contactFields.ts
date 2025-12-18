import { contactNoteFieldSchema } from "./contact/contactNote";
import { contactTimeFieldSchema } from "./contact/contactTime";
import { emailFieldSchema } from "./contact/email";
import { emergencyPhoneFieldSchema } from "./contact/emergencyPhone";
import { faxFieldSchema } from "./contact/fax";
import { instagramIdFieldSchema } from "./contact/instagramId";
import { linkedinIdIdFieldSchema } from "./contact/linkedinId";
import { mobileFieldSchema } from "./contact/mobile";
import { personalPhoneFieldSchema } from "./contact/personalPhone";
import { phoneFieldSchema } from "./contact/phone";
import { preferredContactMethodFieldSchema } from "./contact/preferredContactMethod";
import { secondaryEmailFieldSchema } from "./contact/secondaryEmail";
import { telegramIdFieldSchema } from "./contact/telegramId";
import { twitterIdFieldSchema } from "./contact/twitterId";
import { websiteFieldSchema } from "./contact/website";
import { whatsappFieldSchema } from "./contact/whatsapp";
import { workEmailFieldSchema } from "./contact/workEmail";
import { workPhoneFieldSchema } from "./contact/workPhone";

export const contactFields = {
    email: emailFieldSchema,
    secondaryEmail : secondaryEmailFieldSchema,
    phone : phoneFieldSchema,
    mobile : mobileFieldSchema,
    fax : faxFieldSchema,
    emergencyPhone : emergencyPhoneFieldSchema,
    telegramId: telegramIdFieldSchema,
    instagramId : instagramIdFieldSchema,
    twitterId : twitterIdFieldSchema,
    linkedinId :linkedinIdIdFieldSchema,
    whatsapp : whatsappFieldSchema,
    website :websiteFieldSchema ,
    preferredContactMethod : preferredContactMethodFieldSchema,
    contactTime : contactTimeFieldSchema,
    contactNote : contactNoteFieldSchema,
    workEmail: workEmailFieldSchema,
    workPhone : workPhoneFieldSchema, 
    personalPhone : personalPhoneFieldSchema,
}