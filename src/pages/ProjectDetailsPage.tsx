import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import ProjectDetails from "../components/ProjectDetails";

export function ProjectDetailsPage() {
  const { projectId } = useParams<{ projectId: string }>();
  const navigate = useNavigate();
  
  const handleBack = () => {
    navigate("/");
  };
  
  return (
    <>
      <ProjectDetails projectId={projectId} onBack={handleBack} />
    </>
  );
}

export default ProjectDetailsPage; 