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
  },
  
  linux: {
    id: "linux",
    serviceKey: "linux",
    processSteps: [
      "assessment",
      "planning",
      "implementation",
      "security",
      "monitoring",
      "maintenance"
    ],
    benefits: [
      "reliability",
      "security",
      "performance",
      "cost",
      "expertise"
    ],
    technologies: [
      "ubuntu",
      "debian",
      "centos",
      "nginx",
      "apache",
      "docker",
      "kubernetes",
      "ansible",
      "terraform",
      "prometheus"
    ],
    pricingTiers: [
      {
        tier: "basic",
        features: [
          "setup",
          "security",
          "monitoring",
          "updates",
          "backup",
          "support"
        ]
      },
      {
        tier: "professional",
        features: [
          "setup",
          "security",
          "monitoring",
          "updates",
          "backup",
          "optimization",
          "support"
        ]
      },
      {
        tier: "enterprise",
        features: [
          "setup",
          "security",
          "monitoring",
          "updates",
          "backup",
          "optimization",
          "scaling",
          "support",
          "audit",
          "consulting"
        ]
      }
    ],
    faqIds: [
      "whatIs",
      "whyManaged",
      "security",
      "monitoring",
      "disaster"
    ],
    caseStudyIds: [
      "ecommerce",
      "migration"
    ]
  },
  
  opensource: {
    id: "opensource",
    serviceKey: "opensource",
    processSteps: [
      "assessment",
      "selection",
      "customization",
      "deployment",
      "training",
      "maintenance"
    ],
    benefits: [
      "cost",
      "flexibility",
      "customization",
      "security",
      "community"
    ],
    technologies: [
      "wordpress",
      "drupal",
      "moodle",
      "nextcloud",
      "odoo",
      "gitlab",
      "jitsi",
      "matomo",
      "grafana",
      "elasticsearch"
    ],
    pricingTiers: [
      {
        tier: "basic",
        features: [
          "installation",
          "configuration",
          "branding",
          "training",
          "support",
          "updates"
        ]
      },
      {
        tier: "professional",
        features: [
          "installation",
          "configuration",
          "customization",
          "integration",
          "migration",
          "training",
          "support",
          "updates"
        ]
      },
      {
        tier: "enterprise",
        features: [
          "installation",
          "configuration",
          "customization",
          "integration",
          "migration",
          "security",
          "training",
          "support",
          "updates",
          "monitoring"
        ]
      }
    ],
    faqIds: [
      "whatIs",
      "whyOpenSource",
      "security",
      "customization",
      "maintenance"
    ],
    caseStudyIds: [
      "intranet",
      "elearning"
    ]
  }
};

export default genericServiceDetails; 