import { useEffect, useState } from "react";
import { fetchAPI } from "@/lib/api";
import ProfileCard from "@/components/ProfileCard";
import { Loader2, AlertCircle } from "lucide-react";

export default function Home() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAPI<any>("/api/profile")
      .then((data) => {
        setProfile(data);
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
        <p className="text-slate-600">Loading profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <AlertCircle className="h-8 w-8 text-red-500 mb-4" />
        <p className="text-slate-600">Error loading profile: {error}</p>
      </div>
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">
          Developer Profile
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          Explore my technical background, skills, and professional experience through this interactive API playground.
        </p>
      </div>

      {profile ? <ProfileCard profile={profile} /> : (
        <div className="text-center py-12">
          <p className="text-slate-600">No profile data found.</p>
        </div>
      )}
    </div>
  );
}