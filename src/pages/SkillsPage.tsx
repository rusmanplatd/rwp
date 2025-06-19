import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

// Temporary skill data until we create the skills.ts file
interface Skill {
  id: string;
  name: string;
  category: string;
  description: string;
}

const skillsData: Skill[] = [
  // Frontend
  { id: "react", name: "React", category: "Frontend", description: "A JavaScript library for building user interfaces" },
  { id: "typescript", name: "TypeScript", category: "Frontend", description: "A strongly typed programming language that builds on JavaScript" },
  { id: "nextjs", name: "Next.js", category: "Frontend", description: "A React framework with hybrid static & server rendering" },
  { id: "tailwindcss", name: "Tailwind CSS", category: "Frontend", description: "A utility-first CSS framework" },
  { id: "redux", name: "Redux", category: "Frontend", description: "A predictable state container for JavaScript apps" },
  { id: "reactQuery", name: "React Query", category: "Frontend", description: "A data-fetching and state management library for React" },
  { id: "htmlCss", name: "HTML/CSS", category: "Frontend", description: "Core technologies for building web pages" },
  { id: "responsiveDesign", name: "Responsive Design", category: "Frontend", description: "Design approach for optimal viewing across devices" },
  
  // Backend
  { id: "nodejs", name: "Node.js", category: "Backend", description: "A JavaScript runtime for server-side development" },
  { id: "express", name: "Express", category: "Backend", description: "A minimal web application framework for Node.js" },
  { id: "go", name: "Go", category: "Backend", description: "A statically typed, compiled programming language" },
  { id: "postgresql", name: "PostgreSQL", category: "Backend", description: "A powerful, open-source object-relational database system" },
  { id: "mongodb", name: "MongoDB", category: "Backend", description: "A document-oriented NoSQL database" },
  { id: "restApi", name: "REST API", category: "Backend", description: "An architectural style for designing networked applications" },
  { id: "graphql", name: "GraphQL", category: "Backend", description: "A query language for APIs and runtime for executing queries" },
  { id: "docker", name: "Docker", category: "Backend", description: "A platform for developing and running applications in containers" },
  
  // Tools & Practices
  { id: "git", name: "Git", category: "Tools & Practices", description: "A distributed version control system" },
  { id: "cicd", name: "CI/CD", category: "Tools & Practices", description: "Continuous integration and continuous deployment" },
  { id: "aws", name: "AWS", category: "Tools & Practices", description: "Amazon Web Services cloud platform" },
  { id: "kubernetes", name: "Kubernetes", category: "Tools & Practices", description: "An open-source container orchestration platform" },
  { id: "testing", name: "Testing", category: "Tools & Practices", description: "Process of evaluating software quality" },
  { id: "agile", name: "Agile", category: "Tools & Practices", description: "Iterative approach to project management and software development" },
  { id: "devops", name: "DevOps", category: "Tools & Practices", description: "Set of practices combining software development and IT operations" },
  { id: "microservices", name: "Microservices", category: "Tools & Practices", description: "Architectural style structuring applications as collections of services" }
];

// Group skills by category
const getSkillsByCategory = () => {
  const skillsByCategory: Record<string, Skill[]> = {};
  
  skillsData.forEach(skill => {
    if (!skillsByCategory[skill.category]) {
      skillsByCategory[skill.category] = [];
    }
    skillsByCategory[skill.category].push(skill);
  });
  
  return skillsByCategory;
};

const SkillsPage = () => {
  const { t } = useTranslation();
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  const skillsByCategory = getSkillsByCategory();
  const categories = Object.keys(skillsByCategory);
  
  return (
    <div className="container mx-auto py-12 animate-fadeIn">
      <Helmet>
        <title>{tDynamic('skills.pageTitle')} | {t("portfolio.fullstack")}</title>
        <meta name="description" content={tDynamic('skills.pageDescription')} />
      </Helmet>
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{tDynamic('skills.pageTitle')}</h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg">{tDynamic('skills.pageDescription')}</p>
      </div>
      
      {categories.map(category => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsByCategory[category].map(skill => (
              <Link to={`/skills/${skill.id}`} key={skill.id}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{tDynamic(`skills.${skill.id}`)}</h3>
                      <Badge variant="outline">{category}</Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {skill.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkillsPage; 