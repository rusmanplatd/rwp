import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectDetails from "../components/ProjectDetails";
import { SEO } from "../components/SEO";

export function ProjectDetailsPage() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const handleBack = () => {
    navigate("/");
  };
  
  return (
    <>
      <SEO 
        title={`${t('projects.title')} | ${projectSlug}`}
        description={t('projects.detailsDescription', 'Detailed information about this project')}
        canonical={`/project/${projectSlug}`}
        image={`/images/projects/${projectSlug}.jpg`}
        keywords={['project', projectSlug || '', 'portfolio']}
      />
      <ProjectDetails projectSlug={projectSlug} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 