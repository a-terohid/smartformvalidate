import { categoryGeneralFieldSchema } from "./other/categoryGeneral";
import { commentsFieldSchema } from "./other/comments";
import { countFieldSchema } from "./other/count";
import { customFieldsFieldSchema } from "./other/customFields";
import { descriptionFieldSchema } from "./other/description";
import { endDateFieldSchema } from "./other/endDate";
import { flagFieldSchema } from "./other/flag";
import { metadataFieldSchema } from "./other/metadata";
import { notesFieldSchema } from "./other/notes";
import { optionsFieldSchema } from "./other/options";
import { priorityFieldSchema } from "./other/priority";
import { selectedOptionFieldSchema } from "./other/selectedOption";
import { startDateFieldSchema } from "./other/startDate";
import { statusFieldSchema } from "./other/status";
import { tagsFieldSchema } from "./other/tags";
import { versionFieldSchema } from "./other/version";

export const otherFields = { 
    notes: notesFieldSchema ,
    description: descriptionFieldSchema ,
    tags: tagsFieldSchema ,
    status: statusFieldSchema ,
    priority: priorityFieldSchema ,
    categoryGeneral: categoryGeneralFieldSchema ,
    startDate: startDateFieldSchema ,
    endDate: endDateFieldSchema ,
    options: optionsFieldSchema ,
    selectedOption: selectedOptionFieldSchema ,
    count: countFieldSchema ,
    flag: flagFieldSchema ,
    metadata: metadataFieldSchema ,
    version: versionFieldSchema ,
    comments: commentsFieldSchema,
    customFields: customFieldsFieldSchema ,
}