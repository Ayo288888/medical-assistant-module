import React, { useState } from 'react';

interface TooltipProps {
  term: string;
  definition: string;
}

const Tooltip: React.FC<TooltipProps> = ({ term, definition }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span
      className="relative inline-block border-b border-dotted border-gray-500 cursor-help"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {term}
      {isVisible && (
        <div className="absolute z-10 w-64 p-2 mt-1 text-sm text-white bg-gray-800 rounded shadow-lg -left-1/2 transform translate-x-1/2">
          {definition}
        </div>
      )}
    </span>
  );
};

export default Tooltip;
