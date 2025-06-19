import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { ThemeProvider } from "./components/ThemeProvider";
import { Layout } from "./components/Layout";
import { FluidBackground } from "./components/ui/FluidBackground";
import HomePage from "./pages/HomePage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailsPage from "./pages/ServiceDetailsPage";
import BlogPage from "./pages/blog/BlogPage";
import BlogPostPage from "./pages/blog/BlogPostPage";
import SkillDetailsPage from "./pages/SkillDetailsPage";
import SkillsPage from "./pages/SkillsPage";

function App() {
  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
        <div className="relative bg-transparent min-h-screen text-gray-900 dark:text-gray-100">
          <FluidBackground 
            waveCount={4} 
            speed={0.3} 
            amplitude={1.2}
          />
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/project/:projectSlug" element={<ProjectDetailsPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:serviceSlug" element={<ServiceDetailsPage />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:slug" element={<BlogPostPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/skills/:skillId" element={<SkillDetailsPage />} />
              </Routes>
            </Layout>
          </Router>
        </div>
      </ThemeProvider>
    </HelmetProvider>
  );
}

export default App;
