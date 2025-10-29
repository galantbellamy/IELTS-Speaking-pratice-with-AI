
import React from 'react';
import { Accent } from '../types';

interface AccentSelectorProps {
  accents: Accent[];
  selectedAccent: Accent;
  onSelect: (accent: Accent) => void;
  disabled: boolean;
}

export const AccentSelector: React.FC<AccentSelectorProps> = ({ accents, selectedAccent, onSelect, disabled }) => {
  return (
    <div className="bg-slate-800/60 p-4 rounded-lg shadow-lg">
      <h3 className="text-lg font-semibold mb-3 text-slate-300">Choose an Accent</h3>
      <div className="grid grid-cols-2 gap-3">
        {accents.map((accent) => (
          <button
            key={accent.id}
            onClick={() => onSelect(accent)}
            disabled={disabled}
            className={`
              p-3 rounded-md text-sm font-medium transition-all duration-200 ease-in-out
              flex items-center justify-center gap-2
              ${selectedAccent.id === accent.id 
                ? 'bg-cyan-500 text-white shadow-md ring-2 ring-cyan-300' 
                : 'bg-slate-700 hover:bg-slate-600'
              }
              ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            <span>{accent.flag}</span>
            <span>{accent.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
