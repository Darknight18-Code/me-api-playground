import { useState } from "react";
import { Search, Filter } from "lucide-react";

interface SearchBarProps {
  onSearch: (skill: string) => void;
  placeholder?: string;
}

export default function SearchBar({ onSearch, placeholder = "Search by skill..." }: SearchBarProps) {
  const [skill, setSkill] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(skill);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
      <div className="flex items-center space-x-2 mb-4">
        <Filter className="h-5 w-5 text-slate-600" />
        <h2 className="text-lg font-semibold text-slate-800">Filter Projects</h2>
      </div>
      
      <form onSubmit={handleSubmit} className="flex gap-3">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder={placeholder}
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 text-slate-700 placeholder-slate-400"
          />
        </div>
        <button
          type="submit"
          className="btn-primary px-6 flex items-center space-x-2"
        >
          <Search className="h-4 w-4" />
          <span>Search</span>
        </button>
      </form>
    </div>
  );
}