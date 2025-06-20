import React from "react";
import { ArrowLeft, Github, ExternalLink, Calendar, Code, Users, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import ProjectCarousel from "./ProjectCarousel";
import { socialLinks } from "./Footer";

interface ProjectDetailsProps {
  projectSlug?: string;
  onBack: () => void;
}

// Project data
export const projects = {
  "1": {
    id: "1",
    slug: "risk-management-app",
    titleKey: "projects.projectData.riskManagement.title",
    descriptionKey: "projects.projectData.riskManagement.description",
    longDescriptionKey: "projects.projectData.riskManagement.longDescription",
    screenshots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512758017271-d7b84c2113f1?q=80&w=1000&auto=format&fit=crop"
    ],
    screenshotCaptions: [
      "projects.captions.riskDashboard",
      "projects.captions.riskMatrix",
      "projects.captions.mitigationPlanning",
      "projects.captions.reportGeneration",
      "projects.captions.complianceFramework"
    ],
    tags: ["skills.react", "skills.typescript", "skills.nodejs", "skills.postgresql", "projects.tags.chartjs", "skills.express", "projects.tags.redis"],
    links: {
      github: "https://github.com/username/risk-management-platform",
      live: "https://enterprise-risk-platform-demo.com"
    },
    features: [
      "projects.featureItems.riskAssessment",
      "projects.featureItems.riskMatrix",
      "projects.featureItems.mitigationPlans",
      "projects.featureItems.riskDashboard",
      "projects.featureItems.reportGeneration",
      "projects.featureItems.userRoles",
      "projects.featureItems.auditTrail",
      "projects.featureItems.riskCategories",
      "projects.featureItems.notificationSystem",
      "projects.featureItems.documentManagement"
    ],
    techStack: {
      frontend: ["skills.react", "skills.typescript", "skills.tailwindcss", "projects.tags.chartjs", "projects.tags.jest", "projects.tags.cypress"],
      backend: ["skills.nodejs", "skills.express", "skills.postgresql", "projects.tags.redis"],
      deployment: ["skills.docker", "skills.aws", "skills.cicd"]
    },
    timelineKey: "projects.timelineValues.sixMonths",
    teamKey: "projects.teamValues.fullTeam",
    challenges: [
      "projects.challengeItems.dataVisualization",
      "projects.challengeItems.complexFiltering",
      "projects.challengeItems.realTimeUpdates",
      "projects.challengeItems.regulatoryCompliance",
      "projects.challengeItems.dataSecurity"
    ],
    solutions: [
      "projects.solutionItems.customDashboards",
      "projects.solutionItems.advancedFilters",
      "projects.solutionItems.websocketUpdates",
      "projects.solutionItems.complianceFramework",
      "projects.solutionItems.encryptionSystem"
    ],
    testimonials: [
      {
        quoteKey: "projects.testimonialsData.riskManagement.quote1",
        authorKey: "projects.testimonialsData.riskManagement.author1",
        roleKey: "projects.testimonialsData.riskManagement.role1",
        companyKey: "projects.testimonialsData.riskManagement.company1"
      },
      {
        quoteKey: "projects.testimonialsData.riskManagement.quote2",
        authorKey: "projects.testimonialsData.riskManagement.author2",
        roleKey: "projects.testimonialsData.riskManagement.role2",
        companyKey: "projects.testimonialsData.riskManagement.company2"
      }
    ]
  }
};

