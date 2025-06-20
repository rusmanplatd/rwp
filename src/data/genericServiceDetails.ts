import type { GenericServiceDetail } from './serviceDetails';

const genericServiceDetails: { [key: string]: GenericServiceDetail } = {
  laravel: {
    id: "laravel",
    serviceKey: "laravel",
    processSteps: [
      "requirements",
      "design",
      "development",
      "testing",
      "deployment",
      "maintenance"
    ],
    benefits: [
      "rapidDevelopment",
      "security",
      "scalability",
      "performance",
      "maintenance"
    ],
    technologies: [
      "php",
      "mysql",
      "redis",
      "vue",
      "livewire",
      "tailwind"
    ],
    pricingTiers: [
      {
        tier: "basic",
        features: [
          "coreFeatures",
          "basicDatabase",
          "authentication",
          "basicApi",
          "deployment"
        ]
      },
      {
        tier: "professional",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "fullApi",
          "deployment",
          "testing",
          "caching"
        ]
      },
      {
        tier: "enterprise",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "fullApi",
          "deployment",
          "testing",
          "caching",
          "monitoring",
          "scaling",
          "support"
        ]
      }
    ],
    faqIds: [
      "whatIs",
      "whyUse",
      "howLong",
      "maintenance",
      "cost"
    ],
    caseStudyIds: [
      "ecommerce",
      "crm"
    ]
  }
};

export default genericServiceDetails; 