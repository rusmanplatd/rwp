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

export type ServiceDetailsMap = {
  [key: string]: ServiceDetail;
};

const serviceDetails: ServiceDetailsMap = {
  "1": {
    id: "1",
    processKeys: [
      "services.webDevelopment.process.discovery",
      "services.webDevelopment.process.design",
      "services.webDevelopment.process.frontend",
      "services.webDevelopment.process.backend",
      "services.webDevelopment.process.testing",
      "services.webDevelopment.process.deployment",
      "services.webDevelopment.process.maintenance"
    ],
    benefitsKeys: [
      "services.webDevelopment.benefits.customSolutions",
      "services.webDevelopment.benefits.responsiveDesign",
      "services.webDevelopment.benefits.scalableArchitecture",
      "services.webDevelopment.benefits.seoFriendly",
      "services.webDevelopment.benefits.performanceOptimization",
      "services.webDevelopment.benefits.secureDevelopment"
    ],
    technologiesKeys: [
      "services.webDevelopment.technologies.react",
      "services.webDevelopment.technologies.angular",
      "services.webDevelopment.technologies.node",
      "services.webDevelopment.technologies.django",
      "services.webDevelopment.technologies.database",
      "services.webDevelopment.technologies.cloud",
      "services.webDevelopment.technologies.api"
    ],
    pricing: [
      {
        nameKey: "services.webDevelopment.pricing.basic.name",
        priceKey: "services.webDevelopment.pricing.basic.price",
        featureKeys: [
          "services.webDevelopment.pricing.basic.features.pages",
          "services.webDevelopment.pricing.basic.features.responsive",
          "services.webDevelopment.pricing.basic.features.seo",
          "services.webDevelopment.pricing.basic.features.cms",
          "services.webDevelopment.pricing.basic.features.contact",
          "services.webDevelopment.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.webDevelopment.pricing.advanced.name",
        priceKey: "services.webDevelopment.pricing.advanced.price",
        featureKeys: [
          "services.webDevelopment.pricing.advanced.features.functionality",
          "services.webDevelopment.pricing.advanced.features.authentication",
          "services.webDevelopment.pricing.advanced.features.database",
          "services.webDevelopment.pricing.advanced.features.api",
          "services.webDevelopment.pricing.advanced.features.dashboard",
          "services.webDevelopment.pricing.advanced.features.analytics",
          "services.webDevelopment.pricing.advanced.features.support"
        ]
      },
      {
        nameKey: "services.webDevelopment.pricing.enterprise.name",
        priceKey: "services.webDevelopment.pricing.enterprise.price",
        featureKeys: [
          "services.webDevelopment.pricing.enterprise.features.logic",
          "services.webDevelopment.pricing.enterprise.features.api",
          "services.webDevelopment.pricing.enterprise.features.architecture",
          "services.webDevelopment.pricing.enterprise.features.security",
          "services.webDevelopment.pricing.enterprise.features.infrastructure",
          "services.webDevelopment.pricing.enterprise.features.integrations",
          "services.webDevelopment.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.webDevelopment.faqs.timeline.question",
        answerKey: "services.webDevelopment.faqs.timeline.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.mobile.question",
        answerKey: "services.webDevelopment.faqs.mobile.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.maintenance.question",
        answerKey: "services.webDevelopment.faqs.maintenance.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.hosting.question",
        answerKey: "services.webDevelopment.faqs.hosting.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.redesign.question",
        answerKey: "services.webDevelopment.faqs.redesign.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.webDevelopment.caseStudies.ecommerce.title",
        descriptionKey: "services.webDevelopment.caseStudies.ecommerce.description",
        resultKeys: [
          "services.webDevelopment.caseStudies.ecommerce.results.conversion",
          "services.webDevelopment.caseStudies.ecommerce.results.speed",
          "services.webDevelopment.caseStudies.ecommerce.results.abandonment",
          "services.webDevelopment.caseStudies.ecommerce.results.mobile"
        ]
      },
      {
        titleKey: "services.webDevelopment.caseStudies.saas.title",
        descriptionKey: "services.webDevelopment.caseStudies.saas.description",
        resultKeys: [
          "services.webDevelopment.caseStudies.saas.results.users",
          "services.webDevelopment.caseStudies.saas.results.uptime",
          "services.webDevelopment.caseStudies.saas.results.tasks",
          "services.webDevelopment.caseStudies.saas.results.completion"
        ]
      }
    ]
  },
  
  "2": {
    id: "2",
    processKeys: [
      "services.mobileDevelopment.process.discovery",
      "services.mobileDevelopment.process.design",
      "services.mobileDevelopment.process.architecture",
      "services.mobileDevelopment.process.development",
      "services.mobileDevelopment.process.testing",
      "services.mobileDevelopment.process.deployment",
      "services.mobileDevelopment.process.support"
    ],
    benefitsKeys: [
      "services.mobileDevelopment.benefits.reach",
      "services.mobileDevelopment.benefits.engagement",
      "services.mobileDevelopment.benefits.crossPlatform",
      "services.mobileDevelopment.benefits.offline",
      "services.mobileDevelopment.benefits.notifications",
      "services.mobileDevelopment.benefits.hardware"
    ],
    technologiesKeys: [
      "services.mobileDevelopment.technologies.ios",
      "services.mobileDevelopment.technologies.android",
      "services.mobileDevelopment.technologies.reactNative",
      "services.mobileDevelopment.technologies.flutter",
      "services.mobileDevelopment.technologies.firebase",
      "services.mobileDevelopment.technologies.aws",
      "services.mobileDevelopment.technologies.native"
    ],
    pricing: [
      {
        nameKey: "services.mobileDevelopment.pricing.basic.name",
        priceKey: "services.mobileDevelopment.pricing.basic.price",
        featureKeys: [
          "services.mobileDevelopment.pricing.basic.features.platform",
          "services.mobileDevelopment.pricing.basic.features.design",
          "services.mobileDevelopment.pricing.basic.features.screens",
          "services.mobileDevelopment.pricing.basic.features.functionality",
          "services.mobileDevelopment.pricing.basic.features.authentication",
          "services.mobileDevelopment.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.mobileDevelopment.pricing.professional.name",
        priceKey: "services.mobileDevelopment.pricing.professional.price",
        featureKeys: [
          "services.mobileDevelopment.pricing.professional.features.platform",
          "services.mobileDevelopment.pricing.professional.features.design",
          "services.mobileDevelopment.pricing.professional.features.screens",
          "services.mobileDevelopment.pricing.professional.features.functionality",
          "services.mobileDevelopment.pricing.professional.features.integrations",
          "services.mobileDevelopment.pricing.professional.features.notifications",
          "services.mobileDevelopment.pricing.professional.features.support"
        ]
      },
      {
        nameKey: "services.mobileDevelopment.pricing.enterprise.name",
        priceKey: "services.mobileDevelopment.pricing.enterprise.price",
        featureKeys: [
          "services.mobileDevelopment.pricing.enterprise.features.platform",
          "services.mobileDevelopment.pricing.enterprise.features.design",
          "services.mobileDevelopment.pricing.enterprise.features.screens",
          "services.mobileDevelopment.pricing.enterprise.features.functionality",
          "services.mobileDevelopment.pricing.enterprise.features.integrations",
          "services.mobileDevelopment.pricing.enterprise.features.security",
          "services.mobileDevelopment.pricing.enterprise.features.analytics",
          "services.mobileDevelopment.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.mobileDevelopment.faqs.platform.question",
        answerKey: "services.mobileDevelopment.faqs.platform.answer"
      },
      {
        questionKey: "services.mobileDevelopment.faqs.native.question",
        answerKey: "services.mobileDevelopment.faqs.native.answer"
      },
      {
        questionKey: "services.mobileDevelopment.faqs.timeline.question",
        answerKey: "services.mobileDevelopment.faqs.timeline.answer"
      },
      {
        questionKey: "services.mobileDevelopment.faqs.publish.question",
        answerKey: "services.mobileDevelopment.faqs.publish.answer"
      },
      {
        questionKey: "services.mobileDevelopment.faqs.maintenance.question",
        answerKey: "services.mobileDevelopment.faqs.maintenance.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.mobileDevelopment.caseStudies.ecommerce.title",
        descriptionKey: "services.mobileDevelopment.caseStudies.ecommerce.description",
        resultKeys: [
          "services.mobileDevelopment.caseStudies.ecommerce.results.sales",
          "services.mobileDevelopment.caseStudies.ecommerce.results.engagement",
          "services.mobileDevelopment.caseStudies.ecommerce.results.conversion",
          "services.mobileDevelopment.caseStudies.ecommerce.results.retention"
        ]
      },
      {
        titleKey: "services.mobileDevelopment.caseStudies.healthcare.title",
        descriptionKey: "services.mobileDevelopment.caseStudies.healthcare.description",
        resultKeys: [
          "services.mobileDevelopment.caseStudies.healthcare.results.adoption",
          "services.mobileDevelopment.caseStudies.healthcare.results.satisfaction",
          "services.mobileDevelopment.caseStudies.healthcare.results.efficiency",
          "services.mobileDevelopment.caseStudies.healthcare.results.compliance"
        ]
      }
    ]
  },
  
  // ... rest of the services ...
};

export default serviceDetails; 