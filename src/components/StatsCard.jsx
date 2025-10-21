import React from 'react';

const StatsCard = ({ title, value, icon, color }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-cyan-500',
    green: 'from-green-500 to-emerald-500',
    yellow: 'from-yellow-500 to-orange-500',
    purple: 'from-purple-500 to-pink-500'
  };

  return (
    <div className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`text-base sm:text-lg p-2 sm:p-3 rounded-xl bg-gradient-to-r ${colorClasses[color]} text-white shadow`}>
            {icon}
          </div>
          <div>
            <div className="text-xs sm:text-sm text-gray-600 font-medium">{title}</div>
            <div className="text-lg sm:text-xl font-bold text-gray-800">{value}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;