import React from "react";
import { ArrowLeft, Github, ExternalLink, Calendar, Code, Users, Mail } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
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
    slug: "ecommerce-platform",
    titleKey: "projects.projectData.ecommerce.title",
    descriptionKey: "projects.projectData.ecommerce.description",
    longDescriptionKey: "projects.projectData.ecommerce.longDescription",
    screenshots: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=1000&auto=format&fit=crop"
    ],
    tags: ["skills.react", "skills.nodejs", "skills.postgresql", "projects.tags.stripe", "skills.redux", "skills.express"],
    links: {
      github: "https://github.com/username/ecommerce-platform",
      live: "https://ecommerce-platform-demo.com"
    },
    features: [
      "projects.featureItems.userAuth",
      "projects.featureItems.productCatalog",
      "projects.featureItems.shoppingCart",
      "projects.featureItems.paymentProcessing",
      "projects.featureItems.orderTracking",
      "projects.featureItems.adminDashboard",
      "projects.featureItems.salesAnalytics"
    ],
    techStack: {
      frontend: ["skills.react", "skills.typescript", "skills.redux", "skills.tailwindcss"],
      backend: ["skills.nodejs", "skills.express", "skills.postgresql"],
      deployment: ["skills.docker", "skills.aws", "skills.cicd"]
    },
    timelineKey: "projects.timelineValues.threeMonths",
    teamKey: "projects.teamValues.threeDevs",
    challenges: [
      "projects.challengeItems.realTimeInventory",
      "projects.challengeItems.securePayment",
      "projects.challengeItems.dbOptimization"
    ],
    solutions: [
      "projects.solutionItems.websockets",
      "projects.solutionItems.stripeIntegration",
      "projects.solutionItems.dbIndexing"
    ]
  },
  "2": {
    id: "2",
    slug: "task-management-app",
    titleKey: "projects.projectData.taskManagement.title",
    descriptionKey: "projects.projectData.taskManagement.description",
    longDescriptionKey: "projects.projectData.taskManagement.longDescription",
    screenshots: [
      "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop"
    ],
    tags: ["skills.typescript", "skills.nextjs", "skills.mongodb", "projects.tags.websockets", "projects.tags.reactQuery", "skills.express"],
    links: {
      github: "https://github.com/username/task-management-app",
      live: "https://task-management-demo.com"
    },
    features: [
      "projects.featureItems.dragDrop",
      "projects.featureItems.realTimeCollab",
      "projects.featureItems.teamWorkspaces",
      "projects.featureItems.taskComments",
      "projects.featureItems.customWorkflows",
      "projects.featureItems.calendarViews",
      "projects.featureItems.analyticsBoard"
    ],
    techStack: {
      frontend: ["skills.typescript", "skills.nextjs", "projects.tags.reactQuery", "skills.tailwindcss"],
      backend: ["skills.nodejs", "skills.express", "skills.mongodb", "projects.tags.socketio"],
      deployment: ["projects.tags.vercel", "projects.tags.mongodbAtlas", "projects.tags.githubActions"]
    },
    timelineKey: "projects.timelineValues.fourMonths",
    teamKey: "projects.teamValues.twoDevs",
    challenges: [
      "projects.challengeItems.realTimePerformance",
      "projects.challengeItems.permissionSystem",
      "projects.challengeItems.dragDropInterface"
    ],
    solutions: [
      "projects.solutionItems.socketio",
      "projects.solutionItems.roleBasedAccess",
      "projects.solutionItems.responsiveDragDrop"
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
        <ProjectCarousel images={project.screenshots} />
        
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
                        <span className="mr-2 mt-1 text-red-500">●</span>
                        {tDynamic(challenge)}
                      </li>
                    ))}
                  </ul>
                  
                  <Separator className="my-4" />
                  
                  <h3 className="font-semibold text-lg mb-4">{t('projects:solutions')}</h3>
                  <ul className="space-y-2">
                    {project.solutions.map((solution, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 mt-1 text-blue-500">●</span>
                        {tDynamic(solution)}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
        
        {/* Contact CTA */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg text-center">
          <h3 className="text-xl font-semibold mb-2">{t('projects:contactCTA')}</h3>
          <p className="mb-4">{t('projects:interestedWorking')}</p>
          <a href={socialLinks.email}>
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              {t('projects:contactUs')}
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails; 