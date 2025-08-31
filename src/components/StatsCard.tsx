import React from 'react';
import { TrendingUp } from 'lucide-react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  gradient?: string;
}

export default function StatsCard({ title, value, icon, gradient = "from-blue-500 to-blue-600" }: StatsCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <div className={`bg-gradient-to-r ${gradient} px-6 py-4`}>
        <div className="flex items-center justify-between">
          <div className="text-white">
            <p className="text-sm opacity-90">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
          {icon && (
            <div className="text-white opacity-80">
              {icon}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}