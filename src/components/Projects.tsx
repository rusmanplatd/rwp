import React from "react";

const projects = [
  {
    title: "Modern E-commerce Platform",
    description:
      "A scalable e-commerce web app with real-time inventory, payment integration, and admin dashboard.",
    tech: ["React", "Node.js", "PostgreSQL", "Stripe", "Docker"],
    link: "#",
  },
  {
    title: "Team Collaboration Tool",
    description:
      "A SaaS platform for team chat, file sharing, and project management with real-time updates.",
    tech: ["Next.js", "GraphQL", "MongoDB", "AWS"],
    link: "#",
  },
  {
    title: "Personal Blog Engine",
    description:
      "A fast, SEO-friendly blog engine with markdown support and custom themes.",
    tech: ["TypeScript", "Express", "Tailwind CSS"],
    link: "#",
  },
];

const Projects: React.FC = () => (
  <section id="projects" className="py-20 bg-white text-gray-900 px-4">
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-900">Projects</h2>
      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <div
            key={project.title}
            className="bg-gray-50 rounded-xl shadow-lg p-6 border border-blue-100 flex flex-col"
          >
            <h3 className="text-2xl font-semibold mb-2 text-blue-800">{project.title}</h3>
            <p className="mb-4 flex-1">{project.description}</p>
            <div className="mb-4">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="inline-block bg-blue-200 text-blue-900 text-xs font-bold mr-2 mb-2 px-3 py-1 rounded-full"
                >
                  {t}
                </span>
              ))}
            </div>
            <a
              href={project.link}
              className="mt-auto inline-block text-teal-600 hover:underline font-semibold"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Project
            </a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
