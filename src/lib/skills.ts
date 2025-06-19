export interface RelatedSkill {
  id: string;
  name: string;
}

export interface Project {
  slug: string;
  title: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  experience?: string;
  useCases?: string[];
  relatedSkills?: RelatedSkill[];
  projects?: Project[];
}

// Function to get skill details by ID
export const getSkillDetails = (skillId: string): Skill | null => {
  const skill = skillsData.find(skill => skill.id === skillId);
  return skill || null;
};

// Function to get all skills
export const getAllSkills = (): Skill[] => {
  return skillsData;
};

// Function to get skills by category
export const getSkillsByCategory = (category: string): Skill[] => {
  return skillsData.filter(skill => skill.category === category);
};

// Skills data
const skillsData: Skill[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    description: "React is a JavaScript library for building user interfaces, particularly single-page applications. It's used for handling the view layer in web and mobile apps and allows developers to create reusable UI components.",
    experience: "I have 5+ years of experience with React, building complex web applications with state management solutions like Redux and React Query. I've worked with both class components and functional components with hooks.",
    useCases: [
      "Building interactive user interfaces",
      "Single-page applications",
      "Progressive web applications",
      "Mobile applications with React Native"
    ],
    relatedSkills: [
      { id: "typescript", name: "TypeScript" },
      { id: "redux", name: "Redux" },
      { id: "reactQuery", name: "React Query" },
      { id: "nextjs", name: "Next.js" }
    ],
    projects: [
      {
        slug: "ecommerce-platform",
        title: "E-commerce Platform",
        description: "A full-featured e-commerce platform built with React and Redux"
      },
      {
        slug: "task-management-app",
        title: "Task Management App",
        description: "A collaborative task management application with React and WebSockets"
      }
    ]
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    description: "TypeScript is a strongly typed programming language that builds on JavaScript, giving you better tooling at any scale. It adds static type definitions to JavaScript, helping to catch errors early and make code more robust.",
    experience: "I've been using TypeScript for 4+ years in both frontend and backend projects. I'm proficient with advanced type features, generics, and integrating TypeScript with various frameworks.",
    useCases: [
      "Large-scale JavaScript applications",
      "Ensuring code quality and reducing bugs",
      "Enhancing developer productivity with better tooling",
      "Creating more maintainable codebases"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "nodejs", name: "Node.js" },
      { id: "nextjs", name: "Next.js" }
    ],
    projects: [
      {
        slug: "task-management-app",
        title: "Task Management App",
        description: "A collaborative task management application with TypeScript and React"
      }
    ]
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    description: "Next.js is a React framework that enables functionality such as server-side rendering, static site generation, and API routes. It provides a great developer experience with features like fast refresh and optimized production builds.",
    experience: "I have 3+ years of experience with Next.js, building SEO-friendly web applications with server-side rendering and static site generation. I've implemented complex routing, API routes, and image optimization.",
    useCases: [
      "Server-side rendered React applications",
      "Static site generation for blogs and marketing sites",
      "Full-stack applications with API routes",
      "E-commerce websites requiring SEO optimization"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "typescript", name: "TypeScript" },
      { id: "vercel", name: "Vercel" }
    ]
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    category: "Frontend",
    description: "Tailwind CSS is a utility-first CSS framework that allows you to build custom designs without leaving your HTML. It provides low-level utility classes that let you build completely custom designs without ever leaving your HTML.",
    experience: "I've been using Tailwind CSS for 3+ years across multiple projects. I'm comfortable with customizing the configuration, creating reusable components, and optimizing for production.",
    useCases: [
      "Rapidly building custom user interfaces",
      "Maintaining consistent design systems",
      "Responsive web design",
      "Dark mode implementation"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "htmlCss", name: "HTML/CSS" },
      { id: "responsiveDesign", name: "Responsive Design" }
    ]
  },
  {
    id: "redux",
    name: "Redux",
    category: "Frontend",
    description: "Redux is a predictable state container for JavaScript apps. It helps you write applications that behave consistently, run in different environments, and are easy to test. It's commonly used with React but can be used with any UI library.",
    experience: "I have 4+ years of experience with Redux, implementing complex state management solutions in large-scale applications. I'm familiar with Redux Toolkit, middleware like redux-thunk and redux-saga, and integrating with APIs.",
    useCases: [
      "Managing global state in large applications",
      "Complex data flows and state transitions",
      "Undo/redo functionality",
      "Persisting and rehydrating state"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "typescript", name: "TypeScript" },
      { id: "reactQuery", name: "React Query" }
    ]
  },
  {
    id: "reactQuery",
    name: "React Query",
    category: "Frontend",
    description: "React Query is a data-fetching and state management library for React applications. It makes fetching, caching, synchronizing, and updating server state in your React applications a breeze.",
    experience: "I've been using React Query for 2+ years to simplify data fetching and caching in React applications. I've implemented complex query invalidation strategies, optimistic updates, and pagination.",
    useCases: [
      "Efficient API data fetching and caching",
      "Real-time data synchronization",
      "Pagination and infinite scrolling",
      "Optimistic UI updates"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "redux", name: "Redux" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "htmlCss",
    name: "HTML/CSS",
    category: "Frontend",
    description: "HTML (HyperText Markup Language) and CSS (Cascading Style Sheets) are the core technologies for building web pages. HTML provides the structure of the page, while CSS controls its visual layout.",
    experience: "I have 7+ years of experience with HTML and CSS, building responsive and accessible web interfaces. I'm proficient with CSS preprocessors like Sass, CSS-in-JS solutions, and modern CSS features like Grid and Flexbox.",
    useCases: [
      "Building the structure and styling of web pages",
      "Creating responsive layouts",
      "Implementing design systems",
      "Ensuring web accessibility"
    ],
    relatedSkills: [
      { id: "responsiveDesign", name: "Responsive Design" },
      { id: "tailwindcss", name: "Tailwind CSS" }
    ]
  },
  {
    id: "responsiveDesign",
    name: "Responsive Design",
    category: "Frontend",
    description: "Responsive design is an approach to web design that makes web pages render well on a variety of devices and window or screen sizes. It ensures optimal viewing experience across a wide range of devices from desktop computer monitors to mobile phones.",
    experience: "I have 6+ years of experience creating responsive designs that work seamlessly across devices. I use a mobile-first approach and implement responsive patterns using CSS media queries, Flexbox, and Grid.",
    useCases: [
      "Ensuring websites work on all device sizes",
      "Mobile-first development",
      "Adaptive layouts and content",
      "Optimizing images and media for different screen sizes"
    ],
    relatedSkills: [
      { id: "htmlCss", name: "HTML/CSS" },
      { id: "tailwindcss", name: "Tailwind CSS" }
    ]
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    description: "Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine. It allows developers to run JavaScript on the server-side, enabling the development of scalable network applications.",
    experience: "I have 5+ years of experience with Node.js, building RESTful APIs, microservices, and real-time applications. I'm familiar with the Node.js ecosystem, including Express, authentication strategies, and database integrations.",
    useCases: [
      "Building RESTful APIs",
      "Real-time applications with WebSockets",
      "Microservices architecture",
      "Server-side rendering for JavaScript frameworks"
    ],
    relatedSkills: [
      { id: "express", name: "Express" },
      { id: "typescript", name: "TypeScript" },
      { id: "mongodb", name: "MongoDB" },
      { id: "postgresql", name: "PostgreSQL" }
    ]
  },
  {
    id: "express",
    name: "Express",
    category: "Backend",
    description: "Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It's the de facto standard server framework for Node.js.",
    experience: "I have 5+ years of experience with Express, building RESTful APIs, middleware systems, and full-stack applications. I've implemented authentication, validation, error handling, and API documentation.",
    useCases: [
      "Building RESTful APIs",
      "Creating web application backends",
      "Middleware for authentication and validation",
      "Server-side rendering"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "mongodb", name: "MongoDB" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "go",
    name: "Go",
    category: "Backend",
    description: "Go (Golang) is a statically typed, compiled programming language designed at Google. It's known for its simplicity, efficiency, and strong support for concurrent programming.",
    experience: "I have 3+ years of experience with Go, building high-performance microservices, CLI tools, and backend applications. I'm familiar with Go's concurrency model, standard library, and common frameworks.",
    useCases: [
      "Building high-performance microservices",
      "Cloud-native applications",
      "Command-line tools",
      "System programming"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "microservices", name: "Microservices" }
    ]
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Backend",
    description: "PostgreSQL is a powerful, open-source object-relational database system with over 30 years of active development. It's known for its reliability, feature robustness, and performance.",
    experience: "I have 5+ years of experience with PostgreSQL, designing database schemas, optimizing queries, and implementing complex data models. I'm familiar with advanced features like JSON support, full-text search, and triggers.",
    useCases: [
      "Relational data storage",
      "Complex data modeling",
      "Geographic information systems",
      "Full-text search"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "mongodb",
    name: "MongoDB",
    category: "Backend",
    description: "MongoDB is a document-oriented NoSQL database used for high volume data storage. It stores data in flexible, JSON-like documents, meaning fields can vary from document to document and data structure can be changed over time.",
    experience: "I have 4+ years of experience with MongoDB, designing document schemas, implementing aggregation pipelines, and optimizing performance. I've worked with MongoDB Atlas and integrated MongoDB with various backend frameworks.",
    useCases: [
      "Document-oriented data storage",
      "Content management systems",
      "Real-time analytics",
      "Caching and high-throughput operations"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" }
    ]
  },
  {
    id: "restApi",
    name: "REST API",
    category: "Backend",
    description: "REST (Representational State Transfer) is an architectural style for designing networked applications. RESTful APIs use HTTP requests to perform CRUD operations on resources, represented as URLs.",
    experience: "I have 6+ years of experience designing and implementing RESTful APIs for various applications. I follow best practices for resource naming, HTTP methods, status codes, and documentation.",
    useCases: [
      "Web service interfaces",
      "Mobile app backends",
      "Microservices communication",
      "Third-party API integration"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" },
      { id: "graphql", name: "GraphQL" }
    ]
  },
  {
    id: "graphql",
    name: "GraphQL",
    category: "Backend",
    description: "GraphQL is a query language for APIs and a runtime for executing those queries with your existing data. It provides a complete and understandable description of the data in your API and gives clients the power to ask for exactly what they need.",
    experience: "I have 3+ years of experience with GraphQL, implementing schemas, resolvers, and integrations with various data sources. I've worked with Apollo Server, type generation, and optimization techniques.",
    useCases: [
      "Flexible API design",
      "Reducing over-fetching and under-fetching",
      "Aggregating data from multiple sources",
      "Real-time updates with subscriptions"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "restApi", name: "REST API" },
      { id: "react", name: "React" }
    ]
  },
  {
    id: "docker",
    name: "Docker",
    category: "Backend",
    description: "Docker is a platform for developing, shipping, and running applications in containers. Containers allow a developer to package an application with all of the parts it needs, such as libraries and other dependencies, and ship it all out as one package.",
    experience: "I have 4+ years of experience with Docker, containerizing applications, creating multi-stage builds, and orchestrating containers with Docker Compose. I've implemented CI/CD pipelines with Docker for various projects.",
    useCases: [
      "Application containerization",
      "Consistent development environments",
      "Microservices deployment",
      "CI/CD pipelines"
    ],
    relatedSkills: [
      { id: "kubernetes", name: "Kubernetes" },
      { id: "cicd", name: "CI/CD" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "git",
    name: "Git",
    category: "Tools & Practices",
    description: "Git is a distributed version control system designed to handle everything from small to very large projects with speed and efficiency. It allows multiple developers to work together on non-linear development.",
    experience: "I have 7+ years of experience with Git, managing complex workflows, branching strategies, and collaborative development. I'm proficient with advanced Git features like rebasing, cherry-picking, and hooks.",
    useCases: [
      "Version control for code and assets",
      "Collaborative software development",
      "Feature branching and release management",
      "Code review workflows"
    ],
    relatedSkills: [
      { id: "cicd", name: "CI/CD" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "cicd",
    name: "CI/CD",
    category: "Tools & Practices",
    description: "Continuous Integration and Continuous Deployment (CI/CD) is a method to frequently deliver apps to customers by introducing automation into the stages of app development. The main concepts attributed to CI/CD are continuous integration, continuous delivery, and continuous deployment.",
    experience: "I have 4+ years of experience implementing CI/CD pipelines using GitHub Actions, GitLab CI, and Jenkins. I've automated testing, building, and deployment processes for various applications.",
    useCases: [
      "Automated testing and validation",
      "Continuous integration of code changes",
      "Automated deployment to staging and production",
      "Infrastructure as code"
    ],
    relatedSkills: [
      { id: "git", name: "Git" },
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "aws",
    name: "AWS",
    category: "Tools & Practices",
    description: "Amazon Web Services (AWS) is a comprehensive, evolving cloud computing platform provided by Amazon. It includes a mixture of infrastructure as a service (IaaS), platform as a service (PaaS) and packaged software as a service (SaaS) offerings.",
    experience: "I have 4+ years of experience with AWS, deploying and managing applications using services like EC2, S3, Lambda, RDS, and CloudFront. I've implemented serverless architectures and infrastructure as code with CloudFormation and CDK.",
    useCases: [
      "Cloud infrastructure and hosting",
      "Serverless architectures",
      "Database management and scaling",
      "Content delivery and edge computing"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "kubernetes",
    name: "Kubernetes",
    category: "Tools & Practices",
    description: "Kubernetes is an open-source container orchestration platform that automates many of the manual processes involved in deploying, managing, and scaling containerized applications.",
    experience: "I have 3+ years of experience with Kubernetes, deploying and managing containerized applications at scale. I've worked with Helm charts, custom operators, and implemented CI/CD pipelines for Kubernetes deployments.",
    useCases: [
      "Container orchestration",
      "Microservices deployment",
      "Auto-scaling and self-healing applications",
      "Service discovery and load balancing"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "aws", name: "AWS" },
      { id: "cicd", name: "CI/CD" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "testing",
    name: "Testing",
    category: "Tools & Practices",
    description: "Software testing is the process of evaluating and verifying that a software product or application does what it is supposed to do. It involves executing a program or application with the intent of finding software bugs.",
    experience: "I have 5+ years of experience with various testing methodologies, including unit testing, integration testing, and end-to-end testing. I'm proficient with testing frameworks like Jest, React Testing Library, and Cypress.",
    useCases: [
      "Ensuring code quality and reliability",
      "Preventing regressions",
      "Test-driven development",
      "Automated testing in CI/CD pipelines"
    ],
    relatedSkills: [
      { id: "cicd", name: "CI/CD" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "agile",
    name: "Agile",
    category: "Tools & Practices",
    description: "Agile is an iterative approach to project management and software development that helps teams deliver value to their customers faster and with fewer headaches. Instead of betting everything on a 'big bang' launch, an agile team delivers work in small, but consumable, increments.",
    experience: "I have 5+ years of experience working in Agile environments, participating in Scrum ceremonies, and collaborating with cross-functional teams. I've used tools like Jira and Trello for sprint planning and backlog management.",
    useCases: [
      "Iterative software development",
      "Adaptive planning and continuous improvement",
      "Cross-functional team collaboration",
      "Responding to change over following a plan"
    ],
    relatedSkills: [
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "devops",
    name: "DevOps",
    category: "Tools & Practices",
    description: "DevOps is a set of practices that combines software development (Dev) and IT operations (Ops). It aims to shorten the systems development life cycle and provide continuous delivery with high software quality.",
    experience: "I have 4+ years of experience implementing DevOps practices, automating infrastructure, and streamlining deployment processes. I've worked with tools like Docker, Kubernetes, Terraform, and various CI/CD platforms.",
    useCases: [
      "Automating infrastructure and deployments",
      "Continuous integration and delivery",
      "Monitoring and observability",
      "Collaboration between development and operations"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "cicd", name: "CI/CD" },
      { id: "aws", name: "AWS" }
    ]
  },
  {
    id: "microservices",
    name: "Microservices",
    category: "Tools & Practices",
    description: "Microservices architecture is an architectural style that structures an application as a collection of services that are highly maintainable and testable, loosely coupled, independently deployable, and organized around business capabilities.",
    experience: "I have 4+ years of experience designing and implementing microservices architectures. I've worked with service discovery, API gateways, and event-driven communication between services.",
    useCases: [
      "Building scalable and maintainable applications",
      "Independent service deployment",
      "Technology diversity and polyglot persistence",
      "Resilient system design"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "devops", name: "DevOps" },
      { id: "go", name: "Go" }
    ]
  },
  {
    id: "jwt",
    name: "JWT",
    category: "Backend",
    description: "JSON Web Tokens (JWT) is an open standard for securely transmitting information between parties as a JSON object. It's commonly used for authentication and information exchange.",
    experience: "I have 4+ years of experience implementing JWT-based authentication and authorization systems in web applications. I've worked with various JWT libraries and implemented token refresh strategies, role-based access control, and secure token storage.",
    useCases: [
      "Secure authentication and authorization",
      "Stateless API security",
      "Single sign-on (SSO) implementations",
      "Cross-domain identity verification"
    ],
    relatedSkills: [
      { id: "authentication", name: "Authentication" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" }
    ]
  },
  {
    id: "authentication",
    name: "Authentication",
    category: "Backend",
    description: "Authentication is the process of verifying the identity of a user or system. It ensures that users are who they claim to be before granting access to protected resources.",
    experience: "I have 5+ years of experience implementing various authentication systems, including JWT, OAuth 2.0, OpenID Connect, and traditional session-based authentication. I've built secure login flows, multi-factor authentication, and social login integrations.",
    useCases: [
      "User identity verification",
      "Secure access control",
      "Single sign-on (SSO) systems",
      "API security"
    ],
    relatedSkills: [
      { id: "jwt", name: "JWT" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "crud",
    name: "CRUD",
    category: "Backend",
    description: "CRUD stands for Create, Read, Update, and Delete - the four basic operations of persistent storage. It's a fundamental concept in web development and database management.",
    experience: "I have 6+ years of experience designing and implementing CRUD operations in various applications. I've built RESTful APIs, GraphQL resolvers, and database access layers that efficiently handle these operations with proper validation and error handling.",
    useCases: [
      "Database operations",
      "RESTful API design",
      "Content management systems",
      "User data management"
    ],
    relatedSkills: [
      { id: "restApi", name: "REST API" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mongodb", name: "MongoDB" },
      { id: "nodejs", name: "Node.js" }
    ]
  },
  {
    id: "containers",
    name: "Containers",
    category: "DevOps",
    description: "Containers are lightweight, standalone, executable packages that include everything needed to run a piece of software, including the code, runtime, system tools, libraries, and settings.",
    experience: "I have 4+ years of experience working with container technologies, primarily Docker and container orchestration platforms like Kubernetes. I've containerized various applications, optimized container images, and implemented CI/CD pipelines for containerized deployments.",
    useCases: [
      "Application isolation",
      "Consistent development environments",
      "Microservices architecture",
      "Scalable deployments"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "kubernetes", name: "Kubernetes" },
      { id: "devops", name: "DevOps" },
      { id: "microservices", name: "Microservices" }
    ]
  },
  {
    id: "server",
    name: "Server",
    category: "Backend",
    description: "A server is a computer program or device that provides functionality or services to other programs or devices, known as clients, over a network.",
    experience: "I have 6+ years of experience configuring and managing various types of servers, including web servers (Nginx, Apache), application servers, and database servers. I'm proficient with server configuration, performance tuning, and security hardening.",
    useCases: [
      "Web application hosting",
      "API services",
      "Database management",
      "File storage and distribution"
    ],
    relatedSkills: [
      { id: "nodejs", name: "Node.js" },
      { id: "docker", name: "Docker" },
      { id: "aws", name: "AWS" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "azure",
    name: "Azure",
    category: "Cloud Services",
    description: "Microsoft Azure is a cloud computing platform that offers a wide range of services including computing, analytics, storage, and networking.",
    experience: "I have 3+ years of experience with Azure, deploying and managing applications using services like Azure App Service, Azure Functions, Azure SQL Database, and Azure Storage. I've implemented CI/CD pipelines with Azure DevOps and managed infrastructure with Azure Resource Manager.",
    useCases: [
      "Cloud-native application hosting",
      "Serverless architectures with Azure Functions",
      "Database management with Azure SQL",
      "CI/CD pipelines with Azure DevOps"
    ],
    relatedSkills: [
      { id: "aws", name: "AWS" },
      { id: "devops", name: "DevOps" },
      { id: "cicd", name: "CI/CD" }
    ]
  },
  {
    id: "firebase",
    name: "Firebase",
    category: "Cloud Services",
    description: "Firebase is Google's mobile and web application development platform that provides tools and infrastructure to help developers build high-quality apps.",
    experience: "I have 3+ years of experience with Firebase, building real-time applications with Firestore, implementing authentication, and utilizing Cloud Functions. I've also worked with Firebase Hosting, Storage, and Analytics.",
    useCases: [
      "Real-time database applications",
      "User authentication and authorization",
      "Serverless backend with Cloud Functions",
      "Static website hosting"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "authentication", name: "Authentication" },
      { id: "nodejs", name: "Node.js" }
    ]
  },
  {
    id: "oauth",
    name: "OAuth",
    category: "Security",
    description: "OAuth is an open standard for access delegation, commonly used as a way for users to grant websites or applications access to their information without giving them passwords.",
    experience: "I have 4+ years of experience implementing OAuth 2.0 authentication flows in web and mobile applications. I've worked with various OAuth providers including Google, Facebook, GitHub, and custom OAuth servers.",
    useCases: [
      "Social login integration",
      "API authorization",
      "Single sign-on (SSO) systems",
      "Delegated access to resources"
    ],
    relatedSkills: [
      { id: "authentication", name: "Authentication" },
      { id: "jwt", name: "JWT" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "websecurity",
    name: "Web Security",
    category: "Security",
    description: "Web Security encompasses practices and technologies for protecting web applications from various threats and vulnerabilities, ensuring data confidentiality, integrity, and availability.",
    experience: "I have 5+ years of experience implementing security best practices in web applications, including protection against XSS, CSRF, SQL injection, and other OWASP Top 10 vulnerabilities. I've conducted security audits and implemented secure coding practices.",
    useCases: [
      "Secure authentication systems",
      "Data encryption and protection",
      "Input validation and sanitization",
      "Security headers and CSP implementation"
    ],
    relatedSkills: [
      { id: "authentication", name: "Authentication" },
      { id: "jwt", name: "JWT" },
      { id: "oauth", name: "OAuth" }
    ]
  },
  {
    id: "vue",
    name: "Vue.js",
    category: "Frontend",
    description: "Vue.js is a progressive JavaScript framework for building user interfaces. It's designed to be incrementally adoptable and can be integrated into projects that use other JavaScript libraries.",
    experience: "I have 2+ years of experience with Vue.js, building single-page applications and interactive components. I'm familiar with Vue's reactivity system, component architecture, Vuex for state management, and Vue Router.",
    useCases: [
      "Single-page applications",
      "Progressive enhancement of existing pages",
      "Interactive dashboards and interfaces",
      "Prototyping and rapid development"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "javascript", name: "JavaScript" },
      { id: "typescript", name: "TypeScript" }
    ]
  },
  {
    id: "svelte",
    name: "Svelte",
    category: "Frontend",
    description: "Svelte is a radical new approach to building user interfaces. Whereas traditional frameworks like React and Vue do the bulk of their work in the browser, Svelte shifts that work into a compile step that happens when you build your app.",
    experience: "I have 1+ year of experience with Svelte, building web applications and components. I appreciate Svelte's simplicity, reactivity model, and how it eliminates the virtual DOM overhead.",
    useCases: [
      "High-performance web applications",
      "Interactive UI components",
      "Animations and transitions",
      "Small to medium-sized projects"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "vue", name: "Vue.js" },
      { id: "javascript", name: "JavaScript" }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    description: "JavaScript is a high-level, interpreted programming language that conforms to the ECMAScript specification. It's a core technology of the World Wide Web and enables interactive web pages.",
    experience: "I have 7+ years of experience with JavaScript, building web applications, manipulating the DOM, working with APIs, and implementing complex business logic. I'm proficient with modern JavaScript features, asynchronous programming, and functional programming concepts.",
    useCases: [
      "Client-side web development",
      "Server-side development with Node.js",
      "Single-page applications",
      "Interactive UI components"
    ],
    relatedSkills: [
      { id: "typescript", name: "TypeScript" },
      { id: "react", name: "React" },
      { id: "nodejs", name: "Node.js" }
    ],
    projects: [
      {
        slug: "ecommerce-platform",
        title: "E-commerce Platform",
        description: "A full-featured e-commerce platform built with JavaScript and modern frameworks"
      }
    ]
  },
  {
    id: "terraform",
    name: "Terraform",
    category: "DevOps",
    description: "Terraform is an open-source infrastructure as code software tool that enables you to safely and predictably create, change, and improve infrastructure.",
    experience: "I have 2+ years of experience with Terraform, managing cloud infrastructure across AWS, Azure, and GCP. I've implemented infrastructure as code practices, created reusable modules, and automated infrastructure deployments.",
    useCases: [
      "Infrastructure as code",
      "Multi-cloud deployments",
      "Environment consistency",
      "Automated infrastructure provisioning"
    ],
    relatedSkills: [
      { id: "aws", name: "AWS" },
      { id: "azure", name: "Azure" },
      { id: "devops", name: "DevOps" },
      { id: "cicd", name: "CI/CD" }
    ]
  },
  {
    id: "githubactions",
    name: "GitHub Actions",
    category: "DevOps",
    description: "GitHub Actions is a CI/CD platform that allows you to automate your build, test, and deployment pipeline directly from your GitHub repository.",
    experience: "I have 3+ years of experience with GitHub Actions, automating workflows for testing, building, and deploying applications. I've created custom actions, implemented matrix builds, and optimized CI/CD pipelines for various project types.",
    useCases: [
      "Continuous integration and testing",
      "Automated deployments",
      "Code quality checks",
      "Release management"
    ],
    relatedSkills: [
      { id: "git", name: "Git" },
      { id: "cicd", name: "CI/CD" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "reactnative",
    name: "React Native",
    category: "Mobile Development",
    description: "React Native is a framework for building native mobile applications using React and JavaScript. It allows developers to use a single codebase for iOS and Android apps.",
    experience: "I have 2+ years of experience with React Native, building cross-platform mobile applications with native-like performance. I've worked with navigation, state management, native modules, and app deployment to app stores.",
    useCases: [
      "Cross-platform mobile applications",
      "Native-like user experiences",
      "Code sharing between web and mobile",
      "Rapid mobile app development"
    ],
    relatedSkills: [
      { id: "react", name: "React" },
      { id: "javascript", name: "JavaScript" },
      { id: "typescript", name: "TypeScript" }
    ]
  },
  {
    id: "flutter",
    name: "Flutter",
    category: "Mobile Development",
    description: "Flutter is Google's UI toolkit for building beautiful, natively compiled applications for mobile, web, and desktop from a single codebase using the Dart programming language.",
    experience: "I have 1+ year of experience with Flutter, developing cross-platform applications with a focus on beautiful UIs and smooth animations. I've worked with state management solutions, navigation, and platform-specific integrations.",
    useCases: [
      "Cross-platform mobile applications",
      "Highly customized UIs",
      "Animations and transitions",
      "MVP and prototype development"
    ],
    relatedSkills: [
      { id: "reactnative", name: "React Native" },
      { id: "typescript", name: "TypeScript" }
    ]
  },
  {
    id: "python",
    name: "Python",
    category: "Data Science",
    description: "Python is a high-level, interpreted programming language known for its readability and versatility, particularly popular in data science, machine learning, and backend development.",
    experience: "I have 5+ years of experience with Python, developing data analysis pipelines, machine learning models, and backend services. I'm proficient with libraries like NumPy, Pandas, scikit-learn, TensorFlow, and Flask.",
    useCases: [
      "Data analysis and visualization",
      "Machine learning model development",
      "Backend web development",
      "Process automation and scripting"
    ],
    relatedSkills: [
      { id: "datascience", name: "Data Science" },
      { id: "machinelearning", name: "Machine Learning" },
      { id: "nodejs", name: "Node.js" }
    ]
  },
  {
    id: "datascience",
    name: "Data Science",
    category: "Data Science",
    description: "Data Science is an interdisciplinary field that uses scientific methods, processes, algorithms, and systems to extract knowledge and insights from structured and unstructured data.",
    experience: "I have 3+ years of experience in data science, working on projects involving data analysis, visualization, statistical modeling, and machine learning. I've used tools like Python, R, SQL, and various visualization libraries.",
    useCases: [
      "Exploratory data analysis",
      "Predictive modeling",
      "Data visualization and reporting",
      "Business intelligence"
    ],
    relatedSkills: [
      { id: "python", name: "Python" },
      { id: "machinelearning", name: "Machine Learning" },
      { id: "postgresql", name: "PostgreSQL" }
    ]
  },
  {
    id: "machinelearning",
    name: "Machine Learning",
    category: "Data Science",
    description: "Machine Learning is a subset of artificial intelligence that focuses on building systems that learn from data, identify patterns, and make decisions with minimal human intervention.",
    experience: "I have 2+ years of experience implementing machine learning models for classification, regression, clustering, and recommendation systems. I've worked with libraries like scikit-learn, TensorFlow, and PyTorch.",
    useCases: [
      "Predictive analytics",
      "Image and speech recognition",
      "Natural language processing",
      "Recommendation systems"
    ],
    relatedSkills: [
      { id: "python", name: "Python" },
      { id: "datascience", name: "Data Science" }
    ]
  },
  {
    id: "redis",
    name: "Redis",
    category: "Databases",
    description: "Redis is an open-source, in-memory data structure store used as a database, cache, message broker, and streaming engine.",
    experience: "I have 3+ years of experience using Redis for caching, session storage, pub/sub messaging, and as a primary database for specific use cases. I've implemented Redis in high-traffic applications to improve performance and reduce database load.",
    useCases: [
      "Caching and performance optimization",
      "Session storage",
      "Real-time analytics",
      "Message queuing and pub/sub"
    ],
    relatedSkills: [
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mongodb", name: "MongoDB" },
      { id: "nodejs", name: "Node.js" }
    ]
  },
  {
    id: "elasticsearch",
    name: "Elasticsearch",
    category: "Databases",
    description: "Elasticsearch is a distributed, RESTful search and analytics engine capable of addressing a growing number of use cases.",
    experience: "I have 2+ years of experience implementing Elasticsearch for full-text search, log analysis, and real-time analytics. I've worked with the ELK stack (Elasticsearch, Logstash, Kibana) for log management and monitoring.",
    useCases: [
      "Full-text search functionality",
      "Log and event data analysis",
      "Application performance monitoring",
      "Real-time analytics dashboards"
    ],
    relatedSkills: [
      { id: "mongodb", name: "MongoDB" },
      { id: "postgresql", name: "PostgreSQL" },
      { id: "datascience", name: "Data Science" }
    ]
  },
  {
    id: "graphdatabases",
    name: "Graph Databases",
    category: "Databases",
    description: "Graph databases are designed to store and navigate relationships between data, making them ideal for connected data and complex queries.",
    experience: "I have 1+ year of experience working with graph databases like Neo4j, implementing solutions for social networks, recommendation engines, and knowledge graphs. I'm proficient with Cypher query language and graph data modeling.",
    useCases: [
      "Social network analysis",
      "Recommendation engines",
      "Fraud detection",
      "Knowledge graphs and semantic web"
    ],
    relatedSkills: [
      { id: "postgresql", name: "PostgreSQL" },
      { id: "mongodb", name: "MongoDB" },
      { id: "datascience", name: "Data Science" }
    ]
  },
  {
    id: "php",
    name: "PHP",
    category: "Backend",
    description: "PHP is a popular general-purpose scripting language especially suited for web development. It's fast, flexible, and pragmatic, powering everything from blogs to the most popular websites in the world.",
    experience: "I have 4+ years of experience with PHP, developing web applications, content management systems, and APIs. I'm proficient with modern PHP practices, object-oriented programming, and frameworks like Laravel and Symfony.",
    useCases: [
      "Server-side web development",
      "Content management systems",
      "API development",
      "E-commerce platforms"
    ],
    relatedSkills: [
      { id: "laravel", name: "Laravel" },
      { id: "mysql", name: "MySQL" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "laravel",
    name: "Laravel",
    category: "Backend",
    description: "Laravel is a PHP web application framework with expressive, elegant syntax. It provides tools needed for large, robust applications, including simple routing, powerful ORM, and comprehensive authentication.",
    experience: "I have 3+ years of experience with Laravel, building full-stack web applications, RESTful APIs, and content management systems. I've implemented complex features like authentication, real-time notifications, and job queuing.",
    useCases: [
      "Full-stack web applications",
      "RESTful API development",
      "Content management systems",
      "E-commerce platforms"
    ],
    relatedSkills: [
      { id: "php", name: "PHP" },
      { id: "mysql", name: "MySQL" },
      { id: "restApi", name: "REST API" }
    ]
  },
  {
    id: "nginx",
    name: "Nginx",
    category: "DevOps",
    description: "Nginx is a high-performance web server, reverse proxy, and load balancer known for its high concurrency, stability, rich feature set, and low resource consumption.",
    experience: "I have 4+ years of experience configuring and managing Nginx for various web applications. I've implemented load balancing, reverse proxy configurations, SSL/TLS setup, and performance optimization for high-traffic websites.",
    useCases: [
      "Web server for static and dynamic content",
      "Reverse proxy for application servers",
      "Load balancing for distributed systems",
      "SSL/TLS termination and security enhancement"
    ],
    relatedSkills: [
      { id: "docker", name: "Docker" },
      { id: "server", name: "Server" },
      { id: "devops", name: "DevOps" }
    ]
  },
  {
    id: "mysql",
    name: "MySQL",
    category: "Databases",
    description: "MySQL is one of the world's most popular open-source relational database management systems, known for its reliability, performance, and ease of use.",
    experience: "I have 5+ years of experience with MySQL, designing database schemas, optimizing queries, and implementing data models. I've worked with replication, clustering, and performance tuning for high-traffic applications.",
    useCases: [
      "Relational data storage",
      "Web application backends",
      "Content management systems",
      "E-commerce platforms"
    ],
    relatedSkills: [
      { id: "postgresql", name: "PostgreSQL" },
      { id: "php", name: "PHP" },
      { id: "laravel", name: "Laravel" }
    ]
  }
]; 