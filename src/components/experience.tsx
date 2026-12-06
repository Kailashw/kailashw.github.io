import { useTheme } from "@/context/ThemeContext";
import React from "react";

type Role = {
  title: string;
  company: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

const roles: Role[] = [
  {
    title: "Senior Software Engineer",
    company: "Digital Zone",
    period: "May 2025 - Present",
    location: "Dubai, UAE",
    summary:
      "Digital marketplace for gift cards, mobile recharge and shopping cards.",
    highlights: [
      "Re-architected the core order, voucher and delivery flows to scale for 4M users and 260K orders a day.",
      "Delivered 88% growth in orders per minute; the systems handled 40M transactions last year.",
    ],
    stack: ["NestJS", "TypeScript", "PostgreSQL", "Redis"],
  },
  {
    title: "Senior Engineer 1",
    company: "LocAI (acquired by ai71)",
    period: "Apr 2024 - May 2025",
    location: "Abu Dhabi, UAE",
    summary:
      "MOFKRAH, an AI-powered meeting intelligence platform to record, search and collaborate across customer conversations.",
    highlights: [
      "Led and mentored a cross-functional team of 4-6 engineers shipping AI note-taking features, improving meeting capture efficiency by 30%.",
      "Designed scalable, secure APIs for real-time meeting bots.",
      "Built transcription, summarization and contextual search pipelines with OpenAI GPT-3.5/4 and Azure Speech SDK.",
    ],
    stack: ["GenAI", "OpenAI", "Azure Speech", "AWS S3", "Queues"],
  },
  {
    title: "Senior Software Engineer",
    company: "Leena AI",
    period: "Mar 2022 - Apr 2024",
    location: "Gurugram, India (Remote)",
    summary:
      "Employee experience platform powered by conversational AI and intelligent automation.",
    highlights: [
      "Led end-to-end development of the Employee Relationship Management platform for a global enterprise client with nearly 100K active users.",
      "Led a team of 5 engineers on Helpdesk Insights, cutting query resolution time by 35% and raising employee satisfaction by 15%.",
      "Contributed to FlowGPT, a generative AI system that automates multi-app workflows.",
    ],
    stack: ["Node.js", "GenAI", "RabbitMQ", "AWS"],
  },
  {
    title: "Senior Software Developer",
    company: "Ellucian",
    period: "Mar 2020 - Dec 2021",
    location: "Bengaluru, India (Remote)",
    summary:
      "Intelligent Learning Platform, the middleware between student information systems and LMSs such as Canvas, Blackboard, Moodle and Brightspace.",
    highlights: [
      "Built Node.js middleware and web services for student data synchronization between SIS and LMS.",
      "Led the Admin UI migration from Angular 1.x to React, with a 35% performance boost and 30% shorter deployments.",
      "Led the IMS Global certification work and maintained Jenkins CI/CD pipelines.",
    ],
    stack: ["Node.js", "React", "REST APIs", "Jenkins"],
  },
  {
    title: "Software Engineer",
    company: "CloudThing",
    period: "Oct 2016 - Mar 2020",
    location: "Bengaluru, India",
    summary:
      "One of the first hires; built products such as Halo Insurance, SAICA, Komatsu and Aprais from concept to production.",
    highlights: [
      "Built reusable React boilerplates, frontend components and progressive web apps.",
      "Designed ETL pipelines from MongoDB to Salesforce and from NoSQL to SQL, and embedded Power BI and Tableau dashboards.",
      "Extended role-based access control in Python and ran CI/CD and deployments on Azure.",
    ],
    stack: ["React", "Python", "MongoDB", "Azure DevOps", "Power BI"],
  },
];

function Experience() {
  const { isDarkMode } = useTheme();
  const muted = isDarkMode ? "text-gray-400" : "text-gray-500";
  const body = isDarkMode ? "text-gray-300" : "text-gray-600";

  return (
    <section className="mt-16 max-w-3xl mx-auto">
      <h2
        className={`text-2xl font-bold mb-6 text-center ${
          isDarkMode ? "text-white" : "text-gray-900"
        }`}
      >
        Experience
      </h2>
      <div className="space-y-6">
        {roles.map((role) => (
          <article
            key={`${role.company}-${role.period}`}
            className={`p-6 rounded-lg ${
              isDarkMode ? "bg-gray-800" : "bg-gray-100"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3
                className={`text-lg font-semibold ${
                  isDarkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {role.title} · {role.company}
              </h3>
              <span className={`text-sm whitespace-nowrap ${muted}`}>
                {role.period}
              </span>
            </div>
            <p className={`text-sm mb-3 ${muted}`}>{role.location}</p>
            <p className={`mb-3 leading-relaxed ${body}`}>{role.summary}</p>
            <ul className={`list-disc pl-5 space-y-1 leading-relaxed ${body}`}>
              {role.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {role.stack.map((tech) => (
                <span
                  key={tech}
                  className={`px-2 py-1 rounded text-xs ${
                    isDarkMode
                      ? "bg-gray-700 text-gray-200"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
