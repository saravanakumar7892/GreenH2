import React from 'react';

const StatusCard = ({ children }) => {
  return (
    <div className="bg-white rounded-lg border border-neutral-300 p-4 max-w-md animate-fadeIn">
      {children}
    </div>
  );
};

export default StatusCard;