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
  },
  
  nodejs: {
    id: "nodejs",
    serviceKey: "nodejs",
    processSteps: [
      "requirements",
      "architecture",
      "development",
      "testing",
      "deployment",
      "monitoring"
    ],
    benefits: [
      "speed",
      "scalability",
      "performance",
      "ecosystem",
      "community"
    ],
    technologies: [
      "nodejs",
      "deno",
      "bun",
      "express",
      "fastify",
      "nest",
      "typescript",
      "mongodb",
      "postgresql"
    ],
    pricingTiers: [
      {
        tier: "basic",
        features: [
          "coreFeatures",
          "basicDatabase",
          "authentication",
          "documentation",
          "deployment"
        ]
      },
      {
        tier: "professional",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "microservices",
          "deployment",
          "testing",
          "monitoring"
        ]
      },
      {
        tier: "enterprise",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "microservices",
          "deployment",
          "testing",
          "monitoring",
          "scaling",
          "support",
          "training"
        ]
      }
    ],
    faqIds: [
      "whatIs",
      "whyUse",
      "differences",
      "howLong",
      "cost"
    ],
    caseStudyIds: [
      "realtime",
      "microservices"
    ]
  },
  
  golang: {
    id: "golang",
    serviceKey: "golang",
    processSteps: [
      "requirements",
      "design",
      "development",
      "testing",
      "deployment",
      "monitoring"
    ],
    benefits: [
      "performance",
      "reliability",
      "scalability",
      "maintenance",
      "resources"
    ],
    technologies: [
      "golang",
      "gin",
      "echo",
      "grpc",
      "docker",
      "kubernetes",
      "postgresql",
      "mongodb",
      "redis"
    ],
    pricingTiers: [
      {
        tier: "basic",
        features: [
          "coreFeatures",
          "basicDatabase",
          "authentication",
          "documentation",
          "deployment"
        ]
      },
      {
        tier: "professional",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "microservices",
          "deployment",
          "testing",
          "monitoring"
        ]
      },
      {
        tier: "enterprise",
        features: [
          "coreFeatures",
          "advancedDatabase",
          "authentication",
          "microservices",
          "deployment",
          "testing",
          "monitoring",
          "scaling",
          "support",
          "optimization"
        ]
      }
    ],
    faqIds: [
      "whatIs",
      "whyUse",
      "bestFor",
      "howLong",
      "cost"
    ],
    caseStudyIds: [
      "highLoad",
      "dataProcessing"
    ]
  }
};

export default genericServiceDetails; 