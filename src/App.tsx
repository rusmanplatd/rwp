import React, { Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { HeadProvider } from "./lib/head";
import { ThemeProvider } from "./components/ThemeProvider";
import { Layout } from "./components/Layout";
import { FluidBackground } from "./components/ui/FluidBackground";
import PreloadChunks from "./components/PreloadChunks";
import { ScrollToTop } from "./components/ScrollToTop";

// Lazy-loaded components
const HomePage = React.lazy(() => import("./pages/HomePage"));
const ProjectDetailsPage = React.lazy(() => import("./pages/ProjectDetailsPage"));
const ServicesPage = React.lazy(() => import("./pages/ServicesPage"));
const ServiceDetailsPage = React.lazy(() => import("./pages/ServiceDetailsPage"));
const BlogPage = React.lazy(() => import("./pages/blog/BlogPage"));
const BlogPostPage = React.lazy(() => import("./pages/blog/BlogPostPage"));
const SkillDetailsPage = React.lazy(() => import("./pages/SkillDetailsPage"));
const SkillsPage = React.lazy(() => import("./pages/SkillsPage"));
const MermaidTest = React.lazy(() => import("./components/blog/MermaidTest"));
const NightSkyPage = React.lazy(() => import("./pages/night-sky"));

// Loading fallback
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[50vh]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
  </div>
);

function App() {
  return (
    <HeadProvider>
      <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
        <div className="relative bg-transparent min-h-screen text-gray-900 dark:text-gray-100">
          <FluidBackground 
            waveCount={1} 
            speed={0.3} 
            amplitude={0.9}
            boatCount={5}
            birdCount={9}
          />
          <PreloadChunks />
          <Router>
            <ScrollToTop />
            <Layout>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/project/:projectSlug" element={<ProjectDetailsPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/:serviceSlug" element={<ServiceDetailsPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/skills" element={<SkillsPage />} />
                  <Route path="/skills/:skillId" element={<SkillDetailsPage />} />
                  <Route path="/night-sky" element={<NightSkyPage />} />
                  <Route path="/mermaid-test" element={<MermaidTest />} />
                </Routes>
              </Suspense>
            </Layout>
          </Router>
        </div>
      </ThemeProvider>
    </HeadProvider>
  );
}

export default App;
