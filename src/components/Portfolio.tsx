import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronDown, 
  Image, 
  Youtube, 
  Twitter, 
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
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"]
  },
  "2": {
    slug: "task-management-app",
    screenshot: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    tags: ["TypeScript", "Next.js", "MongoDB", "WebSockets"]
  }
};

const Portfolio = () => {
  const { t } = useTranslation();
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 animate-slideUpFadeIn pt-20">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-blue-600">{t('portfolio.fullstack')}</span> {t('portfolio.softwareEngineer')}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {t('portfolio.buildingRobust')}
          </p>
          <div className="flex gap-3">
            <a href={socialLinks.email}>
              <Button>
                <Mail className="mr-2 h-4 w-4" />
                {tDynamic('contact.contactMe')}
              </Button>
            </a>
            <Button variant="outline">
              <ChevronDown className="mr-2 h-4 w-4" />
              {t('portfolio.downloadCV')}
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
          <AvatarFallback>{t('portfolio.avatarFallback')}</AvatarFallback>
        </Avatar>
      </section>

      {/* About Section */}
      <section id="about" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.2s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('portfolio.aboutMe')}</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              {t('portfolio.aboutDescription')}
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('portfolio.skills')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('portfolio.frontend')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/react">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.react')}</Badge>
                </Link>
                <Link to="/skills/typescript">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.typescript')}</Badge>
                </Link>
                <Link to="/skills/javascript">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.javascript')}</Badge>
                </Link>
                <Link to="/skills/nextjs">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.nextjs')}</Badge>
                </Link>
                <Link to="/skills/vue">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.vue')}</Badge>
                </Link>
                <Link to="/skills/svelte">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.svelte')}</Badge>
                </Link>
                <Link to="/skills/tailwindcss">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.tailwindcss')}</Badge>
                </Link>
                <Link to="/skills/redux">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.redux')}</Badge>
                </Link>
                <Link to="/skills/reactQuery">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.reactQuery')}</Badge>
                </Link>
                <Link to="/skills/htmlCss">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.htmlCss')}</Badge>
                </Link>
                <Link to="/skills/responsiveDesign">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.responsiveDesign')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('portfolio.backend')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/nodejs">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.nodejs')}</Badge>
                </Link>
                <Link to="/skills/express">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.express')}</Badge>
                </Link>
                <Link to="/skills/go">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.go')}</Badge>
                </Link>
                <Link to="/skills/php">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.php')}</Badge>
                </Link>
                <Link to="/skills/laravel">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.laravel')}</Badge>
                </Link>
                <Link to="/skills/postgresql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.postgresql')}</Badge>
                </Link>
                <Link to="/skills/mysql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.mysql')}</Badge>
                </Link>
                <Link to="/skills/mongodb">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.mongodb')}</Badge>
                </Link>
                <Link to="/skills/restApi">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.restApi')}</Badge>
                </Link>
                <Link to="/skills/graphql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.graphql')}</Badge>
                </Link>
                <Link to="/skills/docker">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.docker')}</Badge>
                </Link>
                <Link to="/skills/jwt">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.jwt')}</Badge>
                </Link>
                <Link to="/skills/authentication">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.authentication')}</Badge>
                </Link>
                <Link to="/skills/crud">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.crud')}</Badge>
                </Link>
                <Link to="/skills/server">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.server')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('portfolio.toolsPractices')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/git">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.git')}</Badge>
                </Link>
                <Link to="/skills/cicd">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.cicd')}</Badge>
                </Link>
                <Link to="/skills/githubactions">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.githubactions')}</Badge>
                </Link>
                <Link to="/skills/aws">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.aws')}</Badge>
                </Link>
                <Link to="/skills/azure">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.azure')}</Badge>
                </Link>
                <Link to="/skills/firebase">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.firebase')}</Badge>
                </Link>
                <Link to="/skills/kubernetes">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.kubernetes')}</Badge>
                </Link>
                <Link to="/skills/terraform">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.terraform')}</Badge>
                </Link>
                <Link to="/skills/nginx">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.nginx')}</Badge>
                </Link>
                <Link to="/skills/testing">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.testing')}</Badge>
                </Link>
                <Link to="/skills/agile">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.agile')}</Badge>
                </Link>
                <Link to="/skills/devops">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.devops')}</Badge>
                </Link>
                <Link to="/skills/microservices">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.microservices')}</Badge>
                </Link>
                <Link to="/skills/containers">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.containers')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{tDynamic('skills.categories.Mobile Development')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/reactnative">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.reactnative')}</Badge>
                </Link>
                <Link to="/skills/flutter">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.flutter')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{tDynamic('skills.categories.Security')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/websecurity">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.websecurity')}</Badge>
                </Link>
                <Link to="/skills/oauth">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.oauth')}</Badge>
                </Link>
                <Link to="/skills/authentication">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.authentication')}</Badge>
                </Link>
                <Link to="/skills/jwt">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.jwt')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{tDynamic('skills.categories.Data Science')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/python">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.python')}</Badge>
                </Link>
                <Link to="/skills/datascience">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.datascience')}</Badge>
                </Link>
                <Link to="/skills/machinelearning">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.machinelearning')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{tDynamic('skills.categories.Databases')}</h3>
              <div className="flex flex-wrap gap-2">
                <Link to="/skills/postgresql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.postgresql')}</Badge>
                </Link>
                <Link to="/skills/mongodb">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.mongodb')}</Badge>
                </Link>
                <Link to="/skills/mysql">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.mysql')}</Badge>
                </Link>
                <Link to="/skills/redis">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.redis')}</Badge>
                </Link>
                <Link to="/skills/elasticsearch">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.elasticsearch')}</Badge>
                </Link>
                <Link to="/skills/graphdatabases">
                  <Badge className="cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-800">{tDynamic('skills.graphdatabases')}</Badge>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('projects.featuredProjects')}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="overflow-hidden">
            <div className="h-48 bg-gray-100 dark:bg-gray-800 relative">
              {projectPreviews["1"].screenshot ? (
                <img 
                  src={projectPreviews["1"].screenshot} 
                  alt={tDynamic('portfolio.projects.ecommerce.title')} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                    const placeholder = document.createElement('div');
                    placeholder.className = 'text-gray-500 dark:text-gray-400 flex items-center justify-center';
                    placeholder.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                    target.parentElement!.appendChild(placeholder);
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Image className="h-8 w-8 text-gray-400" />
                </div>
              )}
            </div>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{tDynamic('portfolio.projects.ecommerce.title')}</h3>
                <div className="flex gap-2">
                  <a href="#" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {tDynamic('portfolio.projects.ecommerce.description')}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {projectPreviews["1"].tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tDynamic(`projects.tags.${tag.toLowerCase()}`) || tag}</Badge>
                ))}
              </div>
              <Link to={`/project/${projectPreviews["1"].slug}`}>
                <Button variant="outline" size="sm">
                  {t('projects.viewDetails')}
                </Button>
              </Link>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden">
            <div className="h-48 bg-gray-100 dark:bg-gray-800 relative">
              {projectPreviews["2"].screenshot ? (
                <img 
                  src={projectPreviews["2"].screenshot} 
                  alt={tDynamic('portfolio.projects.taskManagement.title')} 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                    const placeholder = document.createElement('div');
                    placeholder.className = 'text-gray-500 dark:text-gray-400 flex items-center justify-center';
                    placeholder.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                    target.parentElement!.appendChild(placeholder);
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Image className="h-8 w-8 text-gray-400" />
                </div>
              )}
            </div>
            <CardContent className="pt-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-lg">{tDynamic('portfolio.projects.taskManagement.title')}</h3>
                <div className="flex gap-2">
                  <a href="#" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    <Github className="h-5 w-5" />
                  </a>
                  <a href="#" className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                    <ExternalLink className="h-5 w-5" />
                  </a>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {tDynamic('portfolio.projects.taskManagement.description')}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {projectPreviews["2"].tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tDynamic(`projects.tags.${tag.toLowerCase()}`) || tag}</Badge>
                ))}
              </div>
              <Link to={`/project/${projectPreviews["2"].slug}`}>
                <Button variant="outline" size="sm">
                  {t('projects.viewDetails')}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.5s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('portfolio.experience')}</h2>
        <Tabs defaultValue="work">
          <TabsList className="mb-6">
            <TabsTrigger value="work">{t('portfolio.work')}</TabsTrigger>
            <TabsTrigger value="education">{t('portfolio.education')}</TabsTrigger>
          </TabsList>
          <TabsContent value="work">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">{tDynamic('portfolio.companyInitials.techCompany')}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.seniorSoftwareEngineer')}</h3>
                    <Badge variant="outline">{tDynamic('portfolio.dates.present')}</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.techCompanyInc')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.seniorDescription')}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">{tDynamic('portfolio.companyInitials.softwareCompany')}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.softwareDeveloper')}</h3>
                    <Badge variant="outline">{tDynamic('portfolio.dates.developer')}</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.softwareCompanyLtd')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.developerDescription')}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="education">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">{tDynamic('portfolio.companyInitials.techUniversity')}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.masterComputerScience')}</h3>
                    <Badge variant="outline">{tDynamic('portfolio.dates.master')}</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.techUniversity')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.masterDescription')}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">{tDynamic('portfolio.companyInitials.computerUniversity')}</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.bachelorComputerScience')}</h3>
                    <Badge variant="outline">{tDynamic('portfolio.dates.bachelor')}</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.computerUniversity')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.bachelorDescription')}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>
    </div>
  );
};

export default Portfolio; 