import React from "react";
import { useParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getSkillDetails } from "@/lib/skills";

const SkillDetailsPage = () => {
  const { skillId } = useParams<{ skillId: string }>();
  const { t, i18n } = useTranslation(['skills', 'common', 'projects']);
  
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  const skill = getSkillDetails(skillId || "");
  
  if (!skill) {
    return (
      <div className="container mx-auto py-12">
        <Helmet>
          <title>{tDynamic('skills:notFound')} | {t("common:portfolio.fullstack")}</title>
        </Helmet>
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-6">{tDynamic('skills:notFound')}</h1>
          <p className="mb-8">{tDynamic('skills:notFoundDescription')}</p>
          <Link to="/#skills">
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              {tDynamic('skills:backToSkills')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Get translated skill name
  const skillName = tDynamic(`skills:${skill.id}`);
  // Get translated category name
  const categoryName = tDynamic(`skills:categories.${skill.category}`);

  // Get translated skill description
  const getLocalizedDescription = () => {
    // Try to get a translation key for this skill's description
    const translationKey = `descriptions.${skill.id}`;
    const hasTranslation = i18n.exists(`skills:${translationKey}`);
    
    if (hasTranslation) {
      return tDynamic(`skills:${translationKey}`);
    }
    
    // Fallback to the hardcoded description
    return skill.description;
  };
  
  // Get translated skill experience
  const getLocalizedExperience = () => {
    if (!skill.experience) return null;
    
    // Try to get a translation key for this skill's experience
    const translationKey = `experiences.${skill.id}`;
    const hasTranslation = i18n.exists(`skills:${translationKey}`);
    
    if (hasTranslation) {
      return tDynamic(`skills:${translationKey}`);
    }
    
    // Fallback to the hardcoded experience
    return skill.experience;
  };
  
  // Get translated use cases
  const getLocalizedUseCases = () => {
    if (!skill.useCases || skill.useCases.length === 0) return [];
    
    // Check if we have translations for use cases
    const translationKeyPrefix = `useCases.${skill.id}`;
    
    return skill.useCases.map((useCase, index) => {
      const translationKey = `${translationKeyPrefix}.${index}`;
      const hasTranslation = i18n.exists(`skills:${translationKey}`);
      
      if (hasTranslation) {
        return tDynamic(`skills:${translationKey}`);
      }
      
      return useCase;
    });
  };

  const description = getLocalizedDescription();
  const experience = getLocalizedExperience();
  const useCases = getLocalizedUseCases();

  return (
    <div className="container mx-auto py-12 animate-fadeIn">
      <Helmet>
        <title>{skillName} | {t("common:portfolio.fullstack")}</title>
        <meta name="description" content={description} />
      </Helmet>
      
      <div className="mb-8">
        <Link to="/#skills" className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 mb-4">
          <ArrowLeft className="mr-2 h-4 w-4" />
          {tDynamic('skills:backToSkills')}
        </Link>
        <h1 className="text-4xl font-bold mb-2">{skillName}</h1>
        <Badge variant="outline" className="text-sm">{categoryName}</Badge>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-semibold mb-4">{tDynamic('skills:about')}</h2>
              <p className="text-gray-700 dark:text-gray-300 mb-6">{description}</p>
              
              {experience && (
                <>
                  <h3 className="text-xl font-semibold mb-3">{tDynamic('skills:experience')}</h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-6">{experience}</p>
                </>
              )}
              
              {useCases.length > 0 && (
                <>
                  <h3 className="text-xl font-semibold mb-3">{tDynamic('skills:useCasesTitle')}</h3>
                  <ul className="list-disc pl-5 mb-6 space-y-2">
                    {useCases.map((useCase, index) => (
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
              <h2 className="text-xl font-semibold mb-4">{tDynamic('skills:relatedSkills')}</h2>
              <div className="flex flex-wrap gap-2 mb-6">
                {skill.relatedSkills && skill.relatedSkills.map((relatedSkill, index) => (
                  <Link to={`/skills/${relatedSkill.id}`} key={index}>
                    <Badge variant="outline" className="hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">
                      {tDynamic(`skills:${relatedSkill.id}`)}
                    </Badge>
                  </Link>
                ))}
              </div>
              
              {skill.projects && skill.projects.length > 0 && (
                <>
                  <h2 className="text-xl font-semibold mb-4">{tDynamic('skills:featuredProjects')}</h2>
                  <div className="space-y-3">
                    {skill.projects.map((project, index) => {
                      // Try to get translated project title and description
                      const projectTitleKey = `${project.slug}.title`;
                      const projectDescKey = `${project.slug}.description`;
                      
                      const projectTitle = i18n.exists(`projects:${projectTitleKey}`) 
                        ? tDynamic(`projects:${projectTitleKey}`) 
                        : project.title;
                        
                      const projectDesc = i18n.exists(`projects:${projectDescKey}`)
                        ? tDynamic(`projects:${projectDescKey}`)
                        : project.description;
                      
                      return (
                        <Link to={`/project/${project.slug}`} key={index} className="block">
                          <div className="p-3 border rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                            <h3 className="font-medium">{projectTitle}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{projectDesc}</p>
                          </div>
                        </Link>
                      );
                    })}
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