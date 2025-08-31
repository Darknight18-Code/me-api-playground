import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { fetchAPI } from "@/lib/api";
import ProjectCard from "@/components/ProjectCard";
import { Search, Loader2, AlertCircle } from "lucide-react";

export default function SearchPage() {
  const router = useRouter();
  const { q } = router.query;
  const [results, setResults] = useState<any>({ skills: [], projects: [] });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (q) {
      setLoading(true);
      setError(null);
      fetchAPI<any>(`/api/search?q=${encodeURIComponent(q as string)}`)
        .then((data) => {
          setResults(data);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }
  }, [q]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
        <p className="text-slate-600">Searching...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-slate-600">Search error: {error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Search Header */}
      <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
        <div className="flex items-center space-x-3 mb-4">
          <Search className="h-6 w-6 text-blue-600" />
          <h1 className="text-3xl font-bold text-slate-800">Search Results</h1>
        </div>
        {q && (
          <p className="text-lg text-slate-600">
            Results for: <span className="font-semibold text-slate-800">"{q}"</span>
          </p>
        )}
      </div>

      {q && (
        <div className="space-y-8">
          {/* Skills Results */}
          {results.skills && results.skills.length > 0 && (
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-6 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  🛠️
                </span>
                Matching Skills ({results.skills.length})
              </h2>
              <div className="flex flex-wrap gap-3">
                {results.skills.map((skill: string, index: number) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Projects Results */}
          {results.projects && results.projects.length > 0 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800 flex items-center">
                  <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    📁
                  </span>
                  Matching Projects ({results.projects.length})
                </h2>
              </div>
              <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
                {results.projects.map((project: any) => (
                  <ProjectCard key={project._id} project={project} />
                ))}
              </div>
            </div>
          )}

          {/* No Results */}
          {(!results.skills || results.skills.length === 0) && 
           (!results.projects || results.projects.length === 0) && (
            <div className="text-center py-12 bg-white rounded-xl shadow-lg">
              <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No Results Found</h3>
              <p className="text-slate-500">
                No skills or projects match your search term "{q}". Try different keywords.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Initial State */}
      {!q && (
        <div className="text-center py-12 bg-white rounded-xl shadow-lg">
          <Search className="h-12 w-12 text-slate-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">Search My Portfolio</h3>
          <p className="text-slate-500">
            Use the search bar in the navigation to find skills and projects.
          </p>
        </div>
      )}
    </div>
  );
}