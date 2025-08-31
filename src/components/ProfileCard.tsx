import React from "react";
import { Mail, GraduationCap, Github, Linkedin, Globe, MapPin } from "lucide-react";

type Profile = {
  name: string;
  email: string;
  education: string;
  skills: string[];
  work?: Array<{
    company: string;
    role: string;
    duration: string;
    description: string;
  }>;
  links: { 
    github?: string; 
    linkedin?: string; 
    portfolio?: string; 
  };
};

export default function ProfileCard({ profile }: { profile: Profile }) {
  return (
    <div className="min-h-screen px-4 ">
      <div className="w-full max-w-4xl ">
        {/* Hero Section */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="gradient-bg px-8 py-12">
            <div className="w-32 h-32 bg-blue-100 rounded-full mx-auto mb-6">
              {/* <span className="text-4xl font-bold text-blue-600">
                {profile.name.split(" ").map((n) => n[0]).join("")}
              </span> */}
            </div>
            <h1 className="text-4xl font-bold text-white mb-2">{profile.name}</h1>
            <p className="text-blue-100 text-lg">Backend & AI Developer</p>
          </div>

          <div className="px-8 py-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Contact Info */}
              <div className="space-y-4 ">
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-slate-600" />
                  <span className="text-slate-700">{profile.email}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <GraduationCap className="h-5 w-5 text-slate-600" />
                  <span className="text-slate-700">{profile.education}</span>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex space-x-4">
                {profile.links.github && (
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors duration-200"
                  >
                    <Github className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {profile.links.linkedin && (
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    <Linkedin className="h-4 w-4" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profile.links.portfolio && (
                  <a
                    href={profile.links.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors duration-200"
                  >
                    <Globe className="h-4 w-4" />
                    <span>Portfolio</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              💻
            </span>
            Technical Skills
          </h2>
          <div className="flex flex-wrap gap-3">
            {profile.skills.map((skill, index) => (
              <span
                key={skill}
                className="skill-tag bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 hover:from-blue-100 hover:to-blue-200 hover:border-blue-300 cursor-default"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Work Experience */}
        {profile.work && profile.work.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl p-8 ">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
              <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                💼
              </span>
              Work Experience
            </h2>
            <div className="space-y-6">
              {profile.work.map((job, index) => (
                <div
                  key={index}
                  className="border-l-4 border-blue-500 pl-6 pb-6 last:pb-0"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                    <h3 className="text-lg font-semibold text-slate-800">
                      {job.role}
                    </h3>
                    <span className="text-sm text-slate-500 font-medium">
                      {job.duration}
                    </span>
                  </div>
                  <p className="text-blue-600 font-medium mb-2">{job.company}</p>
                  <p className="text-slate-700 leading-relaxed">
                    {job.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
