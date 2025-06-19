import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// Temporary skill details until we create the skills.ts file
interface RelatedSkill {
  id: string;
  name: string;
}

interface Project {
  slug: string;
  title: string;
  description: string;
}

interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
  experience?: string;
  useCases?: string[];
  relatedSkills?: RelatedSkill[];
  projects?: Project[];
}

// Temporary function until we create the skills.ts file
const getSkillDetails = (skillId: string): Skill | null => {
  const skills: Record<string, Skill> = {
    "react": {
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
    "typescript": {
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
    }
  };
  
  return skills[skillId] || null;
};

const SkillDetailsPage = () => {
  const { skillId } = useParams<{ skillId: string }>();
  const { t } = useTranslation();
  
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  const skill = getSkillDetails(skillId || "");
  
  if (!skill) {
    return (
      <div className="container mx-auto py-12">
        <Helmet>
          <title>{tDynamic('skills.notFound')} | {t("portfolio.fullstack")}</title>
        </Helmet>
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-6">{tDynamic('skills.notFound')}</h1>
          <p className="mb-8">{tDynamic('skills.notFoundDescription')}</p>
          <Link to="/#skills">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {tDynamic('skills.backToSkills')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-12 animate-fadeIn">
      <Helmet>
        <title>{skill.name} | {t("portfolio.fullstack")}</title>
        <meta name="description" content={skill.description} />
      </Helmet>
      
      <div className="mb-8">
        <Link to="/#skills" className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {tDynamic('skills.backToSkills')}
        </Link>
        <h1 className="text-4xl font-bold mb-2">{skill.name}</h1>
        <Badge variant="outline" className="text-sm">{skill.category}</Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">{tDynamic('skills.about')}</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">{skill.description}</p>
              
              {skill.experience && (
                <>
                  <h3 className="text-xl font-semibold mb-3">{tDynamic('skills.experience')}</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">{skill.experience}</p>
                </>
              )}
              
              {skill.useCases && skill.useCases.length > 0 && (
                <>
                  <h3 className="text-xl font-semibold mb-3">{tDynamic('skills.useCases')}</h3>
                  <ul className="list-disc pl-5 mb-6 space-y-2">
                    {skill.useCases.map((useCase, index) => (
                      <li key={index} className="text-gray-700 dark:text-gray-300">{useCase}</li>
                    ))}
                  </ul>
                </>
              )}
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-xl font-semibold mb-4">{tDynamic('skills.relatedSkills')}</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {skill.relatedSkills && skill.relatedSkills.map((relatedSkill, index) => (
                  <Link to={`/skills/${relatedSkill.id}`} key={index}>
                    <Badge variant="outline" className="hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                      {relatedSkill.name}
                    </Badge>
                  </Link>
                ))}
              </div>
              
              {skill.projects && skill.projects.length > 0 && (
                <>
                  <h2 className="text-xl font-semibold mb-4">{tDynamic('skills.featuredProjects')}</h2>
                  <div className="space-y-3">
                    {skill.projects.map((project, index) => (
                      <Link to={`/project/${project.slug}`} key={index} className="block">
                        <div className="p-3 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                          <h3 className="font-medium">{project.title}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{project.description}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default SkillDetailsPage; 