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
import { Badge } from "./ui/badge";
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

// Project preview data
const projectPreviews = {
  "1": {
    slug: "ecommerce-platform",
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, user authentication, and payment processing.",
    screenshot: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"]
  },
  "2": {
    slug: "task-management-app",
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team workspaces, and analytics dashboard.",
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
                {t('contact.contactMe')}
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
          <AvatarFallback>SE</AvatarFallback>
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
                <Badge>{tDynamic('skills.react')}</Badge>
                <Badge>{tDynamic('skills.typescript')}</Badge>
                <Badge>{tDynamic('skills.nextjs')}</Badge>
                <Badge>{tDynamic('skills.tailwindcss')}</Badge>
                <Badge>{tDynamic('skills.redux')}</Badge>
                <Badge>{tDynamic('skills.reactQuery')}</Badge>
                <Badge>{tDynamic('skills.htmlCss')}</Badge>
                <Badge>{tDynamic('skills.responsiveDesign')}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('portfolio.backend')}</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>{tDynamic('skills.nodejs')}</Badge>
                <Badge>{tDynamic('skills.express')}</Badge>
                <Badge>{tDynamic('skills.go')}</Badge>
                <Badge>{tDynamic('skills.postgresql')}</Badge>
                <Badge>{tDynamic('skills.mongodb')}</Badge>
                <Badge>{tDynamic('skills.restApi')}</Badge>
                <Badge>{tDynamic('skills.graphql')}</Badge>
                <Badge>{tDynamic('skills.docker')}</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">{t('portfolio.toolsPractices')}</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>{tDynamic('skills.git')}</Badge>
                <Badge>{tDynamic('skills.cicd')}</Badge>
                <Badge>{tDynamic('skills.aws')}</Badge>
                <Badge>{tDynamic('skills.kubernetes')}</Badge>
                <Badge>{tDynamic('skills.testing')}</Badge>
                <Badge>{tDynamic('skills.agile')}</Badge>
                <Badge>{tDynamic('skills.devops')}</Badge>
                <Badge>{tDynamic('skills.microservices')}</Badge>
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
                  alt="E-commerce Platform" 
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
                <h3 className="font-semibold text-lg">{projectPreviews["1"].title}</h3>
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
                {projectPreviews["1"].description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {projectPreviews["1"].tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tag}</Badge>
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
                  alt="Task Management App" 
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
                <h3 className="font-semibold text-lg">{projectPreviews["2"].title}</h3>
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
                {projectPreviews["2"].description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {projectPreviews["2"].tags.map((tag, index) => (
                  <Badge key={index} variant="outline">{tag}</Badge>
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
                  <div className="font-medium">TC</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.seniorSoftwareEngineer')}</h3>
                    <Badge variant="outline">2020 - Present</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.techCompanyInc')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.seniorDescription')}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">SC</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.softwareDeveloper')}</h3>
                    <Badge variant="outline">2018 - 2020</Badge>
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
                  <div className="font-medium">TU</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.masterComputerScience')}</h3>
                    <Badge variant="outline">2016 - 2018</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">{t('portfolio.techUniversity')}</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    {t('portfolio.masterDescription')}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">CU</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{t('portfolio.bachelorComputerScience')}</h3>
                    <Badge variant="outline">2012 - 2016</Badge>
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

      {/* Contact Section */}
      <section id="contact" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.6s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('contact.title')}</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {t('contact.contactIntro')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <Mail className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.email')}</p>
                  <a href={socialLinks.email} className="text-blue-600 dark:text-blue-400 hover:underline">
                    contact@example.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <Send className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t('contact.telegram')}</p>
                  <a href={socialLinks.telegram} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                    @username
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <Linkedin className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">LinkedIn</p>
                  <a href={socialLinks.linkedin} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                    linkedin.com/in/username
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-full">
                  <Github className="h-5 w-5 text-blue-600 dark:text-blue-300" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">GitHub</p>
                  <a href={socialLinks.github} className="text-blue-600 dark:text-blue-400 hover:underline" target="_blank" rel="noopener noreferrer">
                    github.com/username
                  </a>
                </div>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <a href={socialLinks.email} className="flex-1">
                <Button className="w-full">
                  <Mail className="mr-2 h-4 w-4" />
                  {t('contact.sendEmail')}
                </Button>
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button variant="outline" className="w-full">
                  <Linkedin className="mr-2 h-4 w-4" />
                  {t('contact.connectLinkedIn')}
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Social Media Section */}
      <section className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.7s" }}>
        <h2 className="text-2xl font-bold mb-6">{t('portfolio.followMe')}</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Github className="h-8 w-8" />
                <span className="text-sm">GitHub</span>
              </a>
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Linkedin className="h-8 w-8 text-blue-600" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href={socialLinks.twitter} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Twitter className="h-8 w-8 text-sky-500" />
                <span className="text-sm">Twitter</span>
              </a>
              <a href={socialLinks.youtube} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Youtube className="h-8 w-8 text-red-600" />
                <span className="text-sm">YouTube</span>
              </a>
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Instagram className="h-8 w-8 text-pink-600" />
                <span className="text-sm">Instagram</span>
              </a>
              <a href={socialLinks.telegram} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-2 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                <Send className="h-8 w-8 text-blue-500" />
                <span className="text-sm">Telegram</span>
              </a>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Portfolio; 