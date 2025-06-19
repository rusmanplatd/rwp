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
  },
  
  "6": {
    id: "6",
    process: [
      "Data Requirements Analysis",
      "Data Collection & Integration",
      "Data Cleaning & Preparation",
      "Exploratory Data Analysis",
      "Advanced Analytics & Modeling",
      "Data Visualization & Dashboard Creation",
      "Insights Delivery & Implementation"
    ],
    benefits: [
      "Data-driven decision making across your organization",
      "Identification of hidden patterns and opportunities",
      "Improved operational efficiency through insights",
      "Enhanced customer understanding and segmentation",
      "Predictive capabilities for proactive planning",
      "Clear visualization of complex data for all stakeholders"
    ],
    technologies: [
      "Python (Pandas, NumPy, Scikit-learn)",
      "R for statistical analysis",
      "SQL & NoSQL databases",
      "Tableau / Power BI / Looker",
      "Apache Spark / Hadoop",
      "TensorFlow / PyTorch",
      "AWS / Azure / GCP data services"
    ],
    pricing: [
      {
        name: "Data Analysis Project",
        price: "$5,000 - $15,000",
        features: [
          "Single data source analysis",
          "Data cleaning & preparation",
          "Basic statistical analysis",
          "Standard visualizations",
          "Insights report",
          "One revision round"
        ]
      },
      {
        name: "Business Intelligence Solution",
        price: "$15,000 - $40,000",
        features: [
          "Multiple data source integration",
          "Custom dashboard development",
          "Advanced analytics",
          "Interactive visualizations",
          "Automated reporting",
          "User training",
          "3 months support"
        ]
      },
      {
        name: "Enterprise Analytics Platform",
        price: "$50,000+",
        features: [
          "Complete data architecture design",
          "Data warehouse implementation",
          "Real-time analytics capabilities",
          "Machine learning integration",
          "Custom BI platform development",
          "Advanced security & governance",
          "Ongoing support & optimization"
        ]
      }
    ],
    faqs: [
      {
        question: "What types of data can you analyze?",
        answer: "We work with virtually all types of data including structured data (databases, spreadsheets), unstructured data (text, images, videos), time-series data, geospatial data, and more. Our approach is tailored to the specific data types and business questions you have."
      },
      {
        question: "How do you ensure data privacy and security?",
        answer: "We implement robust security measures including data encryption, access controls, anonymization techniques when needed, and compliance with regulations like GDPR and CCPA. All our processes are designed with privacy by design principles."
      },
      {
        question: "Can you help us build predictive models?",
        answer: "Yes, we specialize in developing predictive models using machine learning and statistical techniques. These can help forecast sales, predict customer behavior, identify potential risks, optimize pricing, and more based on your historical data."
      },
      {
        question: "How long does it take to implement a data analytics solution?",
        answer: "Timeframes vary based on complexity and scope. A focused analytics project might take 4-8 weeks, while implementing a comprehensive enterprise analytics platform could take 3-6 months. We typically work in phases to deliver value incrementally."
      },
      {
        question: "Do we need to have a data science team to work with you?",
        answer: "No, we can work with organizations at any stage of data maturity. We can either supplement your existing data team or provide end-to-end services if you don't have in-house capabilities. We also offer training to help build your team's skills."
      }
    ],
    caseStudies: [
      {
        title: "Retail Customer Analytics Platform",
        description: "Developed a comprehensive customer analytics solution for a retail chain, integrating point-of-sale, e-commerce, and loyalty program data to create a unified customer view.",
        results: [
          "38% increase in marketing campaign ROI",
          "22% improvement in customer retention",
          "Identified 5 new customer segments for targeted offerings",
          "Reduced customer acquisition costs by 27%"
        ]
      },
      {
        title: "Manufacturing Predictive Maintenance System",
        description: "Created a predictive maintenance system using IoT sensor data and machine learning to forecast equipment failures before they occur.",
        results: [
          "Reduced unplanned downtime by 73%",
          "Maintenance costs decreased by 31%",
          "Extended equipment lifespan by an estimated 20%",
          "ROI achieved within 6 months of implementation"
        ]
      }
    ]
  },
  
  "7": {
    id: "7",
    process: [
      "Business Requirements Analysis",
      "E-commerce Strategy Development",
      "Platform Selection & Architecture",
      "Design & User Experience",
      "Development & Integration",
      "Testing & Quality Assurance",
      "Launch & Post-Launch Support"
    ],
    benefits: [
      "Expand your business to global markets 24/7",
      "Streamlined order processing and inventory management",
      "Personalized shopping experiences for customers",
      "Multiple payment options for higher conversion rates",
      "Detailed analytics for data-driven decisions",
      "Scalable solution that grows with your business"
    ],
    technologies: [
      "Shopify / Shopify Plus",
      "WooCommerce / WordPress",
      "Magento / Adobe Commerce",
      "BigCommerce / Salesforce Commerce",
      "Custom solutions (React, Node.js)",
      "Payment gateways (Stripe, PayPal, Square)",
      "ERP/CRM integrations"
    ],
    pricing: [
      {
        name: "Standard E-commerce Store",
        price: "$5,000 - $15,000",
        features: [
          "Platform setup & configuration",
          "Responsive design",
          "Up to 100 products",
          "Basic payment gateway integration",
          "Standard shipping options",
          "Basic SEO setup",
          "3 months support"
        ]
      },
      {
        name: "Advanced E-commerce Platform",
        price: "$15,000 - $50,000",
        features: [
          "Custom design & branding",
          "Unlimited products",
          "Multiple payment gateways",
          "Advanced shipping & tax rules",
          "CRM & marketing tool integration",
          "Product filtering & search",
          "Inventory management",
          "6 months support"
        ]
      },
      {
        name: "Enterprise E-commerce Solution",
        price: "$50,000+",
        features: [
          "Custom development & architecture",
          "ERP & POS integration",
          "Multi-store/multi-currency support",
          "Advanced personalization",
          "Custom checkout process",
          "Subscription & recurring billing",
          "Advanced analytics & reporting",
          "High-volume order processing",
          "12 months support & maintenance"
        ]
      }
    ],
    faqs: [
      {
        question: "Which e-commerce platform is best for my business?",
        answer: "The best platform depends on your specific needs. Shopify is great for beginners with limited technical resources, WooCommerce offers flexibility for WordPress users, Magento provides enterprise-level capabilities, and custom solutions offer maximum flexibility. We'll help you evaluate options based on your requirements, budget, and growth plans."
      },
      {
        question: "How long does it take to build an e-commerce store?",
        answer: "A standard e-commerce store can be launched in 4-8 weeks. More complex platforms with custom features and integrations typically take 2-4 months. Enterprise solutions may require 4-6 months or more depending on complexity and integrations required."
      },
      {
        question: "Can you migrate my existing online store to a new platform?",
        answer: "Yes, we specialize in e-commerce migrations. We carefully transfer your products, customer data, order history, and other important information while minimizing disruption to your business. We also implement redirects to maintain SEO value and ensure a smooth transition for your customers."
      },
      {
        question: "How do you handle payment processing and security?",
        answer: "We implement industry-standard security measures including SSL certificates, PCI DSS compliance, and secure payment gateways. We can integrate with most popular payment processors including Stripe, PayPal, Square, and others, as well as specialized options for different regions or industries."
      },
      {
        question: "Can you help with marketing my online store?",
        answer: "Yes, we offer e-commerce marketing services including SEO, PPC advertising, email marketing, social media, and conversion rate optimization. We can develop a comprehensive marketing strategy or focus on specific channels based on your goals and target audience."
      }
    ],
    caseStudies: [
      {
        title: "Fashion Retailer Online Expansion",
        description: "Developed a custom e-commerce solution for a fashion retailer moving from brick-and-mortar to omnichannel, with integrated inventory across physical and online stores.",
        results: [
          "Achieved 245% ROI within first year",
          "Online sales grew to 40% of total revenue",
          "Reduced inventory costs by 18% through unified system",
          "Customer lifetime value increased by 34%"
        ]
      },
      {
        title: "B2B Wholesale Platform Modernization",
        description: "Redesigned and rebuilt an outdated B2B wholesale ordering platform with custom pricing, account management, and integration with the client's ERP system.",
        results: [
          "Order processing time reduced from days to minutes",
          "75% of customers migrated to self-service online ordering",
          "Customer service inquiries decreased by 62%",
          "Average order value increased by 28%"
        ]
      }
    ]
  },
  
  "8": {
    id: "8",
    process: [
      "Comprehensive Audit & Analysis",
      "Strategy Development",
      "On-Page SEO Optimization",
      "Content Strategy & Creation",
      "Off-Page SEO & Link Building",
      "Technical SEO Implementation",
      "Monitoring & Continuous Improvement"
    ],
    benefits: [
      "Increased organic traffic and visibility in search results",
      "Higher quality leads and conversions from targeted traffic",
      "Improved user experience and website engagement",
      "Enhanced brand credibility and authority",
      "Long-term sustainable results with lasting value",
      "Comprehensive analytics to measure ROI"
    ],
    technologies: [
      "Google Analytics / Google Search Console",
      "SEMrush / Ahrefs / Moz",
      "Screaming Frog / Sitebulb",
      "Google Ads / Microsoft Advertising",
      "Social media platforms & tools",
      "Email marketing platforms",
      "Content management systems"
    ],
    pricing: [
      {
        name: "SEO Essentials",
        price: "$1,500 - $3,000/month",
        features: [
          "Website audit & keyword research",
          "On-page SEO optimization",
          "Basic content optimization",
          "Google Business Profile management",
          "Monthly reporting",
          "3-month minimum commitment"
        ]
      },
      {
        name: "Comprehensive Digital Marketing",
        price: "$3,000 - $7,000/month",
        features: [
          "Complete SEO services",
          "Content creation & strategy",
          "Social media management",
          "Email marketing campaigns",
          "Conversion rate optimization",
          "PPC campaign management",
          "Bi-weekly reporting & strategy calls"
        ]
      },
      {
        name: "Enterprise Marketing Solution",
        price: "$7,000+/month",
        features: [
          "Custom marketing strategy",
          "Advanced technical SEO",
          "Premium content creation",
          "International SEO",
          "Advanced analytics & attribution",
          "Competitive analysis & strategy",
          "Dedicated account manager",
          "Weekly reporting & strategy sessions"
        ]
      }
    ],
    faqs: [
      {
        question: "How long does it take to see results from SEO?",
        answer: "SEO is a long-term strategy. You may begin seeing initial improvements in 3-6 months, with more significant results typically appearing after 6-12 months. The timeline depends on factors like your website's current state, competition in your industry, and the aggressiveness of your strategy. We focus on sustainable growth rather than quick fixes that might lead to penalties."
      },
      {
        question: "Do you guarantee first-page rankings?",
        answer: "We don't guarantee specific rankings as search engines ultimately control their algorithms and results. However, we do guarantee our best practices, transparency in reporting, and continuous optimization based on data. Our track record shows consistent improvements for clients who commit to the recommended strategies and timeframes."
      },
      {
        question: "What's the difference between SEO and PPC?",
        answer: "SEO (Search Engine Optimization) focuses on improving organic (non-paid) visibility in search results through website optimization, content creation, and earning backlinks. PPC (Pay-Per-Click) involves paid advertisements where you pay each time someone clicks your ad. SEO provides long-term value but takes time, while PPC delivers immediate visibility but stops when you stop paying."
      },
      {
        question: "How do you measure the success of digital marketing campaigns?",
        answer: "We establish clear KPIs aligned with your business goals, which may include organic traffic growth, keyword rankings, conversion rates, lead quality, revenue attribution, and ROI. We provide comprehensive reporting with actionable insights and regularly review performance to refine strategies for optimal results."
      },
      {
        question: "Can you help with local SEO for my business?",
        answer: "Yes, we specialize in local SEO strategies to help businesses attract nearby customers. This includes optimizing your Google Business Profile, creating location-specific content, building local citations, managing reviews, and implementing local schema markup. These tactics help your business appear in local search results and map listings."
      }
    ],
    caseStudies: [
      {
        title: "Healthcare Provider SEO Campaign",
        description: "Developed and implemented a comprehensive SEO strategy for a multi-location healthcare provider, focusing on local SEO and service-specific content marketing.",
        results: [
          "Organic traffic increased by 187% year-over-year",
          "First-page rankings for 95+ high-value keywords",
          "Online appointment bookings increased by 143%",
          "Cost per acquisition reduced by 52% compared to paid channels"
        ]
      },
      {
        title: "E-commerce Multi-Channel Marketing",
        description: "Created an integrated digital marketing strategy combining SEO, PPC, social media, and email marketing for an e-commerce retailer in a competitive niche.",
        results: [
          "Overall revenue increased by 112% within 12 months",
          "Organic traffic share grew from 22% to 48% of total traffic",
          "Email marketing ROI of 4,200%",
          "Social media conversion rate improved by 78%"
        ]
      }
    ]
  },
  
  "9": {
    id: "9",
    process: [
      "Requirements Analysis & Planning",
      "CMS Selection & Architecture",
      "Design & User Experience",
      "Development & Customization",
      "Content Migration & Setup",
      "Testing & Quality Assurance",
      "Training & Documentation"
    ],
    benefits: [
      "Easy content updates without technical knowledge",
      "Consistent branding and design across all pages",
      "Streamlined workflow for content creation and publishing",
      "Scalable solution that grows with your content needs",
      "Improved SEO capabilities and control",
      "Multi-user access with role-based permissions"
    ],
    technologies: [
      "WordPress / WooCommerce",
      "Drupal / Joomla",
      "Shopify / BigCommerce",
      "Contentful / Strapi",
      "Custom CMS solutions",
      "Headless CMS architectures",
      "Static site generators (Gatsby, Next.js)"
    ],
    pricing: [
      {
        name: "Basic CMS Implementation",
        price: "$3,000 - $8,000",
        features: [
          "Standard CMS installation & setup",
          "Theme customization",
          "Basic content types configuration",
          "Essential plugins/modules",
          "Content migration (up to 50 pages)",
          "Basic user training",
          "3 months support"
        ]
      },
      {
        name: "Advanced CMS Solution",
        price: "$8,000 - $25,000",
        features: [
          "Custom design implementation",
          "Advanced content architecture",
          "Custom functionality development",
          "Third-party integrations",
          "Content migration (up to 200 pages)",
          "Comprehensive training",
          "SEO optimization",
          "6 months support"
        ]
      },
      {
        name: "Enterprise CMS Platform",
        price: "$25,000+",
        features: [
          "Enterprise-grade CMS architecture",
          "Custom workflow & approval processes",
          "Advanced user roles & permissions",
          "Multi-site/multi-language support",
          "Complex integrations (CRM, ERP, etc.)",
          "Performance optimization",
          "Comprehensive security measures",
          "12 months support & maintenance"
        ]
      }
    ],
    faqs: [
      {
        question: "Which CMS is best for my organization?",
        answer: "The ideal CMS depends on your specific needs. WordPress is versatile and user-friendly, Drupal offers robust security and complex content structures, headless CMS solutions provide flexibility for multi-channel publishing, and custom solutions offer maximum flexibility. We'll help you evaluate options based on your content needs, technical requirements, and team capabilities."
      },
      {
        question: "Can you migrate content from our existing website?",
        answer: "Yes, we provide comprehensive content migration services from any existing platform to your new CMS. We carefully transfer text, images, files, user accounts, and other content while preserving SEO value through proper redirects. For large or complex migrations, we use specialized tools and processes to ensure accuracy."
      },
      {
        question: "How secure are content management systems?",
        answer: "Security depends on proper implementation, maintenance, and updates. We follow security best practices including regular updates, secure hosting, strong authentication, role-based permissions, security plugins/modules, and code audits. We can also implement additional security measures like two-factor authentication and web application firewalls."
      },
      {
        question: "Will I be able to update the website myself?",
        answer: "Absolutely! One of the primary benefits of a CMS is enabling non-technical users to manage content. We design intuitive admin interfaces, create custom content templates, and provide comprehensive training to ensure your team can confidently manage the website. We also provide documentation tailored to your specific implementation."
      },
      {
        question: "Can you provide ongoing support and maintenance?",
        answer: "Yes, we offer various maintenance packages to keep your CMS secure, up-to-date, and performing optimally. Services include security updates, plugin/module updates, performance monitoring, content backups, technical support, and ongoing improvements. We can tailor a maintenance plan to your specific needs and budget."
      }
    ],
    caseStudies: [
      {
        title: "Educational Institution Website Overhaul",
        description: "Redesigned and rebuilt a university's outdated website with a modern, flexible CMS solution supporting multiple departments and user roles.",
        results: [
          "Content update time reduced by 75%",
          "Site traffic increased by 43% year-over-year",
          "Mobile engagement improved by 86%",
          "Empowered 50+ department editors to manage their own content"
        ]
      },
      {
        title: "Multi-brand Publishing Platform",
        description: "Developed a custom headless CMS solution for a media company managing multiple publication brands with shared and distinct content needs.",
        results: [
          "Unified content management across 5 distinct brand websites",
          "Publishing workflow efficiency improved by 62%",
          "Content reuse increased by 40% across properties",
          "Reduced technical overhead by 35% through centralized management"
        ]
      }
    ]
  },
  
  "10": {
    id: "10",
    process: [
      "Initial Assessment & Discovery",
      "Strategic Planning",
      "Solution Design & Architecture",
      "Implementation Roadmap",
      "Change Management",
      "Execution & Oversight",
      "Evaluation & Continuous Improvement"
    ],
    benefits: [
      "Strategic alignment of IT with business objectives",
      "Cost optimization and improved ROI on technology investments",
      "Risk reduction through expert guidance and planning",
      "Access to specialized expertise and industry best practices",
      "Accelerated digital transformation initiatives",
      "Objective third-party perspective on technology decisions"
    ],
    technologies: [
      "Enterprise Architecture Frameworks",
      "Project Management Methodologies",
      "Business Process Modeling Tools",
      "IT Service Management (ITSM)",
      "Cloud Adoption Frameworks",
      "Digital Transformation Strategies",
      "IT Governance Models"
    ],
    pricing: [
      {
        name: "Advisory Consultation",
        price: "$5,000 - $15,000",
        features: [
          "Technology assessment",
          "Strategic recommendations",
          "Prioritized roadmap",
          "Executive presentation",
          "Implementation guidelines",
          "30 days of advisory support"
        ]
      },
      {
        name: "Comprehensive Consulting",
        price: "$15,000 - $50,000",
        features: [
          "In-depth analysis & planning",
          "Solution architecture & design",
          "Vendor selection assistance",
          "Implementation planning",
          "Change management strategy",
          "3-6 months of guidance",
          "Regular progress reviews"
        ]
      },
      {
        name: "Enterprise Transformation",
        price: "$50,000+",
        features: [
          "Enterprise-wide digital strategy",
          "Complex system integration planning",
          "Technology portfolio optimization",
          "Implementation oversight",
          "Risk management & governance",
          "Staff augmentation & mentoring",
          "Long-term strategic partnership"
        ]
      }
    ],
    faqs: [
      {
        question: "How can IT consulting benefit my business?",
        answer: "IT consulting provides strategic guidance to align technology with your business goals, optimize costs, reduce risks, and accelerate growth. Consultants bring specialized expertise, industry insights, and objective perspectives that may not exist within your organization. They can help identify inefficiencies, recommend solutions, and guide implementation of new technologies or processes."
      },
      {
        question: "What types of IT consulting services do you offer?",
        answer: "We offer a wide range of IT consulting services including strategic IT planning, technology assessments, digital transformation strategy, IT governance, vendor selection, system integration planning, cloud migration strategy, cybersecurity consulting, IT cost optimization, and technology roadmap development. We tailor our approach to your specific business needs and challenges."
      },
      {
        question: "How do you approach IT strategy development?",
        answer: "We begin by understanding your business objectives, current technology landscape, and challenges. We then analyze gaps, opportunities, and risks to develop a strategic roadmap that aligns technology initiatives with business goals. This includes prioritizing projects, estimating budgets, defining success metrics, and creating implementation plans with clear timelines and responsibilities."
      },
      {
        question: "Can you help with vendor selection and management?",
        answer: "Yes, we provide vendor-neutral guidance throughout the selection process. We help define requirements, identify potential vendors, create RFPs, evaluate proposals, conduct due diligence, and negotiate contracts. We can also establish vendor management frameworks to ensure ongoing value delivery and relationship management."
      },
      {
        question: "How do you measure the success of IT consulting engagements?",
        answer: "We establish clear success metrics at the beginning of each engagement based on your specific goals. These may include cost savings, efficiency improvements, risk reduction, increased capabilities, user adoption rates, or business outcome improvements. We regularly review progress against these metrics and adjust strategies as needed to ensure value delivery."
      }
    ],
    caseStudies: [
      {
        title: "Healthcare Provider Digital Transformation",
        description: "Developed and implemented a comprehensive digital transformation strategy for a healthcare provider, modernizing their technology infrastructure and patient engagement systems.",
        results: [
          "Reduced operational costs by 32% through system consolidation",
          "Improved patient satisfaction scores by 28%",
          "Decreased average wait times by 45%",
          "Enabled secure telehealth capabilities serving 10,000+ patients monthly"
        ]
      },
      {
        title: "Manufacturing ERP Selection & Implementation",
        description: "Guided a mid-sized manufacturer through ERP system selection and implementation, optimizing business processes and integrating operations across multiple facilities.",
        results: [
          "Streamlined 75+ business processes across departments",
          "Reduced inventory carrying costs by 24%",
          "Improved production planning accuracy by 37%",
          "Achieved ROI within 14 months, 4 months ahead of projection"
        ]
      }
    ]
  }
};

export default serviceDetails; 