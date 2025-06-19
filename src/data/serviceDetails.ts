export interface ServiceDetail {
  id: string;
  process: string[];
  benefits: string[];
  technologies: string[];
  pricing: {
    name: string;
    price: string;
    features: string[];
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  caseStudies: {
    title: string;
    description: string;
    results: string[];
  }[];
}

export type ServiceDetailsMap = {
  [key: string]: ServiceDetail;
};

const serviceDetails: ServiceDetailsMap = {
  "1": {
    id: "1",
    process: [
      "Discovery & Requirements Analysis",
      "UI/UX Design & Wireframing",
      "Frontend Development",
      "Backend Development",
      "Testing & Quality Assurance",
      "Deployment & Launch",
      "Maintenance & Support"
    ],
    benefits: [
      "Custom solutions tailored to your specific business needs",
      "Responsive design that works on all devices",
      "Scalable architecture to grow with your business",
      "SEO-friendly code structure for better visibility",
      "Performance optimization for faster loading times",
      "Secure development practices to protect your data"
    ],
    technologies: [
      "React.js / Next.js",
      "Angular / Vue.js",
      "Node.js / Express",
      "Django / Flask / Laravel",
      "PostgreSQL / MongoDB / MySQL",
      "AWS / Azure / Google Cloud",
      "GraphQL / RESTful APIs"
    ],
    pricing: [
      {
        name: "Basic Website",
        price: "$3,000 - $8,000",
        features: [
          "5-10 pages",
          "Responsive design",
          "Basic SEO setup",
          "Content management system",
          "Contact form",
          "3 months support"
        ]
      },
      {
        name: "Advanced Web Application",
        price: "$8,000 - $25,000",
        features: [
          "Custom functionality",
          "User authentication",
          "Database integration",
          "Third-party API integration",
          "Admin dashboard",
          "Advanced analytics",
          "6 months support"
        ]
      },
      {
        name: "Enterprise Solution",
        price: "$25,000+",
        features: [
          "Complex business logic",
          "Custom API development",
          "High-performance architecture",
          "Advanced security features",
          "Scalable infrastructure",
          "Multiple integrations",
          "12 months support & maintenance"
        ]
      }
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer: "The timeline varies based on complexity. A basic website can be completed in 4-6 weeks, while complex web applications may take 3-6 months. We'll provide a detailed timeline during the discovery phase."
      },
      {
        question: "Will my website be mobile-friendly?",
        answer: "Absolutely! We design all websites with a mobile-first approach, ensuring they look and function perfectly on all devices including smartphones, tablets, and desktops."
      },
      {
        question: "Can you help with website maintenance after launch?",
        answer: "Yes, we offer various maintenance packages to keep your website secure, up-to-date, and performing optimally. This includes regular updates, security patches, performance monitoring, and content updates."
      },
      {
        question: "Do you provide hosting services?",
        answer: "While we don't provide hosting directly, we can recommend reliable hosting providers based on your needs and help set up your website on your chosen hosting platform."
      },
      {
        question: "Can you redesign my existing website?",
        answer: "Yes, we specialize in website redesigns. We'll analyze your current website, identify improvement areas, and create a modern, effective design while preserving or enhancing your SEO value."
      }
    ],
    caseStudies: [
      {
        title: "E-commerce Platform Redesign",
        description: "Redesigned and rebuilt an outdated e-commerce platform for a retail client, improving the shopping experience and modernizing the technology stack.",
        results: [
          "43% increase in conversion rate",
          "65% improvement in page load speed",
          "27% reduction in cart abandonment",
          "Mobile traffic increased by 58%"
        ]
      },
      {
        title: "SaaS Application Development",
        description: "Developed a cloud-based SaaS application for project management with real-time collaboration features and comprehensive reporting.",
        results: [
          "Acquired 10,000+ users within first 6 months",
          "Achieved 99.9% uptime",
          "Processed over 1 million tasks monthly",
          "Reduced project completion time by 35% for users"
        ]
      }
    ]
  },
  
  "2": {
    id: "2",
    process: [
      "Discovery & Strategy",
      "UI/UX Design",
      "App Architecture Planning",
      "Development & Coding",
      "Quality Assurance Testing",
      "App Store Submission",
      "Post-Launch Support"
    ],
    benefits: [
      "Reach users on their preferred mobile platforms",
      "Create engaging user experiences with native features",
      "Develop once, deploy on multiple platforms (for cross-platform apps)",
      "Offline functionality for better user experience",
      "Push notifications to increase user engagement",
      "Integration with device hardware for enhanced functionality"
    ],
    technologies: [
      "iOS (Swift, SwiftUI)",
      "Android (Kotlin, Java)",
      "React Native",
      "Flutter",
      "Firebase",
      "AWS Amplify / AppSync",
      "Native device APIs"
    ],
    pricing: [
      {
        name: "Basic App",
        price: "$10,000 - $25,000",
        features: [
          "Single platform (iOS or Android)",
          "Basic UI/UX design",
          "3-5 core screens",
          "Basic functionality",
          "Standard authentication",
          "3 months support"
        ]
      },
      {
        name: "Professional App",
        price: "$25,000 - $75,000",
        features: [
          "Multi-platform (iOS and Android)",
          "Custom UI/UX design",
          "5-10 screens",
          "Advanced functionality",
          "Third-party integrations",
          "Push notifications",
          "6 months support"
        ]
      },
      {
        name: "Enterprise App",
        price: "$75,000+",
        features: [
          "Multi-platform with optimized experience",
          "Premium UI/UX design",
          "Complex functionality",
          "Multiple integrations",
          "Advanced security features",
          "Analytics and reporting",
          "Offline functionality",
          "12 months support & updates"
        ]
      }
    ],
    faqs: [
      {
        question: "Should I build a native app or a cross-platform app?",
        answer: "It depends on your requirements. Native apps offer the best performance and access to all platform features but require separate development for iOS and Android. Cross-platform solutions like React Native or Flutter allow you to maintain a single codebase for both platforms, reducing development time and cost, with only minor compromises in performance for most applications."
      },
      {
        question: "How long does it take to develop a mobile app?",
        answer: "A simple app typically takes 2-3 months, medium complexity apps take 3-6 months, and complex apps can take 6+ months. The timeline includes design, development, testing, and deployment phases."
      },
      {
        question: "Can you help with app store submission?",
        answer: "Yes, we handle the entire app store submission process for both Apple App Store and Google Play Store, including preparing all required assets, descriptions, and ensuring compliance with store guidelines."
      },
      {
        question: "Do you provide app maintenance services?",
        answer: "Yes, we offer ongoing maintenance packages to keep your app updated with the latest OS versions, fix bugs, implement security patches, and add new features as needed."
      },
      {
        question: "Can you update my existing app?",
        answer: "Yes, we can update, redesign, or add features to your existing mobile app. We'll start by reviewing your current codebase to determine the best approach for implementing the desired changes."
      }
    ],
    caseStudies: [
      {
        title: "Fitness Tracking App",
        description: "Developed a comprehensive fitness tracking app with workout plans, progress tracking, social features, and wearable device integration.",
        results: [
          "Over 500,000 downloads across iOS and Android",
          "4.8/5 average rating on app stores",
          "85% user retention rate after 3 months",
          "Featured in Apple's 'Apps We Love' collection"
        ]
      },
      {
        title: "On-Demand Service Platform",
        description: "Built a two-sided marketplace app connecting service providers with customers, featuring real-time tracking, secure payments, and rating system.",
        results: [
          "Expanded to 12 major cities within first year",
          "Processed over 50,000 service bookings monthly",
          "Reduced service dispatch time by 65%",
          "Achieved 92% customer satisfaction rating"
        ]
      }
    ]
  },
  
  "3": {
    id: "3",
    process: [
      "User Research & Analysis",
      "Information Architecture",
      "Wireframing",
      "Prototyping",
      "Visual Design",
      "Usability Testing",
      "Design Implementation Support"
    ],
    benefits: [
      "Improved user satisfaction and engagement",
      "Higher conversion rates and reduced bounce rates",
      "Consistent brand experience across all touchpoints",
      "Reduced development costs by identifying issues early",
      "Accessible design for all users including those with disabilities",
      "Data-driven design decisions based on user research"
    ],
    technologies: [
      "Figma / Adobe XD",
      "Sketch",
      "InVision / Marvel",
      "Adobe Creative Suite",
      "Principle / Framer",
      "Maze / UserTesting",
      "Zeplin / Abstract"
    ],
    pricing: [
      {
        name: "UI Audit & Recommendations",
        price: "$1,500 - $3,000",
        features: [
          "Heuristic evaluation",
          "UX audit report",
          "Prioritized recommendations",
          "Quick wins identification",
          "One revision round"
        ]
      },
      {
        name: "Standard Design Package",
        price: "$5,000 - $15,000",
        features: [
          "User research",
          "Wireframing",
          "UI design for 5-10 key screens",
          "Interactive prototype",
          "Design system foundation",
          "Two revision rounds"
        ]
      },
      {
        name: "Comprehensive Design Solution",
        price: "$15,000+",
        features: [
          "In-depth user research",
          "Complete information architecture",
          "Full user flow design",
          "Comprehensive UI design",
          "High-fidelity interactive prototype",
          "Complete design system",
          "Usability testing",
          "Developer handoff support"
        ]
      }
    ],
    faqs: [
      {
        question: "What's the difference between UI and UX design?",
        answer: "UX (User Experience) design focuses on the overall feel and functionality of the product, ensuring it's intuitive and meets user needs. UI (User Interface) design focuses on the visual aspects like colors, typography, and layout. While distinct, they work together to create effective digital products."
      },
      {
        question: "How do you approach the design process?",
        answer: "We follow a user-centered design approach that starts with understanding your users through research, creating information architecture and wireframes, developing visual designs, prototyping, testing with real users, and iterating based on feedback."
      },
      {
        question: "Do you create design systems?",
        answer: "Yes, we create comprehensive design systems that include component libraries, style guides, and documentation. This ensures design consistency across your product and makes future development more efficient."
      },
      {
        question: "How do you ensure the designs are implemented correctly?",
        answer: "We provide detailed specifications, assets, and documentation for developers. We can also work directly with your development team during implementation to ensure the design is executed as intended and help resolve any technical challenges."
      },
      {
        question: "Do you conduct user testing?",
        answer: "Yes, we conduct various forms of usability testing including moderated and unmoderated sessions, A/B testing, and preference testing. This helps validate design decisions and identify areas for improvement before full implementation."
      }
    ],
    caseStudies: [
      {
        title: "Banking App Redesign",
        description: "Completely redesigned a major bank's mobile app to improve user experience, simplify complex transactions, and modernize the visual design.",
        results: [
          "42% increase in mobile banking usage",
          "User task completion rate improved from 61% to 94%",
          "Customer satisfaction score increased by 37 points",
          "Support calls related to app usage decreased by 28%"
        ]
      },
      {
        title: "E-learning Platform UX Overhaul",
        description: "Redesigned the user experience for an online learning platform to improve course discovery, engagement, and completion rates.",
        results: [
          "Course completion rates increased by 64%",
          "Average session duration increased by 12 minutes",
          "Student enrollment increased by 31%",
          "Instructor content uploads increased by 47%"
        ]
      }
    ]
  },
  
  "4": {
    id: "4",
    process: [
      "Cloud Assessment & Strategy",
      "Architecture Design",
      "Migration Planning",
      "Implementation & Deployment",
      "Integration & Testing",
      "Optimization",
      "Ongoing Management & Support"
    ],
    benefits: [
      "Reduced infrastructure costs with pay-as-you-go pricing",
      "Improved scalability to handle traffic spikes",
      "Enhanced security with built-in protection services",
      "Increased reliability with distributed systems",
      "Faster time-to-market for new features",
      "Global reach with worldwide data centers"
    ],
    technologies: [
      "Amazon Web Services (AWS)",
      "Microsoft Azure",
      "Google Cloud Platform (GCP)",
      "Kubernetes / Docker",
      "Terraform / CloudFormation",
      "Serverless (Lambda, Azure Functions, Cloud Run)",
      "Cloud Databases (DynamoDB, Cosmos DB, Firestore)"
    ],
    pricing: [
      {
        name: "Cloud Assessment",
        price: "$2,500 - $7,500",
        features: [
          "Current infrastructure evaluation",
          "Cloud readiness assessment",
          "Migration strategy",
          "Cost projection",
          "Security recommendations",
          "Implementation roadmap"
        ]
      },
      {
        name: "Cloud Implementation",
        price: "$10,000 - $30,000",
        features: [
          "Architecture design",
          "Infrastructure as code setup",
          "Migration of existing systems",
          "Security configuration",
          "Basic monitoring setup",
          "Knowledge transfer",
          "30 days post-migration support"
        ]
      },
      {
        name: "Enterprise Cloud Solution",
        price: "$30,000+",
        features: [
          "Complex multi-cloud architecture",
          "High-availability configuration",
          "Disaster recovery planning",
          "Advanced security implementation",
          "CI/CD pipeline integration",
          "Comprehensive monitoring & alerting",
          "Performance optimization",
          "Ongoing managed services available"
        ]
      }
    ],
    faqs: [
      {
        question: "Which cloud provider is best for my business?",
        answer: "The best cloud provider depends on your specific needs. AWS offers the broadest range of services, Azure integrates well with Microsoft products, and GCP excels in data analytics and machine learning. We'll help you evaluate which provider or multi-cloud approach best meets your requirements."
      },
      {
        question: "How long does cloud migration take?",
        answer: "Migration timelines vary based on complexity. Simple applications can be migrated in 1-2 weeks, while large enterprise systems may take 3-6 months. We develop a phased migration plan to minimize disruption to your operations."
      },
      {
        question: "Is cloud computing secure?",
        answer: "Yes, major cloud providers invest billions in security and often provide better protection than on-premises solutions. However, proper configuration is essential. We implement security best practices including encryption, access controls, network security, and compliance measures to ensure your data is protected."
      },
      {
        question: "How can I control cloud costs?",
        answer: "We implement cost optimization strategies including right-sizing resources, using reserved instances, implementing auto-scaling, setting up billing alerts, and regularly reviewing usage patterns. We can also provide ongoing cost management services to ensure you're getting the most value from your cloud investment."
      },
      {
        question: "Can you help with regulatory compliance in the cloud?",
        answer: "Yes, we have experience implementing cloud solutions that comply with various regulations including GDPR, HIPAA, PCI DSS, and SOC 2. We design architectures with compliance in mind and can help with documentation for audits."
      }
    ],
    caseStudies: [
      {
        title: "E-commerce Platform Migration to AWS",
        description: "Migrated a high-traffic e-commerce platform from on-premises infrastructure to AWS, implementing a microservices architecture with auto-scaling capabilities.",
        results: [
          "53% reduction in infrastructure costs",
          "99.99% uptime during peak shopping seasons",
          "70% faster deployment of new features",
          "Successfully handled 10x normal traffic during sales events"
        ]
      },
      {
        title: "Multi-cloud Data Analytics Platform",
        description: "Designed and implemented a multi-cloud solution using AWS for data storage, GCP for machine learning, and Azure for business intelligence tools.",
        results: [
          "Processed 5TB of data daily across platforms",
          "Reduced data processing time from hours to minutes",
          "Enabled real-time analytics for business decisions",
          "Maintained consistent security across all cloud environments"
        ]
      }
    ]
  },
  
  "5": {
    id: "5",
    process: [
      "Assessment & Planning",
      "Infrastructure as Code Implementation",
      "CI/CD Pipeline Setup",
      "Containerization & Orchestration",
      "Monitoring & Logging Configuration",
      "Security Integration",
      "Team Training & Knowledge Transfer"
    ],
    benefits: [
      "Faster and more reliable software delivery",
      "Reduced time-to-market for new features",
      "Improved collaboration between development and operations teams",
      "Increased system stability and uptime",
      "Early detection and resolution of issues",
      "Automated, consistent deployment processes"
    ],
    technologies: [
      "Jenkins / GitLab CI / GitHub Actions",
      "Docker / Kubernetes",
      "Terraform / Ansible / Chef",
      "Prometheus / Grafana",
      "ELK Stack / Datadog",
      "SonarQube / Snyk",
      "Vault / AWS Secrets Manager"
    ],
    pricing: [
      {
        name: "DevOps Assessment",
        price: "$3,000 - $8,000",
        features: [
          "Current process evaluation",
          "Bottleneck identification",
          "Toolchain recommendations",
          "Implementation roadmap",
          "ROI projection",
          "Quick wins identification"
        ]
      },
      {
        name: "DevOps Implementation",
        price: "$15,000 - $40,000",
        features: [
          "CI/CD pipeline setup",
          "Infrastructure as code implementation",
          "Containerization of applications",
          "Basic monitoring & alerting",
          "Security integration",
          "Documentation & training"
        ]
      },
      {
        name: "Enterprise DevOps Transformation",
        price: "$50,000+",
        features: [
          "Complete DevOps transformation",
          "Multi-environment pipeline orchestration",
          "Advanced containerization & Kubernetes",
          "Comprehensive monitoring solution",
          "Automated security testing",
          "Custom dashboards & reporting",
          "Team coaching & cultural transformation"
        ]
      }
    ],
    faqs: [
      {
        question: "How long does it take to implement DevOps practices?",
        answer: "Initial implementation typically takes 2-3 months, with continuous improvement thereafter. We focus on delivering incremental value, starting with the highest-impact areas. Full organizational transformation may take 6-12 months depending on company size and complexity."
      },
      {
        question: "What benefits can we expect from DevOps implementation?",
        answer: "Organizations typically see 200-300% increases in deployment frequency, 70% reduction in change failure rates, 90% reduction in deployment time, and significantly improved recovery times from incidents. This translates to faster time-to-market and more stable systems."
      },
      {
        question: "Do we need to change our entire tech stack?",
        answer: "Not necessarily. We work with your existing tools where possible and introduce new ones only when they provide clear benefits. Our approach is to evolve your practices and tooling incrementally rather than forcing wholesale changes."
      },
      {
        question: "How do you handle security in DevOps?",
        answer: "We implement DevSecOps practices, integrating security at every stage of the pipeline. This includes automated security scanning, compliance as code, secrets management, and security testing. This approach makes security a shared responsibility rather than a bottleneck."
      },
      {
        question: "How do you measure DevOps success?",
        answer: "We track key metrics including deployment frequency, lead time for changes, change failure rate, and mean time to recovery. We also monitor business outcomes like time-to-market for new features and customer satisfaction improvements."
      }
    ],
    caseStudies: [
      {
        title: "Financial Services DevOps Transformation",
        description: "Implemented comprehensive DevOps practices for a financial services company, including CI/CD pipelines, infrastructure as code, and automated testing.",
        results: [
          "Deployment frequency increased from monthly to daily",
          "Lead time for changes reduced from weeks to hours",
          "Change failure rate decreased by 78%",
          "Mean time to recovery improved from days to under 1 hour"
        ]
      },
      {
        title: "E-commerce Platform CI/CD Implementation",
        description: "Designed and implemented a complete CI/CD pipeline for a high-traffic e-commerce platform, enabling safe, frequent deployments during business hours.",
        results: [
          "Zero-downtime deployments achieved",
          "Release cycle reduced from 2 weeks to on-demand",
          "Testing time reduced by 85% through automation",
          "Infrastructure provisioning time reduced from days to minutes"
        ]
      }
    ]
  }
};

export default serviceDetails; 