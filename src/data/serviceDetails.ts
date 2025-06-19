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
  
  "3": {
    id: "3",
    processKeys: [
      "services.uiUxDesign.process.discovery",
      "services.uiUxDesign.process.userPersonas",
      "services.uiUxDesign.process.wireframing",
      "services.uiUxDesign.process.prototyping",
      "services.uiUxDesign.process.usability",
      "services.uiUxDesign.process.visualDesign",
      "services.uiUxDesign.process.handoff"
    ],
    benefitsKeys: [
      "services.uiUxDesign.benefits.userCentric",
      "services.uiUxDesign.benefits.increased",
      "services.uiUxDesign.benefits.reduced",
      "services.uiUxDesign.benefits.consistent",
      "services.uiUxDesign.benefits.accessibility",
      "services.uiUxDesign.benefits.conversion"
    ],
    technologiesKeys: [
      "services.uiUxDesign.technologies.figma",
      "services.uiUxDesign.technologies.sketch",
      "services.uiUxDesign.technologies.principle",
      "services.uiUxDesign.technologies.adobe",
      "services.uiUxDesign.technologies.zeplin",
      "services.uiUxDesign.technologies.maze",
      "services.uiUxDesign.technologies.axure"
    ],
    pricing: [
      {
        nameKey: "services.uiUxDesign.pricing.basic.name",
        priceKey: "services.uiUxDesign.pricing.basic.price",
        featureKeys: [
          "services.uiUxDesign.pricing.basic.features.screens",
          "services.uiUxDesign.pricing.basic.features.responsive",
          "services.uiUxDesign.pricing.basic.features.components",
          "services.uiUxDesign.pricing.basic.features.style",
          "services.uiUxDesign.pricing.basic.features.handoff",
          "services.uiUxDesign.pricing.basic.features.revisions"
        ]
      },
      {
        nameKey: "services.uiUxDesign.pricing.standard.name",
        priceKey: "services.uiUxDesign.pricing.standard.price",
        featureKeys: [
          "services.uiUxDesign.pricing.standard.features.research",
          "services.uiUxDesign.pricing.standard.features.flows",
          "services.uiUxDesign.pricing.standard.features.wireframes",
          "services.uiUxDesign.pricing.standard.features.screens",
          "services.uiUxDesign.pricing.standard.features.prototype",
          "services.uiUxDesign.pricing.standard.features.handoff",
          "services.uiUxDesign.pricing.standard.features.revisions"
        ]
      },
      {
        nameKey: "services.uiUxDesign.pricing.premium.name",
        priceKey: "services.uiUxDesign.pricing.premium.price",
        featureKeys: [
          "services.uiUxDesign.pricing.premium.features.research",
          "services.uiUxDesign.pricing.premium.features.testing",
          "services.uiUxDesign.pricing.premium.features.system",
          "services.uiUxDesign.pricing.premium.features.screens",
          "services.uiUxDesign.pricing.premium.features.prototype",
          "services.uiUxDesign.pricing.premium.features.accessibility",
          "services.uiUxDesign.pricing.premium.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.uiUxDesign.faqs.process.question",
        answerKey: "services.uiUxDesign.faqs.process.answer"
      },
      {
        questionKey: "services.uiUxDesign.faqs.difference.question",
        answerKey: "services.uiUxDesign.faqs.difference.answer"
      },
      {
        questionKey: "services.uiUxDesign.faqs.timeline.question",
        answerKey: "services.uiUxDesign.faqs.timeline.answer"
      },
      {
        questionKey: "services.uiUxDesign.faqs.revisions.question",
        answerKey: "services.uiUxDesign.faqs.revisions.answer"
      },
      {
        questionKey: "services.uiUxDesign.faqs.handoff.question",
        answerKey: "services.uiUxDesign.faqs.handoff.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.uiUxDesign.caseStudies.finance.title",
        descriptionKey: "services.uiUxDesign.caseStudies.finance.description",
        resultKeys: [
          "services.uiUxDesign.caseStudies.finance.results.satisfaction",
          "services.uiUxDesign.caseStudies.finance.results.completion",
          "services.uiUxDesign.caseStudies.finance.results.support",
          "services.uiUxDesign.caseStudies.finance.results.engagement"
        ]
      },
      {
        titleKey: "services.uiUxDesign.caseStudies.ecommerce.title",
        descriptionKey: "services.uiUxDesign.caseStudies.ecommerce.description",
        resultKeys: [
          "services.uiUxDesign.caseStudies.ecommerce.results.conversion",
          "services.uiUxDesign.caseStudies.ecommerce.results.abandonment",
          "services.uiUxDesign.caseStudies.ecommerce.results.discovery",
          "services.uiUxDesign.caseStudies.ecommerce.results.retention"
        ]
      }
    ]
  },
  
  "4": {
    id: "4",
    processKeys: [
      "services.cloudServices.process.assessment",
      "services.cloudServices.process.strategy",
      "services.cloudServices.process.planning",
      "services.cloudServices.process.execution",
      "services.cloudServices.process.optimization",
      "services.cloudServices.process.management",
      "services.cloudServices.process.security"
    ],
    benefitsKeys: [
      "services.cloudServices.benefits.scalability",
      "services.cloudServices.benefits.costEffective",
      "services.cloudServices.benefits.reliability",
      "services.cloudServices.benefits.security",
      "services.cloudServices.benefits.performance",
      "services.cloudServices.benefits.innovation"
    ],
    technologiesKeys: [
      "services.cloudServices.technologies.aws",
      "services.cloudServices.technologies.azure",
      "services.cloudServices.technologies.gcp",
      "services.cloudServices.technologies.kubernetes",
      "services.cloudServices.technologies.terraform",
      "services.cloudServices.technologies.serverless",
      "services.cloudServices.technologies.monitoring"
    ],
    pricing: [
      {
        nameKey: "services.cloudServices.pricing.basic.name",
        priceKey: "services.cloudServices.pricing.basic.price",
        featureKeys: [
          "services.cloudServices.pricing.basic.features.assessment",
          "services.cloudServices.pricing.basic.features.strategy",
          "services.cloudServices.pricing.basic.features.architecture",
          "services.cloudServices.pricing.basic.features.roadmap",
          "services.cloudServices.pricing.basic.features.cost",
          "services.cloudServices.pricing.basic.features.report"
        ]
      },
      {
        nameKey: "services.cloudServices.pricing.standard.name",
        priceKey: "services.cloudServices.pricing.standard.price",
        featureKeys: [
          "services.cloudServices.pricing.standard.features.planning",
          "services.cloudServices.pricing.standard.features.architecture",
          "services.cloudServices.pricing.standard.features.migration",
          "services.cloudServices.pricing.standard.features.testing",
          "services.cloudServices.pricing.standard.features.training",
          "services.cloudServices.pricing.standard.features.support"
        ]
      },
      {
        nameKey: "services.cloudServices.pricing.premium.name",
        priceKey: "services.cloudServices.pricing.premium.price",
        featureKeys: [
          "services.cloudServices.pricing.premium.features.strategy",
          "services.cloudServices.pricing.premium.features.architecture",
          "services.cloudServices.pricing.premium.features.migration",
          "services.cloudServices.pricing.premium.features.integration",
          "services.cloudServices.pricing.premium.features.security",
          "services.cloudServices.pricing.premium.features.automation",
          "services.cloudServices.pricing.premium.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.cloudServices.faqs.migrate.question",
        answerKey: "services.cloudServices.faqs.migrate.answer"
      },
      {
        questionKey: "services.cloudServices.faqs.provider.question",
        answerKey: "services.cloudServices.faqs.provider.answer"
      },
      {
        questionKey: "services.cloudServices.faqs.security.question",
        answerKey: "services.cloudServices.faqs.security.answer"
      },
      {
        questionKey: "services.cloudServices.faqs.cost.question",
        answerKey: "services.cloudServices.faqs.cost.answer"
      },
      {
        questionKey: "services.cloudServices.faqs.timeline.question",
        answerKey: "services.cloudServices.faqs.timeline.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.cloudServices.caseStudies.retail.title",
        descriptionKey: "services.cloudServices.caseStudies.retail.description",
        resultKeys: [
          "services.cloudServices.caseStudies.retail.results.cost",
          "services.cloudServices.caseStudies.retail.results.performance",
          "services.cloudServices.caseStudies.retail.results.scalability",
          "services.cloudServices.caseStudies.retail.results.deployment"
        ]
      },
      {
        titleKey: "services.cloudServices.caseStudies.healthcare.title",
        descriptionKey: "services.cloudServices.caseStudies.healthcare.description",
        resultKeys: [
          "services.cloudServices.caseStudies.healthcare.results.compliance",
          "services.cloudServices.caseStudies.healthcare.results.security",
          "services.cloudServices.caseStudies.healthcare.results.efficiency",
          "services.cloudServices.caseStudies.healthcare.results.scalability"
        ]
      }
    ]
  },
  
  "5": {
    id: "5",
    processKeys: [
      "services.devOps.process.assessment",
      "services.devOps.process.strategy",
      "services.devOps.process.tools",
      "services.devOps.process.automation",
      "services.devOps.process.infrastructure",
      "services.devOps.process.monitoring",
      "services.devOps.process.training"
    ],
    benefitsKeys: [
      "services.devOps.benefits.delivery",
      "services.devOps.benefits.quality",
      "services.devOps.benefits.collaboration",
      "services.devOps.benefits.automation",
      "services.devOps.benefits.scalability",
      "services.devOps.benefits.visibility"
    ],
    technologiesKeys: [
      "services.devOps.technologies.git",
      "services.devOps.technologies.jenkins",
      "services.devOps.technologies.docker",
      "services.devOps.technologies.terraform",
      "services.devOps.technologies.ansible",
      "services.devOps.technologies.prometheus",
      "services.devOps.technologies.elk"
    ],
    pricing: [
      {
        nameKey: "services.devOps.pricing.basic.name",
        priceKey: "services.devOps.pricing.basic.price",
        featureKeys: [
          "services.devOps.pricing.basic.features.assessment",
          "services.devOps.pricing.basic.features.roadmap",
          "services.devOps.pricing.basic.features.tools",
          "services.devOps.pricing.basic.features.practices",
          "services.devOps.pricing.basic.features.training",
          "services.devOps.pricing.basic.features.documentation"
        ]
      },
      {
        nameKey: "services.devOps.pricing.standard.name",
        priceKey: "services.devOps.pricing.standard.price",
        featureKeys: [
          "services.devOps.pricing.standard.features.cicd",
          "services.devOps.pricing.standard.features.infrastructure",
          "services.devOps.pricing.standard.features.containerization",
          "services.devOps.pricing.standard.features.automation",
          "services.devOps.pricing.standard.features.monitoring",
          "services.devOps.pricing.standard.features.training"
        ]
      },
      {
        nameKey: "services.devOps.pricing.enterprise.name",
        priceKey: "services.devOps.pricing.enterprise.price",
        featureKeys: [
          "services.devOps.pricing.enterprise.features.strategy",
          "services.devOps.pricing.enterprise.features.implementation",
          "services.devOps.pricing.enterprise.features.integration",
          "services.devOps.pricing.enterprise.features.security",
          "services.devOps.pricing.enterprise.features.optimization",
          "services.devOps.pricing.enterprise.features.governance",
          "services.devOps.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.devOps.faqs.start.question",
        answerKey: "services.devOps.faqs.start.answer"
      },
      {
        questionKey: "services.devOps.faqs.tools.question",
        answerKey: "services.devOps.faqs.tools.answer"
      },
      {
        questionKey: "services.devOps.faqs.time.question",
        answerKey: "services.devOps.faqs.time.answer"
      },
      {
        questionKey: "services.devOps.faqs.culture.question",
        answerKey: "services.devOps.faqs.culture.answer"
      },
      {
        questionKey: "services.devOps.faqs.benefits.question",
        answerKey: "services.devOps.faqs.benefits.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.devOps.caseStudies.ecommerce.title",
        descriptionKey: "services.devOps.caseStudies.ecommerce.description",
        resultKeys: [
          "services.devOps.caseStudies.ecommerce.results.deployment",
          "services.devOps.caseStudies.ecommerce.results.time",
          "services.devOps.caseStudies.ecommerce.results.quality",
          "services.devOps.caseStudies.ecommerce.results.recovery"
        ]
      },
      {
        titleKey: "services.devOps.caseStudies.fintech.title",
        descriptionKey: "services.devOps.caseStudies.fintech.description",
        resultKeys: [
          "services.devOps.caseStudies.fintech.results.compliance",
          "services.devOps.caseStudies.fintech.results.automation",
          "services.devOps.caseStudies.fintech.results.delivery",
          "services.devOps.caseStudies.fintech.results.audit"
        ]
      }
    ]
  },
  
  "6": {
    id: "6",
    processKeys: [
      "services.dataAnalytics.process.discovery",
      "services.dataAnalytics.process.collection",
      "services.dataAnalytics.process.cleaning",
      "services.dataAnalytics.process.modeling",
      "services.dataAnalytics.process.visualization",
      "services.dataAnalytics.process.insights",
      "services.dataAnalytics.process.implementation"
    ],
    benefitsKeys: [
      "services.dataAnalytics.benefits.decisions",
      "services.dataAnalytics.benefits.insights",
      "services.dataAnalytics.benefits.efficiency",
      "services.dataAnalytics.benefits.forecasting",
      "services.dataAnalytics.benefits.competitive",
      "services.dataAnalytics.benefits.automation"
    ],
    technologiesKeys: [
      "services.dataAnalytics.technologies.python",
      "services.dataAnalytics.technologies.r",
      "services.dataAnalytics.technologies.spark",
      "services.dataAnalytics.technologies.tableau",
      "services.dataAnalytics.technologies.sql",
      "services.dataAnalytics.technologies.aws",
      "services.dataAnalytics.technologies.ml"
    ],
    pricing: [
      {
        nameKey: "services.dataAnalytics.pricing.basic.name",
        priceKey: "services.dataAnalytics.pricing.basic.price",
        featureKeys: [
          "services.dataAnalytics.pricing.basic.features.assessment",
          "services.dataAnalytics.pricing.basic.features.strategy",
          "services.dataAnalytics.pricing.basic.features.requirements",
          "services.dataAnalytics.pricing.basic.features.architecture",
          "services.dataAnalytics.pricing.basic.features.roadmap",
          "services.dataAnalytics.pricing.basic.features.recommendations"
        ]
      },
      {
        nameKey: "services.dataAnalytics.pricing.standard.name",
        priceKey: "services.dataAnalytics.pricing.standard.price",
        featureKeys: [
          "services.dataAnalytics.pricing.standard.features.integration",
          "services.dataAnalytics.pricing.standard.features.warehouse",
          "services.dataAnalytics.pricing.standard.features.dashboards",
          "services.dataAnalytics.pricing.standard.features.reports",
          "services.dataAnalytics.pricing.standard.features.training",
          "services.dataAnalytics.pricing.standard.features.support"
        ]
      },
      {
        nameKey: "services.dataAnalytics.pricing.enterprise.name",
        priceKey: "services.dataAnalytics.pricing.enterprise.price",
        featureKeys: [
          "services.dataAnalytics.pricing.enterprise.features.strategy",
          "services.dataAnalytics.pricing.enterprise.features.architecture",
          "services.dataAnalytics.pricing.enterprise.features.integration",
          "services.dataAnalytics.pricing.enterprise.features.warehouse",
          "services.dataAnalytics.pricing.enterprise.features.visualization",
          "services.dataAnalytics.pricing.enterprise.features.ml",
          "services.dataAnalytics.pricing.enterprise.features.governance"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.dataAnalytics.faqs.start.question",
        answerKey: "services.dataAnalytics.faqs.start.answer"
      },
      {
        questionKey: "services.dataAnalytics.faqs.data.question",
        answerKey: "services.dataAnalytics.faqs.data.answer"
      },
      {
        questionKey: "services.dataAnalytics.faqs.tools.question",
        answerKey: "services.dataAnalytics.faqs.tools.answer"
      },
      {
        questionKey: "services.dataAnalytics.faqs.time.question",
        answerKey: "services.dataAnalytics.faqs.time.answer"
      },
      {
        questionKey: "services.dataAnalytics.faqs.team.question",
        answerKey: "services.dataAnalytics.faqs.team.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.dataAnalytics.caseStudies.retail.title",
        descriptionKey: "services.dataAnalytics.caseStudies.retail.description",
        resultKeys: [
          "services.dataAnalytics.caseStudies.retail.results.revenue",
          "services.dataAnalytics.caseStudies.retail.results.inventory",
          "services.dataAnalytics.caseStudies.retail.results.customer",
          "services.dataAnalytics.caseStudies.retail.results.marketing"
        ]
      },
      {
        titleKey: "services.dataAnalytics.caseStudies.healthcare.title",
        descriptionKey: "services.dataAnalytics.caseStudies.healthcare.description",
        resultKeys: [
          "services.dataAnalytics.caseStudies.healthcare.results.efficiency",
          "services.dataAnalytics.caseStudies.healthcare.results.costs",
          "services.dataAnalytics.caseStudies.healthcare.results.satisfaction",
          "services.dataAnalytics.caseStudies.healthcare.results.utilization"
        ]
      }
    ]
  },
  
  "7": {
    id: "7",
    processKeys: [
      "services.ecommerce.process.discovery",
      "services.ecommerce.process.design",
      "services.ecommerce.process.development",
      "services.ecommerce.process.testing",
      "services.ecommerce.process.launch",
      "services.ecommerce.process.marketing",
      "services.ecommerce.process.support"
    ],
    benefitsKeys: [
      "services.ecommerce.benefits.reach",
      "services.ecommerce.benefits.sales",
      "services.ecommerce.benefits.operations",
      "services.ecommerce.benefits.insights",
      "services.ecommerce.benefits.scalability",
      "services.ecommerce.benefits.competitive"
    ],
    technologiesKeys: [
      "services.ecommerce.technologies.shopify",
      "services.ecommerce.technologies.woocommerce",
      "services.ecommerce.technologies.magento",
      "services.ecommerce.technologies.custom",
      "services.ecommerce.technologies.payment",
      "services.ecommerce.technologies.shipping",
      "services.ecommerce.technologies.analytics"
    ],
    pricing: [
      {
        nameKey: "services.ecommerce.pricing.basic.name",
        priceKey: "services.ecommerce.pricing.basic.price",
        featureKeys: [
          "services.ecommerce.pricing.basic.features.products",
          "services.ecommerce.pricing.basic.features.design",
          "services.ecommerce.pricing.basic.features.payment",
          "services.ecommerce.pricing.basic.features.mobile",
          "services.ecommerce.pricing.basic.features.seo",
          "services.ecommerce.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.ecommerce.pricing.standard.name",
        priceKey: "services.ecommerce.pricing.standard.price",
        featureKeys: [
          "services.ecommerce.pricing.standard.features.products",
          "services.ecommerce.pricing.standard.features.design",
          "services.ecommerce.pricing.standard.features.payment",
          "services.ecommerce.pricing.standard.features.inventory",
          "services.ecommerce.pricing.standard.features.shipping",
          "services.ecommerce.pricing.standard.features.marketing",
          "services.ecommerce.pricing.standard.features.support"
        ]
      },
      {
        nameKey: "services.ecommerce.pricing.premium.name",
        priceKey: "services.ecommerce.pricing.premium.price",
        featureKeys: [
          "services.ecommerce.pricing.premium.features.products",
          "services.ecommerce.pricing.premium.features.custom",
          "services.ecommerce.pricing.premium.features.payment",
          "services.ecommerce.pricing.premium.features.erp",
          "services.ecommerce.pricing.premium.features.analytics",
          "services.ecommerce.pricing.premium.features.international",
          "services.ecommerce.pricing.premium.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.ecommerce.faqs.platform.question",
        answerKey: "services.ecommerce.faqs.platform.answer"
      },
      {
        questionKey: "services.ecommerce.faqs.time.question",
        answerKey: "services.ecommerce.faqs.time.answer"
      },
      {
        questionKey: "services.ecommerce.faqs.payment.question",
        answerKey: "services.ecommerce.faqs.payment.answer"
      },
      {
        questionKey: "services.ecommerce.faqs.seo.question",
        answerKey: "services.ecommerce.faqs.seo.answer"
      },
      {
        questionKey: "services.ecommerce.faqs.security.question",
        answerKey: "services.ecommerce.faqs.security.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.ecommerce.caseStudies.fashion.title",
        descriptionKey: "services.ecommerce.caseStudies.fashion.description",
        resultKeys: [
          "services.ecommerce.caseStudies.fashion.results.sales",
          "services.ecommerce.caseStudies.fashion.results.conversion",
          "services.ecommerce.caseStudies.fashion.results.traffic",
          "services.ecommerce.caseStudies.fashion.results.retention"
        ]
      },
      {
        titleKey: "services.ecommerce.caseStudies.grocery.title",
        descriptionKey: "services.ecommerce.caseStudies.grocery.description",
        resultKeys: [
          "services.ecommerce.caseStudies.grocery.results.orders",
          "services.ecommerce.caseStudies.grocery.results.efficiency",
          "services.ecommerce.caseStudies.grocery.results.satisfaction",
          "services.ecommerce.caseStudies.grocery.results.repeat"
        ]
      }
    ]
  },
  
  "8": {
    id: "8",
    processKeys: [
      "services.seoMarketing.process.audit",
      "services.seoMarketing.process.strategy",
      "services.seoMarketing.process.onpage",
      "services.seoMarketing.process.content",
      "services.seoMarketing.process.offpage",
      "services.seoMarketing.process.analytics",
      "services.seoMarketing.process.reporting"
    ],
    benefitsKeys: [
      "services.seoMarketing.benefits.visibility",
      "services.seoMarketing.benefits.traffic",
      "services.seoMarketing.benefits.credibility",
      "services.seoMarketing.benefits.targeting",
      "services.seoMarketing.benefits.roi",
      "services.seoMarketing.benefits.competitive"
    ],
    technologiesKeys: [
      "services.seoMarketing.technologies.analytics",
      "services.seoMarketing.technologies.search",
      "services.seoMarketing.technologies.keyword",
      "services.seoMarketing.technologies.automation",
      "services.seoMarketing.technologies.social",
      "services.seoMarketing.technologies.advertising",
      "services.seoMarketing.technologies.crm"
    ],
    pricing: [
      {
        nameKey: "services.seoMarketing.pricing.basic.name",
        priceKey: "services.seoMarketing.pricing.basic.price",
        featureKeys: [
          "services.seoMarketing.pricing.basic.features.audit",
          "services.seoMarketing.pricing.basic.features.keywords",
          "services.seoMarketing.pricing.basic.features.onpage",
          "services.seoMarketing.pricing.basic.features.content",
          "services.seoMarketing.pricing.basic.features.reporting",
          "services.seoMarketing.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.seoMarketing.pricing.standard.name",
        priceKey: "services.seoMarketing.pricing.standard.price",
        featureKeys: [
          "services.seoMarketing.pricing.standard.features.audit",
          "services.seoMarketing.pricing.standard.features.keywords",
          "services.seoMarketing.pricing.standard.features.onpage",
          "services.seoMarketing.pricing.standard.features.content",
          "services.seoMarketing.pricing.standard.features.offpage",
          "services.seoMarketing.pricing.standard.features.local",
          "services.seoMarketing.pricing.standard.features.reporting"
        ]
      },
      {
        nameKey: "services.seoMarketing.pricing.premium.name",
        priceKey: "services.seoMarketing.pricing.premium.price",
        featureKeys: [
          "services.seoMarketing.pricing.premium.features.strategy",
          "services.seoMarketing.pricing.premium.features.comprehensive",
          "services.seoMarketing.pricing.premium.features.content",
          "services.seoMarketing.pricing.premium.features.authority",
          "services.seoMarketing.pricing.premium.features.social",
          "services.seoMarketing.pricing.premium.features.advertising",
          "services.seoMarketing.pricing.premium.features.consulting"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.seoMarketing.faqs.results.question",
        answerKey: "services.seoMarketing.faqs.results.answer"
      },
      {
        questionKey: "services.seoMarketing.faqs.local.question",
        answerKey: "services.seoMarketing.faqs.local.answer"
      },
      {
        questionKey: "services.seoMarketing.faqs.social.question",
        answerKey: "services.seoMarketing.faqs.social.answer"
      },
      {
        questionKey: "services.seoMarketing.faqs.content.question",
        answerKey: "services.seoMarketing.faqs.content.answer"
      },
      {
        questionKey: "services.seoMarketing.faqs.budget.question",
        answerKey: "services.seoMarketing.faqs.budget.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.seoMarketing.caseStudies.local.title",
        descriptionKey: "services.seoMarketing.caseStudies.local.description",
        resultKeys: [
          "services.seoMarketing.caseStudies.local.results.rankings",
          "services.seoMarketing.caseStudies.local.results.traffic",
          "services.seoMarketing.caseStudies.local.results.leads",
          "services.seoMarketing.caseStudies.local.results.revenue"
        ]
      },
      {
        titleKey: "services.seoMarketing.caseStudies.ecommerce.title",
        descriptionKey: "services.seoMarketing.caseStudies.ecommerce.description",
        resultKeys: [
          "services.seoMarketing.caseStudies.ecommerce.results.visibility",
          "services.seoMarketing.caseStudies.ecommerce.results.traffic",
          "services.seoMarketing.caseStudies.ecommerce.results.conversion",
          "services.seoMarketing.caseStudies.ecommerce.results.revenue"
        ]
      }
    ]
  },
  
  "9": {
    id: "9",
    processKeys: [
      "services.cms.process.discovery",
      "services.cms.process.planning",
      "services.cms.process.design",
      "services.cms.process.development",
      "services.cms.process.content",
      "services.cms.process.testing",
      "services.cms.process.training"
    ],
    benefitsKeys: [
      "services.cms.benefits.management",
      "services.cms.benefits.workflow",
      "services.cms.benefits.seo",
      "services.cms.benefits.scalability",
      "services.cms.benefits.security",
      "services.cms.benefits.integration"
    ],
    technologiesKeys: [
      "services.cms.technologies.wordpress",
      "services.cms.technologies.drupal",
      "services.cms.technologies.joomla",
      "services.cms.technologies.custom",
      "services.cms.technologies.headless",
      "services.cms.technologies.ecommerce",
      "services.cms.technologies.plugins"
    ],
    pricing: [
      {
        nameKey: "services.cms.pricing.basic.name",
        priceKey: "services.cms.pricing.basic.price",
        featureKeys: [
          "services.cms.pricing.basic.features.installation",
          "services.cms.pricing.basic.features.theme",
          "services.cms.pricing.basic.features.pages",
          "services.cms.pricing.basic.features.plugins",
          "services.cms.pricing.basic.features.seo",
          "services.cms.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.cms.pricing.standard.name",
        priceKey: "services.cms.pricing.standard.price",
        featureKeys: [
          "services.cms.pricing.standard.features.custom",
          "services.cms.pricing.standard.features.pages",
          "services.cms.pricing.standard.features.plugins",
          "services.cms.pricing.standard.features.ecommerce",
          "services.cms.pricing.standard.features.migration",
          "services.cms.pricing.standard.features.seo",
          "services.cms.pricing.standard.features.support"
        ]
      },
      {
        nameKey: "services.cms.pricing.premium.name",
        priceKey: "services.cms.pricing.premium.price",
        featureKeys: [
          "services.cms.pricing.premium.features.custom",
          "services.cms.pricing.premium.features.architecture",
          "services.cms.pricing.premium.features.integration",
          "services.cms.pricing.premium.features.advanced",
          "services.cms.pricing.premium.features.multilingual",
          "services.cms.pricing.premium.features.security",
          "services.cms.pricing.premium.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.cms.faqs.best.question",
        answerKey: "services.cms.faqs.best.answer"
      },
      {
        questionKey: "services.cms.faqs.custom.question",
        answerKey: "services.cms.faqs.custom.answer"
      },
      {
        questionKey: "services.cms.faqs.migration.question",
        answerKey: "services.cms.faqs.migration.answer"
      },
      {
        questionKey: "services.cms.faqs.security.question",
        answerKey: "services.cms.faqs.security.answer"
      },
      {
        questionKey: "services.cms.faqs.maintenance.question",
        answerKey: "services.cms.faqs.maintenance.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.cms.caseStudies.publisher.title",
        descriptionKey: "services.cms.caseStudies.publisher.description",
        resultKeys: [
          "services.cms.caseStudies.publisher.results.workflow",
          "services.cms.caseStudies.publisher.results.traffic",
          "services.cms.caseStudies.publisher.results.engagement",
          "services.cms.caseStudies.publisher.results.revenue"
        ]
      },
      {
        titleKey: "services.cms.caseStudies.enterprise.title",
        descriptionKey: "services.cms.caseStudies.enterprise.description",
        resultKeys: [
          "services.cms.caseStudies.enterprise.results.efficiency",
          "services.cms.caseStudies.enterprise.results.consistency",
          "services.cms.caseStudies.enterprise.results.governance",
          "services.cms.caseStudies.enterprise.results.integration"
        ]
      }
    ]
  },
  
  "10": {
    id: "10",
    processKeys: [
      "services.itConsulting.process.discovery",
      "services.itConsulting.process.assessment",
      "services.itConsulting.process.strategy",
      "services.itConsulting.process.roadmap",
      "services.itConsulting.process.implementation",
      "services.itConsulting.process.optimization",
      "services.itConsulting.process.governance"
    ],
    benefitsKeys: [
      "services.itConsulting.benefits.alignment",
      "services.itConsulting.benefits.efficiency",
      "services.itConsulting.benefits.risk",
      "services.itConsulting.benefits.innovation",
      "services.itConsulting.benefits.cost",
      "services.itConsulting.benefits.expertise"
    ],
    technologiesKeys: [
      "services.itConsulting.technologies.enterprise",
      "services.itConsulting.technologies.cloud",
      "services.itConsulting.technologies.data",
      "services.itConsulting.technologies.security",
      "services.itConsulting.technologies.integration",
      "services.itConsulting.technologies.automation",
      "services.itConsulting.technologies.emerging"
    ],
    pricing: [
      {
        nameKey: "services.itConsulting.pricing.assessment.name",
        priceKey: "services.itConsulting.pricing.assessment.price",
        featureKeys: [
          "services.itConsulting.pricing.assessment.features.discovery",
          "services.itConsulting.pricing.assessment.features.analysis",
          "services.itConsulting.pricing.assessment.features.gap",
          "services.itConsulting.pricing.assessment.features.recommendations",
          "services.itConsulting.pricing.assessment.features.presentation",
          "services.itConsulting.pricing.assessment.features.report"
        ]
      },
      {
        nameKey: "services.itConsulting.pricing.strategy.name",
        priceKey: "services.itConsulting.pricing.strategy.price",
        featureKeys: [
          "services.itConsulting.pricing.strategy.features.assessment",
          "services.itConsulting.pricing.strategy.features.vision",
          "services.itConsulting.pricing.strategy.features.roadmap",
          "services.itConsulting.pricing.strategy.features.architecture",
          "services.itConsulting.pricing.strategy.features.governance",
          "services.itConsulting.pricing.strategy.features.workshops",
          "services.itConsulting.pricing.strategy.features.documentation"
        ]
      },
      {
        nameKey: "services.itConsulting.pricing.implementation.name",
        priceKey: "services.itConsulting.pricing.implementation.price",
        featureKeys: [
          "services.itConsulting.pricing.implementation.features.strategy",
          "services.itConsulting.pricing.implementation.features.management",
          "services.itConsulting.pricing.implementation.features.vendor",
          "services.itConsulting.pricing.implementation.features.change",
          "services.itConsulting.pricing.implementation.features.quality",
          "services.itConsulting.pricing.implementation.features.training",
          "services.itConsulting.pricing.implementation.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.itConsulting.faqs.need.question",
        answerKey: "services.itConsulting.faqs.need.answer"
      },
      {
        questionKey: "services.itConsulting.faqs.timeline.question",
        answerKey: "services.itConsulting.faqs.timeline.answer"
      },
      {
        questionKey: "services.itConsulting.faqs.roi.question",
        answerKey: "services.itConsulting.faqs.roi.answer"
      },
      {
        questionKey: "services.itConsulting.faqs.team.question",
        answerKey: "services.itConsulting.faqs.team.answer"
      },
      {
        questionKey: "services.itConsulting.faqs.technologies.question",
        answerKey: "services.itConsulting.faqs.technologies.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.itConsulting.caseStudies.digital.title",
        descriptionKey: "services.itConsulting.caseStudies.digital.description",
        resultKeys: [
          "services.itConsulting.caseStudies.digital.results.efficiency",
          "services.itConsulting.caseStudies.digital.results.customer",
          "services.itConsulting.caseStudies.digital.results.cost",
          "services.itConsulting.caseStudies.digital.results.agility"
        ]
      },
      {
        titleKey: "services.itConsulting.caseStudies.infrastructure.title",
        descriptionKey: "services.itConsulting.caseStudies.infrastructure.description",
        resultKeys: [
          "services.itConsulting.caseStudies.infrastructure.results.cost",
          "services.itConsulting.caseStudies.infrastructure.results.performance",
          "services.itConsulting.caseStudies.infrastructure.results.security",
          "services.itConsulting.caseStudies.infrastructure.results.scalability"
        ]
      }
    ]
  },
  
  "11": {
    id: "11",
    processKeys: [
      "services.webDevelopment.process.discovery",
      "services.webDevelopment.process.planning",
      "services.webDevelopment.process.design",
      "services.webDevelopment.process.development",
      "services.webDevelopment.process.testing",
      "services.webDevelopment.process.deployment",
      "services.webDevelopment.process.maintenance"
    ],
    benefitsKeys: [
      "services.webDevelopment.benefits.presence",
      "services.webDevelopment.benefits.experience",
      "services.webDevelopment.benefits.responsive",
      "services.webDevelopment.benefits.seo",
      "services.webDevelopment.benefits.conversion",
      "services.webDevelopment.benefits.scalability"
    ],
    technologiesKeys: [
      "services.webDevelopment.technologies.frontend",
      "services.webDevelopment.technologies.backend",
      "services.webDevelopment.technologies.cms",
      "services.webDevelopment.technologies.ecommerce",
      "services.webDevelopment.technologies.api",
      "services.webDevelopment.technologies.database",
      "services.webDevelopment.technologies.cloud"
    ],
    pricing: [
      {
        nameKey: "services.webDevelopment.pricing.basic.name",
        priceKey: "services.webDevelopment.pricing.basic.price",
        featureKeys: [
          "services.webDevelopment.pricing.basic.features.responsive",
          "services.webDevelopment.pricing.basic.features.pages",
          "services.webDevelopment.pricing.basic.features.seo",
          "services.webDevelopment.pricing.basic.features.contact",
          "services.webDevelopment.pricing.basic.features.analytics",
          "services.webDevelopment.pricing.basic.features.support"
        ]
      },
      {
        nameKey: "services.webDevelopment.pricing.business.name",
        priceKey: "services.webDevelopment.pricing.business.price",
        featureKeys: [
          "services.webDevelopment.pricing.business.features.custom",
          "services.webDevelopment.pricing.business.features.pages",
          "services.webDevelopment.pricing.business.features.cms",
          "services.webDevelopment.pricing.business.features.seo",
          "services.webDevelopment.pricing.business.features.integration",
          "services.webDevelopment.pricing.business.features.analytics",
          "services.webDevelopment.pricing.business.features.support"
        ]
      },
      {
        nameKey: "services.webDevelopment.pricing.advanced.name",
        priceKey: "services.webDevelopment.pricing.advanced.price",
        featureKeys: [
          "services.webDevelopment.pricing.advanced.features.custom",
          "services.webDevelopment.pricing.advanced.features.pages",
          "services.webDevelopment.pricing.advanced.features.cms",
          "services.webDevelopment.pricing.advanced.features.ecommerce",
          "services.webDevelopment.pricing.advanced.features.api",
          "services.webDevelopment.pricing.advanced.features.seo",
          "services.webDevelopment.pricing.advanced.features.integration",
          "services.webDevelopment.pricing.advanced.features.analytics",
          "services.webDevelopment.pricing.advanced.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.webDevelopment.faqs.timeline.question",
        answerKey: "services.webDevelopment.faqs.timeline.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.cost.question",
        answerKey: "services.webDevelopment.faqs.cost.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.responsive.question",
        answerKey: "services.webDevelopment.faqs.responsive.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.seo.question",
        answerKey: "services.webDevelopment.faqs.seo.answer"
      },
      {
        questionKey: "services.webDevelopment.faqs.maintenance.question",
        answerKey: "services.webDevelopment.faqs.maintenance.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.webDevelopment.caseStudies.ecommerce.title",
        descriptionKey: "services.webDevelopment.caseStudies.ecommerce.description",
        resultKeys: [
          "services.webDevelopment.caseStudies.ecommerce.results.conversion",
          "services.webDevelopment.caseStudies.ecommerce.results.mobile",
          "services.webDevelopment.caseStudies.ecommerce.results.speed",
          "services.webDevelopment.caseStudies.ecommerce.results.revenue"
        ]
      },
      {
        titleKey: "services.webDevelopment.caseStudies.corporate.title",
        descriptionKey: "services.webDevelopment.caseStudies.corporate.description",
        resultKeys: [
          "services.webDevelopment.caseStudies.corporate.results.traffic",
          "services.webDevelopment.caseStudies.corporate.results.engagement",
          "services.webDevelopment.caseStudies.corporate.results.leads",
          "services.webDevelopment.caseStudies.corporate.results.brand"
        ]
      }
    ]
  },
  
  "12": {
    id: "12",
    processKeys: [
      "services.cybersecurity.process.assessment",
      "services.cybersecurity.process.planning",
      "services.cybersecurity.process.implementation",
      "services.cybersecurity.process.testing",
      "services.cybersecurity.process.monitoring",
      "services.cybersecurity.process.training",
      "services.cybersecurity.process.response"
    ],
    benefitsKeys: [
      "services.cybersecurity.benefits.protection",
      "services.cybersecurity.benefits.compliance",
      "services.cybersecurity.benefits.confidence",
      "services.cybersecurity.benefits.prevention",
      "services.cybersecurity.benefits.reputation",
      "services.cybersecurity.benefits.resilience"
    ],
    technologiesKeys: [
      "services.cybersecurity.technologies.network",
      "services.cybersecurity.technologies.endpoint",
      "services.cybersecurity.technologies.cloud",
      "services.cybersecurity.technologies.identity",
      "services.cybersecurity.technologies.data",
      "services.cybersecurity.technologies.monitoring",
      "services.cybersecurity.technologies.response"
    ],
    pricing: [
      {
        nameKey: "services.cybersecurity.pricing.assessment.name",
        priceKey: "services.cybersecurity.pricing.assessment.price",
        featureKeys: [
          "services.cybersecurity.pricing.assessment.features.vulnerability",
          "services.cybersecurity.pricing.assessment.features.network",
          "services.cybersecurity.pricing.assessment.features.compliance",
          "services.cybersecurity.pricing.assessment.features.risk",
          "services.cybersecurity.pricing.assessment.features.report",
          "services.cybersecurity.pricing.assessment.features.recommendations"
        ]
      },
      {
        nameKey: "services.cybersecurity.pricing.managed.name",
        priceKey: "services.cybersecurity.pricing.managed.price",
        featureKeys: [
          "services.cybersecurity.pricing.managed.features.monitoring",
          "services.cybersecurity.pricing.managed.features.updates",
          "services.cybersecurity.pricing.managed.features.response",
          "services.cybersecurity.pricing.managed.features.scanning",
          "services.cybersecurity.pricing.managed.features.firewall",
          "services.cybersecurity.pricing.managed.features.reporting",
          "services.cybersecurity.pricing.managed.features.support"
        ]
      },
      {
        nameKey: "services.cybersecurity.pricing.enterprise.name",
        priceKey: "services.cybersecurity.pricing.enterprise.price",
        featureKeys: [
          "services.cybersecurity.pricing.enterprise.features.strategy",
          "services.cybersecurity.pricing.enterprise.features.architecture",
          "services.cybersecurity.pricing.enterprise.features.testing",
          "services.cybersecurity.pricing.enterprise.features.response",
          "services.cybersecurity.pricing.enterprise.features.training",
          "services.cybersecurity.pricing.enterprise.features.compliance",
          "services.cybersecurity.pricing.enterprise.features.governance"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.cybersecurity.faqs.threats.question",
        answerKey: "services.cybersecurity.faqs.threats.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.assessment.question",
        answerKey: "services.cybersecurity.faqs.assessment.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.compliance.question",
        answerKey: "services.cybersecurity.faqs.compliance.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.breach.question",
        answerKey: "services.cybersecurity.faqs.breach.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.employees.question",
        answerKey: "services.cybersecurity.faqs.employees.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.cybersecurity.caseStudies.financial.title",
        descriptionKey: "services.cybersecurity.caseStudies.financial.description",
        resultKeys: [
          "services.cybersecurity.caseStudies.financial.results.threats",
          "services.cybersecurity.caseStudies.financial.results.compliance",
          "services.cybersecurity.caseStudies.financial.results.response",
          "services.cybersecurity.caseStudies.financial.results.confidence"
        ]
      },
      {
        titleKey: "services.cybersecurity.caseStudies.healthcare.title",
        descriptionKey: "services.cybersecurity.caseStudies.healthcare.description",
        resultKeys: [
          "services.cybersecurity.caseStudies.healthcare.results.protection",
          "services.cybersecurity.caseStudies.healthcare.results.compliance",
          "services.cybersecurity.caseStudies.healthcare.results.incidents",
          "services.cybersecurity.caseStudies.healthcare.results.efficiency"
        ]
      }
    ]
  },
  
  "13": {
    id: "13",
    processKeys: [
      "services.ai.process.discovery",
      "services.ai.process.assessment",
      "services.ai.process.strategy",
      "services.ai.process.data",
      "services.ai.process.development",
      "services.ai.process.deployment",
      "services.ai.process.monitoring"
    ],
    benefitsKeys: [
      "services.ai.benefits.insights",
      "services.ai.benefits.efficiency",
      "services.ai.benefits.automation",
      "services.ai.benefits.decisions",
      "services.ai.benefits.personalization",
      "services.ai.benefits.innovation"
    ],
    technologiesKeys: [
      "services.ai.technologies.ml",
      "services.ai.technologies.deeplearning",
      "services.ai.technologies.nlp",
      "services.ai.technologies.vision",
      "services.ai.technologies.predictive",
      "services.ai.technologies.platforms",
      "services.ai.technologies.data"
    ],
    pricing: [
      {
        nameKey: "services.ai.pricing.poc.name",
        priceKey: "services.ai.pricing.poc.price",
        featureKeys: [
          "services.ai.pricing.poc.features.assessment",
          "services.ai.pricing.poc.features.usecase",
          "services.ai.pricing.poc.features.prototype",
          "services.ai.pricing.poc.features.data",
          "services.ai.pricing.poc.features.evaluation",
          "services.ai.pricing.poc.features.recommendations"
        ]
      },
      {
        nameKey: "services.ai.pricing.solution.name",
        priceKey: "services.ai.pricing.solution.price",
        featureKeys: [
          "services.ai.pricing.solution.features.strategy",
          "services.ai.pricing.solution.features.development",
          "services.ai.pricing.solution.features.integration",
          "services.ai.pricing.solution.features.testing",
          "services.ai.pricing.solution.features.deployment",
          "services.ai.pricing.solution.features.training",
          "services.ai.pricing.solution.features.support"
        ]
      },
      {
        nameKey: "services.ai.pricing.enterprise.name",
        priceKey: "services.ai.pricing.enterprise.price",
        featureKeys: [
          "services.ai.pricing.enterprise.features.transformation",
          "services.ai.pricing.enterprise.features.platform",
          "services.ai.pricing.enterprise.features.solutions",
          "services.ai.pricing.enterprise.features.governance",
          "services.ai.pricing.enterprise.features.integration",
          "services.ai.pricing.enterprise.features.support",
          "services.ai.pricing.enterprise.features.optimization"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.ai.faqs.business.question",
        answerKey: "services.ai.faqs.business.answer"
      },
      {
        questionKey: "services.ai.faqs.data.question",
        answerKey: "services.ai.faqs.data.answer"
      },
      {
        questionKey: "services.ai.faqs.implementation.question",
        answerKey: "services.ai.faqs.implementation.answer"
      },
      {
        questionKey: "services.ai.faqs.roi.question",
        answerKey: "services.ai.faqs.roi.answer"
      },
      {
        questionKey: "services.ai.faqs.ethics.question",
        answerKey: "services.ai.faqs.ethics.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.ai.caseStudies.retail.title",
        descriptionKey: "services.ai.caseStudies.retail.description",
        resultKeys: [
          "services.ai.caseStudies.retail.results.revenue",
          "services.ai.caseStudies.retail.results.inventory",
          "services.ai.caseStudies.retail.results.customer",
          "services.ai.caseStudies.retail.results.efficiency"
        ]
      },
      {
        titleKey: "services.ai.caseStudies.manufacturing.title",
        descriptionKey: "services.ai.caseStudies.manufacturing.description",
        resultKeys: [
          "services.ai.caseStudies.manufacturing.results.quality",
          "services.ai.caseStudies.manufacturing.results.maintenance",
          "services.ai.caseStudies.manufacturing.results.efficiency",
          "services.ai.caseStudies.manufacturing.results.cost"
        ]
      }
    ]
  },
  
  "14": {
    id: "14",
    processKeys: [
      "services.bi.process.discovery",
      "services.bi.process.assessment",
      "services.bi.process.strategy",
      "services.bi.process.architecture",
      "services.bi.process.development",
      "services.bi.process.deployment",
      "services.bi.process.training"
    ],
    benefitsKeys: [
      "services.bi.benefits.decisions",
      "services.bi.benefits.insights",
      "services.bi.benefits.efficiency",
      "services.bi.benefits.visibility",
      "services.bi.benefits.competitive",
      "services.bi.benefits.collaboration"
    ],
    technologiesKeys: [
      "services.bi.technologies.platforms",
      "services.bi.technologies.visualization",
      "services.bi.technologies.etl",
      "services.bi.technologies.warehouse",
      "services.bi.technologies.reporting",
      "services.bi.technologies.analytics",
      "services.bi.technologies.cloud"
    ],
    pricing: [
      {
        nameKey: "services.bi.pricing.assessment.name",
        priceKey: "services.bi.pricing.assessment.price",
        featureKeys: [
          "services.bi.pricing.assessment.features.discovery",
          "services.bi.pricing.assessment.features.data",
          "services.bi.pricing.assessment.features.requirements",
          "services.bi.pricing.assessment.features.roadmap",
          "services.bi.pricing.assessment.features.recommendations",
          "services.bi.pricing.assessment.features.presentation"
        ]
      },
      {
        nameKey: "services.bi.pricing.implementation.name",
        priceKey: "services.bi.pricing.implementation.price",
        featureKeys: [
          "services.bi.pricing.implementation.features.architecture",
          "services.bi.pricing.implementation.features.dashboards",
          "services.bi.pricing.implementation.features.etl",
          "services.bi.pricing.implementation.features.reports",
          "services.bi.pricing.implementation.features.testing",
          "services.bi.pricing.implementation.features.training",
          "services.bi.pricing.implementation.features.support"
        ]
      },
      {
        nameKey: "services.bi.pricing.enterprise.name",
        priceKey: "services.bi.pricing.enterprise.price",
        featureKeys: [
          "services.bi.pricing.enterprise.features.strategy",
          "services.bi.pricing.enterprise.features.platform",
          "services.bi.pricing.enterprise.features.integration",
          "services.bi.pricing.enterprise.features.advanced",
          "services.bi.pricing.enterprise.features.governance",
          "services.bi.pricing.enterprise.features.change",
          "services.bi.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.bi.faqs.solution.question",
        answerKey: "services.bi.faqs.solution.answer"
      },
      {
        questionKey: "services.bi.faqs.data.question",
        answerKey: "services.bi.faqs.data.answer"
      },
      {
        questionKey: "services.bi.faqs.implementation.question",
        answerKey: "services.bi.faqs.implementation.answer"
      },
      {
        questionKey: "services.bi.faqs.roi.question",
        answerKey: "services.bi.faqs.roi.answer"
      },
      {
        questionKey: "services.bi.faqs.adoption.question",
        answerKey: "services.bi.faqs.adoption.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.bi.caseStudies.retail.title",
        descriptionKey: "services.bi.caseStudies.retail.description",
        resultKeys: [
          "services.bi.caseStudies.retail.results.insights",
          "services.bi.caseStudies.retail.results.efficiency",
          "services.bi.caseStudies.retail.results.revenue",
          "services.bi.caseStudies.retail.results.adoption"
        ]
      },
      {
        titleKey: "services.bi.caseStudies.finance.title",
        descriptionKey: "services.bi.caseStudies.finance.description",
        resultKeys: [
          "services.bi.caseStudies.finance.results.visibility",
          "services.bi.caseStudies.finance.results.decisions",
          "services.bi.caseStudies.finance.results.efficiency",
          "services.bi.caseStudies.finance.results.compliance"
        ]
      }
    ]
  },
  
  "15": {
    id: "15",
    processKeys: [
      "services.erp.process.assessment",
      "services.erp.process.planning",
      "services.erp.process.design",
      "services.erp.process.development",
      "services.erp.process.testing",
      "services.erp.process.deployment",
      "services.erp.process.support"
    ],
    benefitsKeys: [
      "services.erp.benefits.integration",
      "services.erp.benefits.efficiency",
      "services.erp.benefits.visibility",
      "services.erp.benefits.decisions",
      "services.erp.benefits.scalability",
      "services.erp.benefits.compliance"
    ],
    technologiesKeys: [
      "services.erp.technologies.sap",
      "services.erp.technologies.oracle",
      "services.erp.technologies.microsoft",
      "services.erp.technologies.netsuite",
      "services.erp.technologies.odoo",
      "services.erp.technologies.sage",
      "services.erp.technologies.infor"
    ],
    pricing: [
      {
        nameKey: "services.erp.pricing.assessment.name",
        priceKey: "services.erp.pricing.assessment.price",
        featureKeys: [
          "services.erp.pricing.assessment.features.requirements",
          "services.erp.pricing.assessment.features.process",
          "services.erp.pricing.assessment.features.selection",
          "services.erp.pricing.assessment.features.roadmap",
          "services.erp.pricing.assessment.features.cost",
          "services.erp.pricing.assessment.features.presentation"
        ]
      },
      {
        nameKey: "services.erp.pricing.implementation.name",
        priceKey: "services.erp.pricing.implementation.price",
        featureKeys: [
          "services.erp.pricing.implementation.features.configuration",
          "services.erp.pricing.implementation.features.customization",
          "services.erp.pricing.implementation.features.integration",
          "services.erp.pricing.implementation.features.migration",
          "services.erp.pricing.implementation.features.testing",
          "services.erp.pricing.implementation.features.training",
          "services.erp.pricing.implementation.features.support"
        ]
      },
      {
        nameKey: "services.erp.pricing.enterprise.name",
        priceKey: "services.erp.pricing.enterprise.price",
        featureKeys: [
          "services.erp.pricing.enterprise.features.transformation",
          "services.erp.pricing.enterprise.features.integration",
          "services.erp.pricing.enterprise.features.customization",
          "services.erp.pricing.enterprise.features.change",
          "services.erp.pricing.enterprise.features.governance",
          "services.erp.pricing.enterprise.features.optimization",
          "services.erp.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.erp.faqs.system.question",
        answerKey: "services.erp.faqs.system.answer"
      },
      {
        questionKey: "services.erp.faqs.implementation.question",
        answerKey: "services.erp.faqs.implementation.answer"
      },
      {
        questionKey: "services.erp.faqs.migration.question",
        answerKey: "services.erp.faqs.migration.answer"
      },
      {
        questionKey: "services.erp.faqs.customization.question",
        answerKey: "services.erp.faqs.customization.answer"
      },
      {
        questionKey: "services.erp.faqs.roi.question",
        answerKey: "services.erp.faqs.roi.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.erp.caseStudies.manufacturing.title",
        descriptionKey: "services.erp.caseStudies.manufacturing.description",
        resultKeys: [
          "services.erp.caseStudies.manufacturing.results.efficiency",
          "services.erp.caseStudies.manufacturing.results.visibility",
          "services.erp.caseStudies.manufacturing.results.inventory",
          "services.erp.caseStudies.manufacturing.results.costs"
        ]
      },
      {
        titleKey: "services.erp.caseStudies.distribution.title",
        descriptionKey: "services.erp.caseStudies.distribution.description",
        resultKeys: [
          "services.erp.caseStudies.distribution.results.operations",
          "services.erp.caseStudies.distribution.results.fulfillment",
          "services.erp.caseStudies.distribution.results.accuracy",
          "services.erp.caseStudies.distribution.results.scalability"
        ]
      }
    ]
  },
  
  "16": {
    id: "16",
    processKeys: [
      "services.crm.process.assessment",
      "services.crm.process.strategy",
      "services.crm.process.selection",
      "services.crm.process.implementation",
      "services.crm.process.integration",
      "services.crm.process.training",
      "services.crm.process.optimization"
    ],
    benefitsKeys: [
      "services.crm.benefits.relationships",
      "services.crm.benefits.sales",
      "services.crm.benefits.service",
      "services.crm.benefits.insights",
      "services.crm.benefits.efficiency",
      "services.crm.benefits.collaboration"
    ],
    technologiesKeys: [
      "services.crm.technologies.salesforce",
      "services.crm.technologies.dynamics",
      "services.crm.technologies.hubspot",
      "services.crm.technologies.zoho",
      "services.crm.technologies.pipedrive",
      "services.crm.technologies.sugarcrm",
      "services.crm.technologies.freshsales"
    ],
    pricing: [
      {
        nameKey: "services.crm.pricing.quickstart.name",
        priceKey: "services.crm.pricing.quickstart.price",
        featureKeys: [
          "services.crm.pricing.quickstart.features.setup",
          "services.crm.pricing.quickstart.features.migration",
          "services.crm.pricing.quickstart.features.configuration",
          "services.crm.pricing.quickstart.features.training",
          "services.crm.pricing.quickstart.features.templates",
          "services.crm.pricing.quickstart.features.support"
        ]
      },
      {
        nameKey: "services.crm.pricing.professional.name",
        priceKey: "services.crm.pricing.professional.price",
        featureKeys: [
          "services.crm.pricing.professional.features.strategy",
          "services.crm.pricing.professional.features.implementation",
          "services.crm.pricing.professional.features.customization",
          "services.crm.pricing.professional.features.integration",
          "services.crm.pricing.professional.features.automation",
          "services.crm.pricing.professional.features.training",
          "services.crm.pricing.professional.features.support"
        ]
      },
      {
        nameKey: "services.crm.pricing.enterprise.name",
        priceKey: "services.crm.pricing.enterprise.price",
        featureKeys: [
          "services.crm.pricing.enterprise.features.transformation",
          "services.crm.pricing.enterprise.features.implementation",
          "services.crm.pricing.enterprise.features.integration",
          "services.crm.pricing.enterprise.features.customization",
          "services.crm.pricing.enterprise.features.analytics",
          "services.crm.pricing.enterprise.features.change",
          "services.crm.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.crm.faqs.platform.question",
        answerKey: "services.crm.faqs.platform.answer"
      },
      {
        questionKey: "services.crm.faqs.implementation.question",
        answerKey: "services.crm.faqs.implementation.answer"
      },
      {
        questionKey: "services.crm.faqs.migration.question",
        answerKey: "services.crm.faqs.migration.answer"
      },
      {
        questionKey: "services.crm.faqs.adoption.question",
        answerKey: "services.crm.faqs.adoption.answer"
      },
      {
        questionKey: "services.crm.faqs.roi.question",
        answerKey: "services.crm.faqs.roi.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.crm.caseStudies.sales.title",
        descriptionKey: "services.crm.caseStudies.sales.description",
        resultKeys: [
          "services.crm.caseStudies.sales.results.pipeline",
          "services.crm.caseStudies.sales.results.conversion",
          "services.crm.caseStudies.sales.results.cycle",
          "services.crm.caseStudies.sales.results.revenue"
        ]
      },
      {
        titleKey: "services.crm.caseStudies.service.title",
        descriptionKey: "services.crm.caseStudies.service.description",
        resultKeys: [
          "services.crm.caseStudies.service.results.resolution",
          "services.crm.caseStudies.service.results.satisfaction",
          "services.crm.caseStudies.service.results.retention",
          "services.crm.caseStudies.service.results.efficiency"
        ]
      }
    ]
  },
  
  "17": {
    id: "17",
    processKeys: [
      "services.pm.process.assessment",
      "services.pm.process.planning",
      "services.pm.process.setup",
      "services.pm.process.implementation",
      "services.pm.process.training",
      "services.pm.process.transition",
      "services.pm.process.support"
    ],
    benefitsKeys: [
      "services.pm.benefits.delivery",
      "services.pm.benefits.visibility",
      "services.pm.benefits.efficiency",
      "services.pm.benefits.collaboration",
      "services.pm.benefits.quality",
      "services.pm.benefits.decisions"
    ],
    technologiesKeys: [
      "services.pm.technologies.jira",
      "services.pm.technologies.asana",
      "services.pm.technologies.monday",
      "services.pm.technologies.clickup",
      "services.pm.technologies.smartsheet",
      "services.pm.technologies.microsoft",
      "services.pm.technologies.trello"
    ],
    pricing: [
      {
        nameKey: "services.pm.pricing.quickstart.name",
        priceKey: "services.pm.pricing.quickstart.price",
        featureKeys: [
          "services.pm.pricing.quickstart.features.setup",
          "services.pm.pricing.quickstart.features.templates",
          "services.pm.pricing.quickstart.features.workflows",
          "services.pm.pricing.quickstart.features.training",
          "services.pm.pricing.quickstart.features.documentation",
          "services.pm.pricing.quickstart.features.support"
        ]
      },
      {
        nameKey: "services.pm.pricing.professional.name",
        priceKey: "services.pm.pricing.professional.price",
        featureKeys: [
          "services.pm.pricing.professional.features.assessment",
          "services.pm.pricing.professional.features.implementation",
          "services.pm.pricing.professional.features.customization",
          "services.pm.pricing.professional.features.integration",
          "services.pm.pricing.professional.features.automation",
          "services.pm.pricing.professional.features.training",
          "services.pm.pricing.professional.features.support"
        ]
      },
      {
        nameKey: "services.pm.pricing.enterprise.name",
        priceKey: "services.pm.pricing.enterprise.price",
        featureKeys: [
          "services.pm.pricing.enterprise.features.transformation",
          "services.pm.pricing.enterprise.features.methodology",
          "services.pm.pricing.enterprise.features.integration",
          "services.pm.pricing.enterprise.features.governance",
          "services.pm.pricing.enterprise.features.change",
          "services.pm.pricing.enterprise.features.coaching",
          "services.pm.pricing.enterprise.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.pm.faqs.tool.question",
        answerKey: "services.pm.faqs.tool.answer"
      },
      {
        questionKey: "services.pm.faqs.methodology.question",
        answerKey: "services.pm.faqs.methodology.answer"
      },
      {
        questionKey: "services.pm.faqs.implementation.question",
        answerKey: "services.pm.faqs.implementation.answer"
      },
      {
        questionKey: "services.pm.faqs.adoption.question",
        answerKey: "services.pm.faqs.adoption.answer"
      },
      {
        questionKey: "services.pm.faqs.roi.question",
        answerKey: "services.pm.faqs.roi.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.pm.caseStudies.agile.title",
        descriptionKey: "services.pm.caseStudies.agile.description",
        resultKeys: [
          "services.pm.caseStudies.agile.results.delivery",
          "services.pm.caseStudies.agile.results.quality",
          "services.pm.caseStudies.agile.results.visibility",
          "services.pm.caseStudies.agile.results.satisfaction"
        ]
      },
      {
        titleKey: "services.pm.caseStudies.pmo.title",
        descriptionKey: "services.pm.caseStudies.pmo.description",
        resultKeys: [
          "services.pm.caseStudies.pmo.results.governance",
          "services.pm.caseStudies.pmo.results.success",
          "services.pm.caseStudies.pmo.results.resources",
          "services.pm.caseStudies.pmo.results.alignment"
        ]
      }
    ]
  },
  
  "18": {
    id: "18",
    processKeys: [
      "services.infrastructure.process.assessment",
      "services.infrastructure.process.planning",
      "services.infrastructure.process.design",
      "services.infrastructure.process.implementation",
      "services.infrastructure.process.migration",
      "services.infrastructure.process.testing",
      "services.infrastructure.process.support"
    ],
    benefitsKeys: [
      "services.infrastructure.benefits.reliability",
      "services.infrastructure.benefits.performance",
      "services.infrastructure.benefits.scalability",
      "services.infrastructure.benefits.security",
      "services.infrastructure.benefits.costs",
      "services.infrastructure.benefits.agility"
    ],
    technologiesKeys: [
      "services.infrastructure.technologies.cloud",
      "services.infrastructure.technologies.virtualization",
      "services.infrastructure.technologies.networking",
      "services.infrastructure.technologies.storage",
      "services.infrastructure.technologies.servers",
      "services.infrastructure.technologies.security",
      "services.infrastructure.technologies.automation"
    ],
    pricing: [
      {
        nameKey: "services.infrastructure.pricing.assessment.name",
        priceKey: "services.infrastructure.pricing.assessment.price",
        featureKeys: [
          "services.infrastructure.pricing.assessment.features.audit",
          "services.infrastructure.pricing.assessment.features.analysis",
          "services.infrastructure.pricing.assessment.features.gaps",
          "services.infrastructure.pricing.assessment.features.recommendations",
          "services.infrastructure.pricing.assessment.features.roadmap",
          "services.infrastructure.pricing.assessment.features.presentation"
        ]
      },
      {
        nameKey: "services.infrastructure.pricing.implementation.name",
        priceKey: "services.infrastructure.pricing.implementation.price",
        featureKeys: [
          "services.infrastructure.pricing.implementation.features.design",
          "services.infrastructure.pricing.implementation.features.deployment",
          "services.infrastructure.pricing.implementation.features.migration",
          "services.infrastructure.pricing.implementation.features.configuration",
          "services.infrastructure.pricing.implementation.features.testing",
          "services.infrastructure.pricing.implementation.features.documentation",
          "services.infrastructure.pricing.implementation.features.support"
        ]
      },
      {
        nameKey: "services.infrastructure.pricing.managed.name",
        priceKey: "services.infrastructure.pricing.managed.price",
        featureKeys: [
          "services.infrastructure.pricing.managed.features.monitoring",
          "services.infrastructure.pricing.managed.features.management",
          "services.infrastructure.pricing.managed.features.maintenance",
          "services.infrastructure.pricing.managed.features.security",
          "services.infrastructure.pricing.managed.features.support",
          "services.infrastructure.pricing.managed.features.reporting",
          "services.infrastructure.pricing.managed.features.optimization"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.infrastructure.faqs.cloud.question",
        answerKey: "services.infrastructure.faqs.cloud.answer"
      },
      {
        questionKey: "services.infrastructure.faqs.hybrid.question",
        answerKey: "services.infrastructure.faqs.hybrid.answer"
      },
      {
        questionKey: "services.infrastructure.faqs.security.question",
        answerKey: "services.infrastructure.faqs.security.answer"
      },
      {
        questionKey: "services.infrastructure.faqs.migration.question",
        answerKey: "services.infrastructure.faqs.migration.answer"
      },
      {
        questionKey: "services.infrastructure.faqs.costs.question",
        answerKey: "services.infrastructure.faqs.costs.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.infrastructure.caseStudies.cloud.title",
        descriptionKey: "services.infrastructure.caseStudies.cloud.description",
        resultKeys: [
          "services.infrastructure.caseStudies.cloud.results.performance",
          "services.infrastructure.caseStudies.cloud.results.costs",
          "services.infrastructure.caseStudies.cloud.results.scalability",
          "services.infrastructure.caseStudies.cloud.results.agility"
        ]
      },
      {
        titleKey: "services.infrastructure.caseStudies.network.title",
        descriptionKey: "services.infrastructure.caseStudies.network.description",
        resultKeys: [
          "services.infrastructure.caseStudies.network.results.reliability",
          "services.infrastructure.caseStudies.network.results.performance",
          "services.infrastructure.caseStudies.network.results.security",
          "services.infrastructure.caseStudies.network.results.management"
        ]
      }
    ]
  },
  
  "19": {
    id: "19",
    processKeys: [
      "services.cybersecurity.process.assessment",
      "services.cybersecurity.process.planning",
      "services.cybersecurity.process.implementation",
      "services.cybersecurity.process.testing",
      "services.cybersecurity.process.monitoring",
      "services.cybersecurity.process.training",
      "services.cybersecurity.process.response"
    ],
    benefitsKeys: [
      "services.cybersecurity.benefits.protection",
      "services.cybersecurity.benefits.compliance",
      "services.cybersecurity.benefits.detection",
      "services.cybersecurity.benefits.response",
      "services.cybersecurity.benefits.trust",
      "services.cybersecurity.benefits.continuity"
    ],
    technologiesKeys: [
      "services.cybersecurity.technologies.endpoint",
      "services.cybersecurity.technologies.network",
      "services.cybersecurity.technologies.identity",
      "services.cybersecurity.technologies.siem",
      "services.cybersecurity.technologies.encryption",
      "services.cybersecurity.technologies.cloud",
      "services.cybersecurity.technologies.threat"
    ],
    pricing: [
      {
        nameKey: "services.cybersecurity.pricing.assessment.name",
        priceKey: "services.cybersecurity.pricing.assessment.price",
        featureKeys: [
          "services.cybersecurity.pricing.assessment.features.audit",
          "services.cybersecurity.pricing.assessment.features.vulnerability",
          "services.cybersecurity.pricing.assessment.features.compliance",
          "services.cybersecurity.pricing.assessment.features.risk",
          "services.cybersecurity.pricing.assessment.features.recommendations",
          "services.cybersecurity.pricing.assessment.features.report"
        ]
      },
      {
        nameKey: "services.cybersecurity.pricing.implementation.name",
        priceKey: "services.cybersecurity.pricing.implementation.price",
        featureKeys: [
          "services.cybersecurity.pricing.implementation.features.strategy",
          "services.cybersecurity.pricing.implementation.features.architecture",
          "services.cybersecurity.pricing.implementation.features.deployment",
          "services.cybersecurity.pricing.implementation.features.configuration",
          "services.cybersecurity.pricing.implementation.features.testing",
          "services.cybersecurity.pricing.implementation.features.documentation",
          "services.cybersecurity.pricing.implementation.features.training"
        ]
      },
      {
        nameKey: "services.cybersecurity.pricing.managed.name",
        priceKey: "services.cybersecurity.pricing.managed.price",
        featureKeys: [
          "services.cybersecurity.pricing.managed.features.monitoring",
          "services.cybersecurity.pricing.managed.features.detection",
          "services.cybersecurity.pricing.managed.features.response",
          "services.cybersecurity.pricing.managed.features.updates",
          "services.cybersecurity.pricing.managed.features.compliance",
          "services.cybersecurity.pricing.managed.features.reporting",
          "services.cybersecurity.pricing.managed.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.cybersecurity.faqs.threats.question",
        answerKey: "services.cybersecurity.faqs.threats.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.compliance.question",
        answerKey: "services.cybersecurity.faqs.compliance.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.breach.question",
        answerKey: "services.cybersecurity.faqs.breach.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.remote.question",
        answerKey: "services.cybersecurity.faqs.remote.answer"
      },
      {
        questionKey: "services.cybersecurity.faqs.budget.question",
        answerKey: "services.cybersecurity.faqs.budget.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.cybersecurity.caseStudies.financial.title",
        descriptionKey: "services.cybersecurity.caseStudies.financial.description",
        resultKeys: [
          "services.cybersecurity.caseStudies.financial.results.protection",
          "services.cybersecurity.caseStudies.financial.results.compliance",
          "services.cybersecurity.caseStudies.financial.results.detection",
          "services.cybersecurity.caseStudies.financial.results.confidence"
        ]
      },
      {
        titleKey: "services.cybersecurity.caseStudies.healthcare.title",
        descriptionKey: "services.cybersecurity.caseStudies.healthcare.description",
        resultKeys: [
          "services.cybersecurity.caseStudies.healthcare.results.protection",
          "services.cybersecurity.caseStudies.healthcare.results.compliance",
          "services.cybersecurity.caseStudies.healthcare.results.incidents",
          "services.cybersecurity.caseStudies.healthcare.results.efficiency"
        ]
      }
    ]
  },
  
  "20": {
    id: "20",
    processKeys: [
      "services.digitalTransformation.process.assessment",
      "services.digitalTransformation.process.strategy",
      "services.digitalTransformation.process.roadmap",
      "services.digitalTransformation.process.implementation",
      "services.digitalTransformation.process.change",
      "services.digitalTransformation.process.adoption",
      "services.digitalTransformation.process.optimization"
    ],
    benefitsKeys: [
      "services.digitalTransformation.benefits.agility",
      "services.digitalTransformation.benefits.efficiency",
      "services.digitalTransformation.benefits.experience",
      "services.digitalTransformation.benefits.innovation",
      "services.digitalTransformation.benefits.data",
      "services.digitalTransformation.benefits.resilience"
    ],
    technologiesKeys: [
      "services.digitalTransformation.technologies.cloud",
      "services.digitalTransformation.technologies.data",
      "services.digitalTransformation.technologies.automation",
      "services.digitalTransformation.technologies.ai",
      "services.digitalTransformation.technologies.experience",
      "services.digitalTransformation.technologies.integration",
      "services.digitalTransformation.technologies.security"
    ],
    pricing: [
      {
        nameKey: "services.digitalTransformation.pricing.assessment.name",
        priceKey: "services.digitalTransformation.pricing.assessment.price",
        featureKeys: [
          "services.digitalTransformation.pricing.assessment.features.maturity",
          "services.digitalTransformation.pricing.assessment.features.analysis",
          "services.digitalTransformation.pricing.assessment.features.opportunities",
          "services.digitalTransformation.pricing.assessment.features.benchmarking",
          "services.digitalTransformation.pricing.assessment.features.recommendations",
          "services.digitalTransformation.pricing.assessment.features.presentation"
        ]
      },
      {
        nameKey: "services.digitalTransformation.pricing.strategy.name",
        priceKey: "services.digitalTransformation.pricing.strategy.price",
        featureKeys: [
          "services.digitalTransformation.pricing.strategy.features.vision",
          "services.digitalTransformation.pricing.strategy.features.roadmap",
          "services.digitalTransformation.pricing.strategy.features.architecture",
          "services.digitalTransformation.pricing.strategy.features.governance",
          "services.digitalTransformation.pricing.strategy.features.prioritization",
          "services.digitalTransformation.pricing.strategy.features.planning"
        ]
      },
      {
        nameKey: "services.digitalTransformation.pricing.implementation.name",
        priceKey: "services.digitalTransformation.pricing.implementation.price",
        featureKeys: [
          "services.digitalTransformation.pricing.implementation.features.execution",
          "services.digitalTransformation.pricing.implementation.features.solutions",
          "services.digitalTransformation.pricing.implementation.features.integration",
          "services.digitalTransformation.pricing.implementation.features.change",
          "services.digitalTransformation.pricing.implementation.features.training",
          "services.digitalTransformation.pricing.implementation.features.measurement",
          "services.digitalTransformation.pricing.implementation.features.support"
        ]
      }
    ],
    faqs: [
      {
        questionKey: "services.digitalTransformation.faqs.meaning.question",
        answerKey: "services.digitalTransformation.faqs.meaning.answer"
      },
      {
        questionKey: "services.digitalTransformation.faqs.approach.question",
        answerKey: "services.digitalTransformation.faqs.approach.answer"
      },
      {
        questionKey: "services.digitalTransformation.faqs.challenges.question",
        answerKey: "services.digitalTransformation.faqs.challenges.answer"
      },
      {
        questionKey: "services.digitalTransformation.faqs.metrics.question",
        answerKey: "services.digitalTransformation.faqs.metrics.answer"
      },
      {
        questionKey: "services.digitalTransformation.faqs.timeline.question",
        answerKey: "services.digitalTransformation.faqs.timeline.answer"
      }
    ],
    caseStudies: [
      {
        titleKey: "services.digitalTransformation.caseStudies.retail.title",
        descriptionKey: "services.digitalTransformation.caseStudies.retail.description",
        resultKeys: [
          "services.digitalTransformation.caseStudies.retail.results.revenue",
          "services.digitalTransformation.caseStudies.retail.results.experience",
          "services.digitalTransformation.caseStudies.retail.results.efficiency",
          "services.digitalTransformation.caseStudies.retail.results.agility"
        ]
      },
      {
        titleKey: "services.digitalTransformation.caseStudies.manufacturing.title",
        descriptionKey: "services.digitalTransformation.caseStudies.manufacturing.description",
        resultKeys: [
          "services.digitalTransformation.caseStudies.manufacturing.results.productivity",
          "services.digitalTransformation.caseStudies.manufacturing.results.quality",
          "services.digitalTransformation.caseStudies.manufacturing.results.costs",
          "services.digitalTransformation.caseStudies.manufacturing.results.innovation"
        ]
      }
    ]
  },
  
  // ... rest of the services ...
};

export default serviceDetails; 