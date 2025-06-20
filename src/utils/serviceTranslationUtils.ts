import type { GenericServiceDetail, ServiceDetailsMap } from '../data/serviceDetails';

/**
 * Generates full translation keys from generic service details
 * 
 * @param genericDetails Object containing generic service details
 * @returns Object with full translation keys
 */
export function generateAllServiceDetailKeys(
  genericDetails: { [key: string]: GenericServiceDetail }
): ServiceDetailsMap {
  const result: ServiceDetailsMap = {};

  // Process each service
  Object.entries(genericDetails).forEach(([key, service]) => {
    result[key] = {
      id: service.id,
      
      // Generate process step keys
      processKeys: service.processSteps.map(
        step => `${service.serviceKey}.process.${step}`
      ),
      
      // Generate benefit keys
      benefitsKeys: service.benefits.map(
        benefit => `${service.serviceKey}.benefits.${benefit}`
      ),
      
      // Generate technology keys
      technologiesKeys: service.technologies.map(
        tech => `${service.serviceKey}.technologies.${tech}`
      ),
      
      // Generate pricing tier keys
      pricing: service.pricingTiers.map(tier => ({
        nameKey: `${service.serviceKey}.pricing.${tier.tier}.name`,
        priceKey: `${service.serviceKey}.pricing.${tier.tier}.price`,
        featureKeys: tier.features.map(
          feature => `${service.serviceKey}.pricing.${tier.tier}.features.${feature}`
        )
      })),
      
      // Generate FAQ keys
      faqs: service.faqIds.map(faqId => ({
        questionKey: `${service.serviceKey}.faqs.${faqId}.question`,
        answerKey: `${service.serviceKey}.faqs.${faqId}.answer`
      })),
      
      // Generate case study keys
      caseStudies: service.caseStudyIds.map(caseStudyId => ({
        titleKey: `${service.serviceKey}.caseStudies.${caseStudyId}.title`,
        descriptionKey: `${service.serviceKey}.caseStudies.${caseStudyId}.description`,
        resultKeys: [`${service.serviceKey}.caseStudies.${caseStudyId}.results`]
      }))
    };
  });

  return result;
} 