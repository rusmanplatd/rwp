import React from "react";
import { Link } from "react-router-dom";
import { Github, Linkedin, Mail, ExternalLink, ChevronDown, Image } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";

// Project preview data
const projectPreviews = {
  "1": {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce platform with product catalog, shopping cart, user authentication, and payment processing.",
    screenshot: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1000&auto=format&fit=crop",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"]
  },
  "2": {
    title: "Task Management App",
    description: "A collaborative task management application with real-time updates, team workspaces, and analytics dashboard.",
    screenshot: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?q=80&w=1000&auto=format&fit=crop",
    tags: ["TypeScript", "Next.js", "MongoDB", "WebSockets"]
  }
};

const Portfolio = () => {
  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* Hero Section */}
      <section className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16 animate-slideUpFadeIn pt-20">
        <div className="space-y-4 max-w-2xl">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-blue-600">Fullstack</span> Software Engineer
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">
            Building robust, scalable, and user-friendly web applications with modern technologies.
          </p>
          <div className="flex gap-3">
            <Button>
              <Mail className="mr-2 h-4 w-4" />
              Contact Me
            </Button>
            <Button variant="outline">
              <ChevronDown className="mr-2 h-4 w-4" />
              Download CV
            </Button>
          </div>
          <div className="flex gap-4 pt-2">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-6 w-6 text-gray-600 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-6 w-6 text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-500 transition-colors" />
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
        <h2 className="text-2xl font-bold mb-6">About Me</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a passionate fullstack software engineer with expertise in building modern web applications. 
              With over 5 years of experience, I specialize in React, TypeScript, Node.js, and cloud technologies.
              I enjoy solving complex problems and creating elegant, efficient solutions that deliver exceptional user experiences.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.3s" }}>
        <h2 className="text-2xl font-bold mb-6">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>React</Badge>
                <Badge>TypeScript</Badge>
                <Badge>Next.js</Badge>
                <Badge>Tailwind CSS</Badge>
                <Badge>Redux</Badge>
                <Badge>React Query</Badge>
                <Badge>HTML/CSS</Badge>
                <Badge>Responsive Design</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">Backend</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>Node.js</Badge>
                <Badge>Express</Badge>
                <Badge>Go</Badge>
                <Badge>PostgreSQL</Badge>
                <Badge>MongoDB</Badge>
                <Badge>REST API</Badge>
                <Badge>GraphQL</Badge>
                <Badge>Docker</Badge>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <h3 className="font-semibold text-lg mb-4">Tools & Practices</h3>
              <div className="flex flex-wrap gap-2">
                <Badge>Git</Badge>
                <Badge>CI/CD</Badge>
                <Badge>AWS</Badge>
                <Badge>Kubernetes</Badge>
                <Badge>Testing</Badge>
                <Badge>Agile</Badge>
                <Badge>DevOps</Badge>
                <Badge>Microservices</Badge>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.4s" }}>
        <h2 className="text-2xl font-bold mb-6">Featured Projects</h2>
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
              <Link to="/project/1">
                <Button variant="outline" size="sm">
                  View Details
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
              <Link to="/project/2">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.5s" }}>
        <h2 className="text-2xl font-bold mb-6">Experience</h2>
        <Tabs defaultValue="work">
          <TabsList className="mb-6">
            <TabsTrigger value="work">Work</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
          </TabsList>
          <TabsContent value="work">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">TC</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">Senior Software Engineer</h3>
                    <Badge variant="outline">2020 - Present</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Tech Company Inc.</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    Led the development of multiple web applications, mentored junior developers, and implemented CI/CD pipelines.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">SC</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">Software Developer</h3>
                    <Badge variant="outline">2018 - 2020</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Software Company Ltd.</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    Developed and maintained web applications using React and Node.js, collaborated with design team on UI/UX improvements.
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
                    <h3 className="font-semibold">Master of Computer Science</h3>
                    <Badge variant="outline">2016 - 2018</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Tech University</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    Specialized in Software Engineering and Distributed Systems.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-md bg-gray-100 dark:bg-gray-800 flex items-center justify-center shrink-0">
                  <div className="font-medium">CU</div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">Bachelor of Science in Computer Science</h3>
                    <Badge variant="outline">2012 - 2016</Badge>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">Computer University</p>
                  <p className="mt-2 text-gray-700 dark:text-gray-300">
                    Graduated with honors. Focused on web development and algorithms.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mb-16 animate-slideUpFadeIn" style={{ animationDelay: "0.6s" }}>
        <h2 className="text-2xl font-bold mb-6">Contact</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
            </p>
            <div className="flex flex-col md:flex-row gap-4">
              <Button className="flex-1">
                <Mail className="mr-2 h-4 w-4" />
                Send Email
              </Button>
              <Button variant="outline" className="flex-1">
                <Linkedin className="mr-2 h-4 w-4" />
                Connect on LinkedIn
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="text-center text-gray-500 dark:text-gray-400 py-8 border-t">
        <p>© {new Date().getFullYear()} Developer Portfolio. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Portfolio; 