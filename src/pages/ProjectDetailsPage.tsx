import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectDetails from "../components/ProjectDetails";
import { SEO } from "../components/SEO";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowLeft } from "lucide-react";

// Import the projects data from ProjectDetails
import { projectsBySlug } from "../components/ProjectDetails";

export function ProjectDetailsPage() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation(['projects', 'common']);
  
  // Suppress TypeScript errors with dynamic translation keys
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const tDynamic = t as any;
  
  // Get translated keywords
  const projectKeyword = t('title').toLowerCase();
  const portfolioKeyword = t('common:portfolio.keywords.portfolio');
  
  const handleBack = () => {
    navigate("/");
  };
  
  // Check if project exists
  const projectExists = projectSlug && projectsBySlug[projectSlug];
  
  // If project doesn't exist, show not found page
  if (projectSlug && !projectExists) {
    return (
      <>
        <SEO 
          title={`${t('projectNotFound')} | ${t('title')}`}
          description={t('projectNotFoundDescription')}
          canonical={`/project/${projectSlug}`}
          keywords={[t('projectNotFound').toLowerCase(), projectKeyword, portfolioKeyword]}
        />
        <div className="container mx-auto px-4 py-8">
          <Button variant="ghost" onClick={handleBack} className="mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            {t('backToProjects')}
          </Button>
          
          <Card className="max-w-2xl mx-auto">
            <CardContent className="pt-6 text-center">
              <div className="mb-6">
                <img 
                  src="/images/projects/project-not-found.jpg" 
                  alt={t('projectNotFoundImageAlt')} 
                  className="max-w-full h-auto max-h-60 mx-auto rounded-lg"
                />
              </div>
              <h1 className="text-3xl font-bold mb-4">{t('projectNotFound')}</h1>
              <p className="text-gray-600 dark:text-gray-300 mb-6">{t('projectNotFoundDescription')}</p>
              <Button onClick={handleBack}>
                {t('viewAllProjects')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </>
    );
  }
  
  return (
    <>
      <SEO 
        title={`${projectExists ? tDynamic(projectsBySlug[projectSlug].titleKey) : t('title')} | ${t('projectDetails')}`}
        description={projectExists ? tDynamic(projectsBySlug[projectSlug].descriptionKey) : t('detailsDescription')}
        canonical={`/project/${projectSlug}`}
        image={`/images/projects/${projectSlug || 'project-not-found'}.jpg`}
        keywords={[projectKeyword, projectSlug || '', portfolioKeyword]}
      />
      <ProjectDetails projectSlug={projectSlug} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 