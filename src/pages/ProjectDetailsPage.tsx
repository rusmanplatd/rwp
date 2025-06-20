import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectDetails from "../components/ProjectDetails";
import { SEO } from "../components/SEO";

export function ProjectDetailsPage() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation(['projects', 'common']);
  
  // Get translated keywords
  const projectKeyword = t('title').toLowerCase();
  const portfolioKeyword = t('common:portfolio.keywords.portfolio');
  
  const handleBack = () => {
    navigate("/");
  };
  
  return (
    <>
      <SEO 
        title={`${t('title')} | ${projectSlug}`}
        description={t('detailsDescription', 'Detailed information about this project')}
        canonical={`/project/${projectSlug}`}
        image={`/images/projects/${projectSlug}.jpg`}
        keywords={[projectKeyword, projectSlug || '', portfolioKeyword]}
      />
      <ProjectDetails projectSlug={projectSlug} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 