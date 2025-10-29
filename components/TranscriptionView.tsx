
import React from 'react';
import { TranscriptionTurn, TurnSpeaker } from '../types';
import { UserIcon, BotIcon } from './Icons';

const TurnMessage: React.FC<{ turn: TranscriptionTurn }> = ({ turn }) => {
  const isUser = turn.speaker === TurnSpeaker.USER;
  
  return (
    <div className={`flex items-start gap-3 p-4 ${isUser ? '' : 'bg-slate-700/50'}`}>
      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser ? 'bg-cyan-500' : 'bg-slate-600'}`}>
        {isUser ? <UserIcon className="w-5 h-5 text-white" /> : <BotIcon className="w-5 h-5 text-cyan-300" />}
      </div>
      <div className="flex flex-col">
        <p className="font-bold text-sm mb-1">{isUser ? 'You' : 'AI Tutor'}</p>
        <p className="text-slate-200 whitespace-pre-wrap">{turn.text}</p>
      </div>
    </div>
  );
};

interface TranscriptionViewProps {
  transcriptionHistory: TranscriptionTurn[];
}

export const TranscriptionView: React.FC<TranscriptionViewProps> = ({ transcriptionHistory }) => {
  return (
    <div className="flex-grow overflow-y-auto p-4 space-y-2">
      {transcriptionHistory.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full text-slate-400 text-center">
            <BotIcon className="w-16 h-16 mb-4 text-slate-600"/>
            <h3 className="text-xl font-semibold">Your conversation will appear here</h3>
            <p className="mt-2 max-w-sm">Click "Start Speaking" to begin your practice session with the AI tutor.</p>
        </div>
      ) : (
        transcriptionHistory.map((turn, index) => <TurnMessage key={index} turn={turn} />)
      )}
    </div>
  );
};
