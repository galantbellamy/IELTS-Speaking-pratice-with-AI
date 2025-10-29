
import React from 'react';
import { ConversationStatus } from '../types';
import { MicIcon, StopCircleIcon, ZapIcon } from './Icons';

interface ConversationControlsProps {
  status: ConversationStatus;
  onToggleConversation: () => void;
}

const StatusIndicator: React.FC<{ status: ConversationStatus }> = ({ status }) => {
  let color = 'bg-slate-500';
  let text = 'Disconnected';
  let animate = false;

  switch (status) {
    case ConversationStatus.CONNECTING:
      color = 'bg-yellow-500';
      text = 'Connecting...';
      animate = true;
      break;
    case ConversationStatus.CONNECTED:
      color = 'bg-green-500';
      text = 'Connected';
      animate = true;
      break;
    case ConversationStatus.ERROR:
      color = 'bg-red-500';
      text = 'Error';
      break;
  }

  return (
    <div className="flex items-center gap-2">
      <div className={`w-3 h-3 rounded-full ${color} ${animate ? 'animate-pulse' : ''}`}></div>
      <span className="text-sm text-slate-300 font-medium">{text}</span>
    </div>
  );
};


export const ConversationControls: React.FC<ConversationControlsProps> = ({ status, onToggleConversation }) => {
  const isConnecting = status === ConversationStatus.CONNECTING;
  const isConnected = status === ConversationStatus.CONNECTED;
  const isActive = isConnected || isConnecting;

  const buttonText = isActive ? 'Stop Session' : 'Start Speaking';
  const Icon = isActive ? StopCircleIcon : MicIcon;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full max-w-4xl mx-auto">
      <StatusIndicator status={status} />
      <button
        onClick={onToggleConversation}
        disabled={isConnecting}
        className={`
          flex items-center justify-center gap-3 px-8 py-4 w-full sm:w-auto
          font-semibold text-lg rounded-full shadow-lg transform transition-all duration-300 ease-in-out
          focus:outline-none focus:ring-4 
          ${isActive 
            ? 'bg-red-600 hover:bg-red-700 focus:ring-red-400 text-white' 
            : 'bg-cyan-500 hover:bg-cyan-600 focus:ring-cyan-300 text-white'
          }
          ${isConnecting ? 'opacity-70 cursor-wait' : 'hover:-translate-y-1 hover:shadow-2xl'}
        `}
      >
        <Icon className="w-6 h-6" />
        <span>{buttonText}</span>
      </button>
      <div className="w-36 hidden sm:block"></div>
    </div>
  );
};
