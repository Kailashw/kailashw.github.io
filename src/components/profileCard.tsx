import { useTheme } from "@/context/ThemeContext";
import Image from "next/image";
import React from "react";

const skills = [
  "GenAI",
  "Node.js",
  "NestJS",
  "TypeScript",
  "Python",
  "React",
  "AWS",
  "PostgreSQL",
  "Redis",
  "Microservices",
];

function ProfileCard() {
  const { isDarkMode } = useTheme();
  const body = isDarkMode ? "text-gray-300" : "text-gray-600";

  return (
    <div className="flex flex-col items-center justify-center space-y-6 mt-8">
      <div className="relative w-48 h-48 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
        <Image
          src="/profile-pic.png"
          width={192}
          height={192}
          alt="Kailas Walldoddi"
          className="w-full h-full object-cover"
        />
      </div>
      <div className="text-center">
        <h1
          className={`text-4xl font-bold mb-2 ${
            isDarkMode ? "text-white" : "text-gray-900"
          }`}
        >
          Kailas Walldoddi
        </h1>
        <h2 className={`text-xl mb-2 ${body}`}>
          Senior Software Engineer at Digital Zone
        </h2>
        <p
          className={`text-sm ${
            isDarkMode ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Dubai, United Arab Emirates
        </p>
      </div>
      <div className={`max-w-2xl text-center leading-relaxed space-y-4 ${body}`}>
        <p>
          I build AI-powered products that solve real business problems, from
          meeting intelligence platforms to enterprise HR automation, serving
          tens of thousands of active users in production.
        </p>
        <p>
          Over 10 years I have worked across the full stack: designing
          generative AI workflows, building scalable monoliths and
          microservices, and leading teams of 4-6 engineers to ship fast
          without breaking things. My recent work spans high-volume order
          systems, conversational AI, transcription and summarization
          pipelines, and cloud-native architecture on AWS.
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2 max-w-2xl">
        {skills.map((skill) => (
          <span
            key={skill}
            className={`px-3 py-1 rounded-full text-sm ${
              isDarkMode
                ? "bg-gray-800 text-gray-200"
                : "bg-gray-100 text-gray-700"
            }`}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default ProfileCard;
