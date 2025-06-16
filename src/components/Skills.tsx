import React from "react";

const skills = [
  "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Express",
  "PostgreSQL", "MongoDB", "Docker", "Kubernetes", "AWS", "Tailwind CSS",
  "GraphQL", "Python", "Go", "CI/CD", "Jest", "Cypress"
];

const Skills: React.FC = () => (
  <section id="skills" className="py-20 bg-gray-50 text-gray-900 px-4">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-900">Skills</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {skills.map(skill => (
          <li
            key={skill}
            className="bg-white rounded-lg shadow p-4 text-center font-semibold text-blue-800 border border-blue-100 hover:bg-blue-50 transition"
          >
            {skill}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Skills;
