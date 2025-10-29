import React from 'react';

function StatCard({ title, value, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-sm p-6 ${className}`}>
      <h3 className="text-green-500 text-lg font-medium mb-2">{title}</h3>
      <p className="text-4xl font-bold text-gray-800">{value}</p>
    </div>
  );
}

export default StatCard;