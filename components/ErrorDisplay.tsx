
import React from 'react';
import { AlertTriangleIcon } from './Icons';

interface ErrorDisplayProps {
  message: string | null;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="max-w-4xl mx-auto mb-4 p-3 rounded-lg bg-red-900/50 border border-red-700 text-red-200 flex items-center gap-3">
      <AlertTriangleIcon className="w-5 h-5 flex-shrink-0" />
      <p className="text-sm font-medium">{message}</p>
    </div>
  );
};
