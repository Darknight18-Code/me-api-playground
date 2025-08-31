import { useEffect, useState } from "react";
import { fetchAPI } from "@/lib/api";
import StatsCard from "@/components/StatsCard";
import { BarChart3, TrendingUp, Loader2, AlertCircle } from "lucide-react";

export default function SkillsPage() {
  const [topSkills, setTopSkills] = useState<[string, number][]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAPI<[string, number][]>("/api/skills")
      .then((data) => {
        setTopSkills(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-4" />
        <p className="text-slate-600">Loading skills analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-slate-600">Error loading skills: {error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4 flex items-center justify-center">
          <BarChart3 className="h-8 w-8 mr-3 text-blue-600" />
          Skills Analytics
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Breakdown of my technical skills based on project usage and experience.
        </p>
      </div>

      {/* Skills Stats */}
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <StatsCard
          title="Total Skills"
          value={topSkills.length}
          icon={<TrendingUp className="h-6 w-6" />}
          gradient="from-blue-500 to-blue-600"
        />
        <StatsCard
          title="Most Used Skill"
          value={topSkills[0]?.[0] || "N/A"}
          icon={<BarChart3 className="h-6 w-6" />}
          gradient="from-green-500 to-green-600"
        />
        <StatsCard
          title="Projects Using Top Skill"
          value={topSkills[0]?.[1] || 0}
          icon={<TrendingUp className="h-6 w-6" />}
          gradient="from-purple-500 to-purple-600"
        />
      </div>

      {/* Skills Breakdown */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Skills by Project Usage</h2>
        <div className="space-y-4">
          {topSkills.map(([skill, count], index) => (
            <div key={skill} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors duration-200">
              <div className="flex items-center space-x-4">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm">
                  {index + 1}
                </div>
                <span className="font-medium text-slate-800">{skill}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-24 bg-slate-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(count / topSkills[0][1]) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm font-medium text-slate-600 min-w-[3rem] text-right">
                  {count} project{count !== 1 ? 's' : ''}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}