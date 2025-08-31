import { ExternalLink, Github } from "lucide-react";

type Project = {
  _id: string;
  title: string;
  description: string;
  links: string[];
  skills: string[];
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 overflow-hidden group">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-6 py-4">
        <h3 className="text-xl font-bold text-white group-hover:text-blue-100 transition-colors duration-200">
          {project.title}
        </h3>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <p className="text-slate-700 leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>
        
        {/* Skills */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-slate-600 mb-2">Technologies Used</h4>
          <div className="flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-teal-50 to-teal-100 text-teal-700 border border-teal-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
        
        {/* Links */}
        {project.links.length > 0 && (
          <div className="flex flex-wrap gap-3">
            {project.links.map((link, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors duration-200 text-sm font-medium"
              >
                {link.includes('github') ? (
                  <Github className="h-4 w-4" />
                ) : (
                  <ExternalLink className="h-4 w-4" />
                )}
                <span>
                  {link.includes('github') ? 'View Code' : `Link ${index + 1}`}
                </span>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}