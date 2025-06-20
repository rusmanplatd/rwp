import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
// Import only the needed icons to reduce bundle size
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronDown, 
  Twitter, 
  Youtube,
  Instagram, 
  Send,
  AtSign
} from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// Social media links
export const socialLinks = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  youtube: "https://youtube.com",
  instagram: "https://instagram.com",
  telegram: "https://t.me/username",
  email: "mailto:contact@example.com"
};

// Project preview data with just the non-translatable parts
const projectPreviews = {
  "1": {
    slug: "ecommerce-platform",
    screenshot: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["skills.react", "skills.nodejs", "skills.postgresql", "projects.tags.stripe"]
  },
  "2": {
    slug: "task-management-app",
    screenshot: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    tags: ["skills.typescript", "skills.nextjs", "skills.mongodb", "projects.tags.websockets"]
  }
};

const Portfolio = () => {
  const { t } = useTranslation(['common', 'skills', 'home', 'projects']);
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 animate-slideUpFadeIn pt-20">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-blue-600">{t('common:portfolio.fullstack')}</span> {t('common:portfolio.softwareEngineer')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {t('common:portfolio.buildingRobust')}
          </p>
          <div className="flex gap-3">
            <a href={socialLinks.email}>
              <Button>
                <Mail className="mr-2 h-4 w-4" />
                {tDynamic('common:contact.contactMe')}
              </Button>
            </a>
            <Button variant="outline">
              <ChevronDown className="mr-2 h-4 w-4" />
              {t('common:portfolio.downloadCV')}
            </Button>
          </div>
          <div className="flex flex-wrap gap-4 pt-2">
            <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github className="h-6 w-6 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors" />
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin className="h-6 w-6 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-500 transition-colors" />
            </a>
            <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Twitter">
              <Twitter className="h-6 w-6 text-gray-600 hover:text-sky-500 dark:text-gray-400 dark:hover:text-sky-400 transition-colors" />
            </a>
            <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <Youtube className="h-6 w-6 text-gray-600 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-500 transition-colors" />
            </a>
            <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram className="h-6 w-6 text-gray-600 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-500 transition-colors" />
            </a>
            <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" aria-label="Telegram">
              <Send className="h-6 w-6 text-gray-600 hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400 transition-colors" />
            </a>
            <a href={socialLinks.email} aria-label="Email">
              <AtSign className="h-6 w-6 text-gray-600 hover:text-green-600 dark:text-gray-400 dark:hover:text-green-500 transition-colors" />
            </a>
          </div>
        </div>
        <Avatar className="w-48 h-48 border-4 border-white shadow-lg dark:border-gray-800">
          <AvatarImage src="https://avatars.githubusercontent.com/u/1234567" alt="Profile" />
          <AvatarFallback>{t('common:portfolio.avatarFallback')}</AvatarFallback>
        </Avatar>
      </section>

      {/* About Section */}
      <section id="about" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('home:aboutMe')}</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {t('home:aboutDescription')}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('home:skills')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('common:portfolio.frontend')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/react">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:react')}</Badge>
                </Link>
                <Link to="/skills/typescript">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:typescript')}</Badge>
                </Link>
                <Link to="/skills/javascript">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:javascript')}</Badge>
                </Link>
                <Link to="/skills/nextjs">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:nextjs')}</Badge>
                </Link>
                <Link to="/skills/vue">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:vue')}</Badge>
                </Link>
                <Link to="/skills/svelte">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:svelte')}</Badge>
                </Link>
                <Link to="/skills/tailwindcss">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:tailwindcss')}</Badge>
                </Link>
                <Link to="/skills/redux">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:redux')}</Badge>
                </Link>
                <Link to="/skills/reactQuery">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:reactQuery')}</Badge>
                </Link>
                <Link to="/skills/htmlCss">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:htmlCss')}</Badge>
                </Link>
                <Link to="/skills/responsiveDesign">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:responsiveDesign')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('common:portfolio.backend')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/nodejs">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:nodejs')}</Badge>
                </Link>
                <Link to="/skills/express">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:express')}</Badge>
                </Link>
                <Link to="/skills/go">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:go')}</Badge>
                </Link>
                <Link to="/skills/php">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:php')}</Badge>
                </Link>
                <Link to="/skills/laravel">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:laravel')}</Badge>
                </Link>
                <Link to="/skills/postgresql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:postgresql')}</Badge>
                </Link>
                <Link to="/skills/mysql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:mysql')}</Badge>
                </Link>
                <Link to="/skills/mongodb">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:mongodb')}</Badge>
                </Link>
                <Link to="/skills/restApi">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:restApi')}</Badge>
                </Link>
                <Link to="/skills/graphql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:graphql')}</Badge>
                </Link>
                <Link to="/skills/docker">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:docker')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('common:portfolio.devOps')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/git">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:git')}</Badge>
                </Link>
                <Link to="/skills/cicd">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:cicd')}</Badge>
                </Link>
                <Link to="/skills/aws">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:aws')}</Badge>
                </Link>
                <Link to="/skills/gcp">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:gcp')}</Badge>
                </Link>
                <Link to="/skills/kubernetes">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:kubernetes')}</Badge>
                </Link>
                <Link to="/skills/terraform">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:terraform')}</Badge>
                </Link>
                <Link to="/skills/monitoring">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills:monitoring')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('home:experience')}</h2>
        <Tabs defaultValue="experience">
          <TabsList className="mb-4">
            <TabsTrigger value="experience">{t('home:experience')}</TabsTrigger>
            <TabsTrigger value="education">{t('home:education')}</TabsTrigger>
          </TabsList>
          <TabsContent value="experience">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{t('common:portfolio.seniorSoftwareEngineer')}</h3>
                      <p className="text-sm text-gray-500">2020 - Present</p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{t('common:portfolio.techCompanyInc')}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {t('common:portfolio.seniorDescription')}
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{t('common:portfolio.softwareDeveloper')}</h3>
                      <p className="text-sm text-gray-500">2017 - 2020</p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{t('common:portfolio.softwareCompanyLtd')}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {t('common:portfolio.developerDescription')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="education">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{t('common:portfolio.masterComputerScience')}</h3>
                      <p className="text-sm text-gray-500">2015 - 2017</p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{t('common:portfolio.techUniversity')}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {t('common:portfolio.masterDescription')}
                  </p>
                </div>
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold">{t('common:portfolio.bachelorComputerScience')}</h3>
                      <p className="text-sm text-gray-500">2011 - 2015</p>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">{t('common:portfolio.computerUniversity')}</p>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300">
                    {t('common:portfolio.bachelorDescription')}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      {/* Featured Projects Section */}
      <section id="projects" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.5s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('projects:featuredProjects')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Object.entries(projectPreviews).map(([id, project]) => (
            <Card key={id} className="overflow-hidden">
              <div className="relative h-48">
                <img 
                  src={project.screenshot} 
                  alt={tDynamic('projects:screenshotAlt', { number: project.slug })} 
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-2">{tDynamic(`projects:${project.slug}.title`)}</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {tDynamic(`projects:${project.slug}.description`)}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">{tDynamic(tag)}</Badge>
                  ))}
                </div>
                <div className="flex justify-between">
                  <Link to={`/project/${project.slug}`}>
                    <Button variant="outline" size="sm">
                      <ExternalLink className="mr-2 h-3 w-3" />
                      {t('projects:viewDetails')}
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio; 