import React from "react";

const experiences = [
  {
    company: "Tech Solutions Inc.",
    role: "Senior Full Stack Engineer",
    period: "2022 – Present",
    description:
      "Lead the development of scalable SaaS products, mentored junior engineers, and architected cloud-native solutions.",
  },
  {
    company: "Web Innovators",
    role: "Frontend Developer",
    period: "2020 – 2022",
    description:
      "Built modern, responsive UIs and collaborated closely with backend teams to deliver seamless user experiences.",
  },
  {
    company: "Startup Hub",
    role: "Software Engineer Intern",
    period: "2019 – 2020",
    description:
      "Contributed to MVP launches, implemented REST APIs, and learned agile development in a fast-paced environment.",
  },
];

const Experience: React.FC = () => (
  <section id="experience" className="py-20 bg-gray-50 text-gray-900 px-4">
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold mb-8 text-blue-900">Experience</h2>
      <ul className="space-y-8">
        {experiences.map((exp) => (
          <li key={exp.company + exp.role} className="bg-white rounded-lg shadow p-6 border-l-4 border-teal-400">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xl font-semibold text-blue-800">{exp.role}</span>
              <span className="text-sm text-gray-500">{exp.period}</span>
            </div>
            <div className="text-lg font-bold text-gray-700 mb-1">{exp.company}</div>
            <div className="text-gray-700">{exp.description}</div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Experience;