// Create a lookup object to find projects by slug
export const projectsBySlug = Object.values(projects).reduce((acc, project) => {
  acc[project.slug] = project;
  return acc;
}, {} as Record<string, typeof projects[keyof typeof projects]>);

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ projectSlug, onBack }) => {
  const { t } = useTranslation(['projects', 'skills']);
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  // Get the project data based on the projectSlug or default to the first project
  const project = projectSlug ? projectsBySlug[projectSlug] || Object.values(projects)[0] : Object.values(projects)[0];

  // Translate screenshot captions if available
  const translatedCaptions = project.screenshotCaptions 
    ? project.screenshotCaptions.map((captionKey: string) => tDynamic(captionKey))
    : undefined;

  return (
    <div className="container mx-auto px-4 py-8">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        {t('projects:backToProjects')}
      </Button>
      
      <div className="grid grid-cols-1 gap-8">
        {/* Project Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{tDynamic(project.titleKey)}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{tDynamic(project.descriptionKey)}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, index) => (
              <Badge key={index} variant="secondary">{tDynamic(tag)}</Badge>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Github className="mr-2 h-4 w-4" />
                {t('projects:viewSource')}
              </Button>
            </a>
            <a href={project.links.live} target="_blank" rel="noopener noreferrer">
              <Button size="sm">
                <ExternalLink className="mr-2 h-4 w-4" />
                {t('projects:liveDemo')}
              </Button>
            </a>
          </div>
        </div>
        
        {/* Project Screenshots Carousel */}
        <ProjectCarousel 
          images={project.screenshots} 
          captions={translatedCaptions}
        />
        
        {/* Project Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <h3 className="font-medium">{t('projects:timeline')}</h3>
              </div>
              <p>{tDynamic(project.timelineKey)}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Code className="h-5 w-5 text-gray-500" />
                <h3 className="font-medium">{t('projects:techStack')}</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <h4 className="text-sm text-gray-500 mb-1">{t('projects:frontend')}</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.frontend.map((tech, index) => (
                      <Badge key={index} variant="outline">{tDynamic(tech)}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 mb-1">{t('projects:backend')}</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.backend.map((tech, index) => (
                      <Badge key={index} variant="outline">{tDynamic(tech)}</Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm text-gray-500 mb-1">{t('projects:deployment')}</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.techStack.deployment.map((tech, index) => (
                      <Badge key={index} variant="outline">{tDynamic(tech)}</Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-gray-500" />
                <h3 className="font-medium">{t('projects:teamSize')}</h3>
              </div>
              <p>{tDynamic(project.teamKey)}</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Project Details */}
        <div>
          <Tabs defaultValue="overview">
            <TabsList className="mb-4">
              <TabsTrigger value="overview">{t('projects:overview')}</TabsTrigger>
              <TabsTrigger value="features">{t('projects:features')}</TabsTrigger>
              <TabsTrigger value="challenges">{t('projects:challengesSolutions')}</TabsTrigger>
              <TabsTrigger value="architecture">{t('projects:architecture')}</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Card>
                <CardContent className="pt-6 whitespace-pre-line">
                  {tDynamic(project.longDescriptionKey)}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="features">
              <Card>
                <CardContent className="pt-6">
                  <ul className="space-y-2">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1 text-green-500">✓</span>
                        {tDynamic(feature)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="challenges">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-4">{t('projects:challenges')}</h3>
                  <ul className="space-y-2 mb-6">
                    {project.challenges.map((challenge, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1 text-red-500">⚠</span>
                        {tDynamic(challenge)}
                      </li>
                    ))}
                  </ul>
                  
                  <h3 className="font-semibold text-lg mb-4">{t('projects:solutions')}</h3>
                  <ul className="space-y-2">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1 text-blue-500">✓</span>
                        {tDynamic(solution)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="architecture">
              <Card>
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-4">{t('projects:architectureOverview')}</h3>
                  <p className="mb-6">{t('projects:architectureDescription')}</p>
                  
                  <div className="overflow-auto">
                    <div className="architecture-diagram mx-auto max-w-full">
                      {/* Architecture diagram will be rendered here */}
                      <pre className="text-xs overflow-auto p-4 bg-gray-50 dark:bg-gray-800 rounded-md">
                        {`flowchart TB
    subgraph "Client Layer"
        UI["React UI<br/>(TypeScript)"]
        ChartJS["Chart.js & D3.js<br/>Visualizations"]
        UI --> ChartJS
    end
    
    subgraph "API Layer"
        API["Express API<br/>(Node.js)"]
        WebSockets["WebSocket Server<br/>(Real-time Updates)"]
        Auth["Authentication &<br/>Authorization"]
        API --> WebSockets
        API --> Auth
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL<br/>Database)]
        Redis[(Redis Cache<br/>Pub/Sub)]
        FileStore["Document<br/>Storage"]
        DB <--> Redis
        DB --> FileStore
    end
    
    subgraph "Infrastructure"
        Docker["Docker<br/>Containers"]
        AWS["AWS Cloud<br/>Services"]
        CI["CI/CD<br/>Pipeline"]
        Docker --> AWS
        CI --> Docker
    end
    
    UI <--> API
    API <--> DB
    WebSockets <--> Redis`}
                      </pre>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-4">
                    <div>
                      <h4 className="font-medium">{t('projects:clientLayer')}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects:clientLayerDescription')}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('projects:apiLayer')}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects:apiLayerDescription')}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('projects:dataLayer')}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects:dataLayerDescription')}</p>
                    </div>
                    <div>
                      <h4 className="font-medium">{t('projects:infrastructureLayer')}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{t('projects:infrastructureLayerDescription')}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Testimonials Section */}
        {project.testimonials && project.testimonials.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6">{t('projects:testimonialsTitle')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.testimonials.map((testimonial, index) => (
                <Card key={index} className="overflow-hidden">
                  <CardContent className="pt-6">
                    <div className="flex flex-col h-full">
                      <div className="mb-4">
                        <svg className="h-8 w-8 text-gray-400 mb-2" fill="currentColor" viewBox="0 0 32 32">
                          <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>
                        <p className="text-lg italic text-gray-700 dark:text-gray-300">{tDynamic(testimonial.quoteKey)}</p>
                      </div>
                      <div className="mt-auto">
                        <p className="font-semibold">{tDynamic(testimonial.authorKey)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {tDynamic(testimonial.roleKey)}, {tDynamic(testimonial.companyKey)}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
        
        {/* Contact Section */}
        <div className="mt-8">
          <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6 pb-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t('projects:contactCTA')}</h3>
                  <p className="text-gray-600 dark:text-gray-300 max-w-lg">
                    {t('projects:contactDescription')}
                  </p>
                </div>
                <div className="flex gap-4">
                  <a href={socialLinks.email}>
                    <Button>
                      <Mail className="mr-2 h-4 w-4" />
                      {t('projects:contactUs')}
                    </Button>
                  </a>
                  <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline">
                      <Github className="mr-2 h-4 w-4" />
                      {t('projects:viewGithub')}
                    </Button>
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails; 