import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { getAllSkills } from "@/lib/skills";
import type { Skill } from "@/lib/skills";

const SkillsPage = () => {
  const { t, i18n } = useTranslation(['skills', 'common']);
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  const skills = getAllSkills();
  
  const skillsByCategory: Record<string, Skill[]> = {
    'Frontend': skills.filter(skill => skill.category === 'Frontend'),
    'Backend': skills.filter(skill => skill.category === 'Backend'),
    'DevOps': skills.filter(skill => skill.category === 'DevOps'),
    'Cloud Services': skills.filter(skill => skill.category === 'Cloud Services'),
    'Mobile Development': skills.filter(skill => skill.category === 'Mobile Development'),
    'Security': skills.filter(skill => skill.category === 'Security'),
    'Databases': skills.filter(skill => skill.category === 'Databases'),
    'Data Science': skills.filter(skill => skill.category === 'Data Science'),
  };
  
  const categories = Object.keys(skillsByCategory);

  // Get localized description for a skill
  const getLocalizedDescription = (skill: Skill) => {
    const translationKey = `descriptions.${skill.id}`;
    const hasTranslation = i18n.exists(`skills:${translationKey}`);
    
    if (hasTranslation) {
      return tDynamic(`skills:${translationKey}`);
    }
    
    return skill.description;
  };
  
  return (
    <div className="container mx-auto py-12 animate-fadeIn">
      <Helmet>
        <title>{tDynamic('skills:pageTitle')} | {t("common:portfolio.fullstack")}</title>
        <meta name="description" content={tDynamic('skills:pageDescription')} />
      </Helmet>
      
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{tDynamic('skills:pageTitle')}</h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg">{tDynamic('skills:pageDescription')}</p>
      </div>
      
      {categories.map(category => (
        <div key={category} className="mb-12">
          <h2 className="text-2xl font-bold mb-6">{tDynamic(`skills:categories.${category}`)}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillsByCategory[category].map(skill => (
              <Link to={`/skills/${skill.id}`} key={skill.id}>
                <Card className="h-full hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{tDynamic(`skills:${skill.id}`)}</h3>
                      <Badge variant="outline">{tDynamic(`skills:categories.${category}`)}</Badge>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400">
                      {getLocalizedDescription(skill)}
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