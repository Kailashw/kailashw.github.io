import { useTheme } from "@/context/ThemeContext";
import React from "react";

type Entry = { title: string; detail: string };

const groups: { heading: string; entries: Entry[] }[] = [
  {
    heading: "Education",
    entries: [
      {
        title: "Master's, Computer Science and Engineering",
        detail: "Visvesvaraya Technological University · 2014 - 2016",
      },
      {
        title: "Bachelor's, Computer Science and Engineering",
        detail: "Visvesvaraya Technological University · 2010 - 2014",
      },
    ],
  },
  {
    heading: "Awards",
    entries: [
      {
        title: "Driven by Ownership Mentality, Q4 2022",
        detail: "Leena AI · Mar 2023",
      },
      {
        title: "High Impact Award",
        detail: "Ellucian · Apr 2021",
      },
    ],
  },
  {
    heading: "Certifications",
    entries: [
      {
        title: "AWS Cloud Technical Essentials",
        detail: "Amazon Web Services · Mar 2025",
      },
      {
        title: "AI Agents Fundamentals",
        detail: "Hugging Face · Feb 2025",
      },
      {
        title: "AWS Cloud Quest: Cloud Practitioner",
        detail: "Amazon Web Services · Jan 2023",
      },
    ],
  },
];

function Credentials() {
  const { isDarkMode } = useTheme();

  return (
    <section className="mt-16 max-w-3xl mx-auto grid gap-6 md:grid-cols-3">
      {groups.map((group) => (
        <div
          key={group.heading}
          className={`p-6 rounded-lg ${
            isDarkMode ? "bg-gray-800" : "bg-gray-100"
          }`}
        >
          <h2
            className={`text-lg font-bold mb-4 ${
              isDarkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {group.heading}
          </h2>
          <ul className="space-y-4">
            {group.entries.map((entry) => (
              <li key={entry.title}>
                <p
                  className={`font-medium ${
                    isDarkMode ? "text-gray-200" : "text-gray-800"
                  }`}
                >
                  {entry.title}
                </p>
                <p
                  className={`text-sm ${
                    isDarkMode ? "text-gray-400" : "text-gray-500"
                  }`}
                >
                  {entry.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}

export default Credentials;
