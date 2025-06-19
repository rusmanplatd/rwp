import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import { Layout } from "./components/Layout";
import { AnimatedBackground } from "./components/ui/AnimatedBackground";
import { AnimationTest } from "./components/ui/AnimationTest";
import HomePage from "./pages/HomePage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailsPage from "./pages/ServiceDetailsPage";
import BlogPage from "./pages/blog/BlogPage";
import BlogPostPage from "./pages/blog/BlogPostPage";
import DebugPage from "./pages/DebugPage";

function App() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <Router>
        <Routes>
          <Route path="/debug-standalone" element={<DebugPage />} />
          <Route path="*" element={
            <div className="relative bg-transparent min-h-screen text-gray-900 dark:text-gray-100">
              <AnimatedBackground 
                particleCount={100} 
                particleSpeed={0.3} 
                connectionDistance={150}
              />
              <AnimationTest />
              <Layout>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/project/:projectSlug" element={<ProjectDetailsPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/services/:serviceSlug" element={<ServiceDetailsPage />} />
                  <Route path="/blog" element={<BlogPage />} />
                  <Route path="/blog/:slug" element={<BlogPostPage />} />
                  <Route path="/debug" element={<DebugPage />} />
                </Routes>
              </Layout>
            </div>
          } />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
