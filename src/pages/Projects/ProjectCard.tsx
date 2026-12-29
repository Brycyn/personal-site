import React from "react";
import { motion } from "framer-motion";
import { Code, ExternalLink, Github } from "lucide-react";
import { Project } from "./projectsData";

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const image = project.hoverImage || project.image;
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
      },
    }),
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      custom={index}
      className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 dark:border-gray-700 flex flex-col h-full"
    >
      <div className="relative min-h-48 h-auto overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={project.title}
            className="w-full h-56 object-contain bg-white"
          />
        ) : (
          <div
            aria-hidden="true"
            className="w-full h-56 flex items-center justify-center bg-gradient-to-br from-blue-600 to-teal-500"
          >
            <Code size={64} className="text-white/80" />
          </div>
        )}
        <div className="absolute top-0 right-0 m-4 space-between">
          <span
            className={`px-3 py-1 text-xs font-medium rounded-full ${
              project.category === "web"
                ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                : project.category === "mobile"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
            }`}
          >
            {project.category === "web"
              ? "Web"
              : project.category === "mobile"
              ? "Mobile"
              : "AI/ML"}
          </span>
        </div>
        <div className="absolute top-0 left-0 m-4">
          <span
            className={`ml-3 px-3 py-1 text-xs font-medium rounded-full ${
              project.status === "completed"
                ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                : project.status === "production"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
            }`}
          >
            {project.status === "completed"
              ? "Development Complete"
              : project.status === "production"
              ? "In Production"
              : "In Development"}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-grow p-6">
        <h3 className="text-xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded text-xs"
            >
              {tech}
            </span>
          ))}
        </div>
        {(project.liveUrl || project.githubUrl) && (
          <div className="flex gap-4 pt-4 mt-4 border-t border-gray-100 dark:border-gray-700 text-blue-600 dark:text-blue-400 font-medium">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <ExternalLink size={16} /> Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 hover:underline"
              >
                <Github size={16} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ProjectCard;
