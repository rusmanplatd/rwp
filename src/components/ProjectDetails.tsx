import React from "react";
import { ArrowLeft, Github, ExternalLink, Calendar, Code, Users, Tag, Youtube, Twitter, Instagram, Send, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import ProjectCarousel from "./ProjectCarousel";

// Social media links
const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
  telegram: "https://t.me/username",
  email: "mailto:contact@example.com"
};

interface ProjectDetailsProps {
  projectId?: string;
  onBack: () => void;
}

// Project data
const projects = {
  "1": {
    id: "1",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, user authentication, and payment processing.",
    longDescription: `
      This e-commerce platform was built to provide a seamless shopping experience for users while giving store owners powerful tools to manage their inventory, orders, and customer relationships.
      
      The application features a responsive design that works across all devices, real-time inventory updates, secure payment processing with Stripe, and comprehensive admin dashboard with sales analytics.
      
      The frontend is built with React and TypeScript, utilizing modern React patterns like hooks and context for state management. The backend uses Node.js with Express, connected to a PostgreSQL database for data persistence.
    `,
    screenshots: [
      "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600267204091-5c1ab8b10c02?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1607082349566-187342175e2f?q=80&w=1000&auto=format&fit=crop"
    ],
    tags: ["React", "Node.js", "PostgreSQL", "Stripe", "Redux", "Express"],
    links: {
      github: "https://github.com/username/ecommerce-platform",
      live: "https://ecommerce-platform-demo.com"
    },
    features: [
      "User authentication and profiles",
      "Product catalog with categories and search",
      "Shopping cart and checkout process",
      "Payment processing with Stripe",
      "Order tracking and history",
      "Admin dashboard for inventory management",
      "Sales analytics and reporting"
    ],
    techStack: {
      frontend: ["React", "TypeScript", "Redux", "Tailwind CSS"],
      backend: ["Node.js", "Express", "PostgreSQL"],
      deployment: ["Docker", "AWS", "CI/CD Pipeline"]
    },
    timeline: "3 months",
    team: "3 developers",
    challenges: [
      "Implementing real-time inventory updates across multiple sessions",
      "Building a secure payment processing system",
      "Optimizing database queries for large product catalogs"
    ],
    solutions: [
      "Used WebSockets for real-time updates between clients",
      "Integrated Stripe's secure payment API with custom checkout flow",
      "Implemented database indexing and query caching strategies"
    ]
  },
  "2": {
    id: "2",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team workspaces, and analytics dashboard.",
    longDescription: `
      This task management application was designed to help teams collaborate effectively and track project progress in real-time. It provides a centralized platform for managing tasks, assigning responsibilities, and monitoring team productivity.
      
      The app features a drag-and-drop interface for easy task organization, real-time updates using WebSockets, customizable workflows, and detailed analytics to track team performance.
      
      The frontend is built with TypeScript and Next.js for optimal performance and SEO, while the backend uses MongoDB for flexible data storage and real-time capabilities.
    `,
    screenshots: [
      "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1611224885990-ab7363d1f2a9?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=1000&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=1000&auto=format&fit=crop"
    ],
    tags: ["TypeScript", "Next.js", "MongoDB", "WebSockets", "React Query", "Express"],
    links: {
      github: "https://github.com/username/task-management-app",
      live: "https://task-management-demo.com"
    },
    features: [
      "Drag-and-drop task management",
      "Real-time collaboration",
      "Team workspaces and permissions",
      "Task comments and attachments",
      "Customizable workflows and labels",
      "Calendar and timeline views",
      "Performance analytics dashboard"
    ],
    techStack: {
      frontend: ["TypeScript", "Next.js", "React Query", "TailwindCSS"],
      backend: ["Node.js", "Express", "MongoDB", "Socket.io"],
      deployment: ["Vercel", "MongoDB Atlas", "GitHub Actions"]
    },
    timeline: "4 months",
    team: "2 developers",
    challenges: [
      "Implementing real-time updates without performance degradation",
      "Building a flexible permission system for different team roles",
      "Creating an intuitive drag-and-drop interface across devices"
    ],
    solutions: [
      "Used Socket.io with optimized event handling for real-time updates",
      "Developed a role-based access control system with granular permissions",
      "Implemented a responsive drag-and-drop system with touch support"
    ]
  }
};

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ projectId, onBack }) => {
  // Get the project data based on the projectId
  const project = projectId ? projects[projectId as keyof typeof projects] : projects["1"];

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Projects
      </Button>
      
      <div className="grid grid-cols-1 gap-8">
        {/* Project Header */}
        <div>
          <h1 className="text-3xl font-bold mb-2">{project.title}</h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((tag, index) => (
              <Badge key={index} variant="secondary">{tag}</Badge>
            ))}
          </div>
          <div className="flex gap-4">
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Github className="mr-2 h-4 w-4" />
                View Source
              </Button>
            </a>
            <a href={project.links.live} target="_blank" rel="noopener noreferrer">
              <Button size="sm">
                <ExternalLink className="mr-2 h-4 w-4" />
                Live Demo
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
                <h3 className="font-medium">Timeline</h3>
              </div>
              <p>{project.timeline}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Code className="h-5 w-5 text-gray-500" />
                <h3 className="font-medium">Tech Stack</h3>
              </div>
              <div className="flex flex-wrap gap-1">
                {project.techStack.frontend.map((tech, index) => (
                  <Badge key={index} variant="outline">{tech}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-gray-500" />
                <h3 className="font-medium">Team Size</h3>
              </div>
              <p>{project.team}</p>
            </CardContent>
          </Card>
        </div>
        
        {/* Project Details Tabs */}
        <Tabs defaultValue="overview" className="mt-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="challenges">Challenges & Solutions</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <p className="whitespace-pre-line text-gray-700 dark:text-gray-300 leading-relaxed">
                  {project.longDescription}
                </p>
                <Separator className="my-6" />
                <h3 className="font-semibold mb-3">Tech Stack Details</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Frontend</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.frontend.map((tech, index) => (
                        <Badge key={index}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Backend</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.backend.map((tech, index) => (
                        <Badge key={index}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-500 mb-2">Deployment</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.deployment.map((tech, index) => (
                        <Badge key={index}>{tech}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="features" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <Tag className="h-5 w-5 text-blue-500 mr-2 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="challenges" className="mt-4">
            <Card>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-3">Challenges</h3>
                    <ul className="space-y-2">
                      {project.challenges.map((challenge, index) => (
                        <li key={index} className="flex items-start">
                          <div className="h-5 w-5 rounded-full bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 flex items-center justify-center mr-2 mt-0.5">
                            <span className="text-xs font-bold">{index + 1}</span>
                          </div>
                          <span>{challenge}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Separator />
                  <div>
                    <h3 className="font-semibold mb-3">Solutions</h3>
                    <ul className="space-y-2">
                      {project.solutions.map((solution, index) => (
                        <li key={index} className="flex items-start">
                          <div className="h-5 w-5 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-300 flex items-center justify-center mr-2 mt-0.5">
                            <span className="text-xs font-bold">{index + 1}</span>
                          </div>
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Contact Section */}
        <Card className="mt-8">
          <CardContent className="pt-6">
            <h3 className="font-semibold text-lg mb-4">Get in Touch</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Interested in discussing this project or have questions? Feel free to reach out!
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href={socialLinks.email} className="flex-1">
                <Button className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  Contact Me
                </Button>
              </a>
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" className="w-full">
                  <Github className="mr-2 h-4 w-4" />
                  View Source Code
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 dark:text-gray-400 py-8 mt-8 border-t">
        <div className="flex justify-center gap-4 mb-4">
          <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <Github className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
          <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Linkedin className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
          <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <Twitter className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
          <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
            <Youtube className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <Instagram className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
          <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
            <Send className="h-5 w-5 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300" />
          </a>
        </div>
        <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ProjectDetails; 