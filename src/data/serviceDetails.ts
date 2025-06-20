// i18n service detail interface
export interface ServiceDetail {
  id: string;
  processKeys: string[];
  benefitsKeys: string[];
  technologiesKeys: string[];
  pricing: {
    nameKey: string;
    priceKey: string;
    featureKeys: string[];
  }[];
  faqs: {
    questionKey: string;
    answerKey: string;
  }[];
  caseStudies: {
    titleKey: string;
    descriptionKey: string;
    resultKeys: string[];
  }[];
}

// Generic service detail interface for more consistent i18n
export interface GenericServiceDetail {
  id: string;
  serviceKey: string; // The base key for the service (e.g., "webDevelopment", "mobileDevelopment")
  processSteps: string[]; // Just the step identifiers, will be combined with serviceKey
  benefits: string[]; // Just the benefit identifiers, will be combined with serviceKey
  technologies: string[]; // Just the technology identifiers, will be combined with serviceKey
  pricingTiers: {
    tier: string; // e.g., "basic", "professional", "enterprise"
    features: string[]; // Just the feature identifiers, will be combined with serviceKey and tier
  }[];
  faqIds: string[]; // Just the FAQ identifiers, will be combined with serviceKey
  caseStudyIds: string[]; // Just the case study identifiers, will be combined with serviceKey
}

export type ServiceDetailsMap = {
  [key: string]: ServiceDetail;
};

import genericServiceDetails from './genericServiceDetails';
import { generateAllServiceDetailKeys } from '../utils/serviceTranslationUtils';

// Generate service details with full translation keys from the generic details
const serviceDetails: ServiceDetailsMap = generateAllServiceDetailKeys(genericServiceDetails);

export default serviceDetails; 