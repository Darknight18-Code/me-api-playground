import { useEffect, useState } from "react";
import { fetchAPI } from "@/lib/api";
import ProjectCard from "@/components/ProjectCard";
import SearchBar from "@/components/SearchBar";
import { Loader2, AlertCircle, FolderOpen } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentFilter, setCurrentFilter] = useState<string>("");

  useEffect(() => {
    fetchAPI<any[]>("/api/projects")
      .then((data) => {
        setProjects(data);
        setFilteredProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const handleSearch = (skill: string) => {
    setCurrentFilter(skill);
    if (!skill.trim()) {
      setFilteredProjects(projects);
      return;
    }

    fetchAPI<any[]>(`/api/projects?skill=${encodeURIComponent(skill)}`)
      .then(setFilteredProjects)
      .catch(console.error);
  };

  const clearFilter = () => {
    setCurrentFilter("");
    setFilteredProjects(projects);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
        <p className="text-slate-600">Loading projects...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-slate-600">Error loading projects: {error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800 mb-4 flex items-center justify-center">
          <FolderOpen className="h-8 w-8 mr-3 text-blue-600" />
          My Projects
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Discover my technical projects and the technologies I've worked with.
        </p>
      </div>

      <SearchBar onSearch={handleSearch} />

      {/* Filter Status */}
      {currentFilter && (
        <div className="mb-6 flex items-center justify-between bg-blue-50 border border-blue-200 rounded-lg px-4 py-3">
          <span className="text-blue-700">
            Showing projects with skill: <strong>{currentFilter}</strong>
          </span>
          <button
            onClick={clearFilter}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Clear filter
          </button>
        </div>
      )}

      {/* Projects Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl shadow-lg">
          <FolderOpen className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <p className="text-slate-600 text-lg">
            {currentFilter ? `No projects found with skill "${currentFilter}"` : "No projects found."}
          </p>
          {currentFilter && (
            <button
              onClick={clearFilter}
              className="mt-4 btn-primary"
            >
              Show All Projects
            </button>
          )}
        </div>
      )}
    </div>
  );
}