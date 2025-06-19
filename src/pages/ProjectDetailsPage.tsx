import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import ProjectDetails from "../components/ProjectDetails";

export function ProjectDetailsPage() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const handleBack = () => {
    navigate("/");
  };
  
  return (
    <>
      <title>{t('projects.title')} | {projectSlug}</title>
      <ProjectDetails projectSlug={projectSlug} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 