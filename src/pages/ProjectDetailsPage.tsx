import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectDetails from "../components/ProjectDetails";

export function ProjectDetailsPage() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const navigate = useNavigate();
  
  const handleBack = () => {
    navigate("/");
  };
  
  return (
    <>
      <ProjectDetails projectSlug={projectSlug} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 