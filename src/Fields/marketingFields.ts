import { adGroupFieldSchema } from "./marketing/adGroup";
import { campaignIdFieldSchema } from "./marketing/campaignId";
import { customerNoteFieldSchema } from "./marketing/customerNote";
import { emailClickRateFieldSchema } from "./marketing/emailClickRate";
import { emailOpenRateFieldSchema } from "./marketing/emailOpenRate";
import { feedbackFieldSchema } from "./marketing/feedback";
import { funnelStageFieldSchema } from "./marketing/funnelStage";
import { leadSourceFieldSchema } from "./marketing/leadSource";
import { preferredProductsFieldSchema } from "./marketing/preferredProducts";
import { ratingFieldSchema } from "./marketing/rating";
import { referralCodeFieldSchema } from "./marketing/referralCode";
import { referralFromFieldSchema } from "./marketing/referralFrom";
import { reviewTextFieldSchema } from "./marketing/reviewText";
import { satisfactionScoreFieldSchema } from "./marketing/satisfactionScore";
import { smsConsentFieldSchema } from "./marketing/smsConsent";
import { supportAgentFieldSchema } from "./marketing/supportAgent";
import { ticketCategoryFieldSchema } from "./marketing/ticketCategory";
import { ticketIdFieldSchema } from "./marketing/ticketId";
import { ticketPriorityFieldSchema } from "./marketing/ticketPriority";
import { unsubscribeFieldSchema } from "./marketing/unsubscribe";

export const marketingFields = {
    leadSource: leadSourceFieldSchema ,
    campaignId: campaignIdFieldSchema ,
    funnelStage: funnelStageFieldSchema ,
    satisfactionScore: satisfactionScoreFieldSchema ,
    preferredProducts: preferredProductsFieldSchema ,
    unsubscribe: unsubscribeFieldSchema ,
    emailOpenRate: emailOpenRateFieldSchema ,
    emailClickRate: emailClickRateFieldSchema ,
    smsConsent: smsConsentFieldSchema ,
    adGroup: adGroupFieldSchema ,
    referralCode: referralCodeFieldSchema ,
    referralFrom: referralFromFieldSchema ,
    customerNote: customerNoteFieldSchema ,
    ticketId: ticketIdFieldSchema ,
    ticketPriority: ticketPriorityFieldSchema ,
    ticketCategory: ticketCategoryFieldSchema ,
    supportAgent: supportAgentFieldSchema ,
    feedback: feedbackFieldSchema ,
    rating: ratingFieldSchema ,
    reviewText: reviewTextFieldSchema ,
}