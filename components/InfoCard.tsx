
import React from 'react';
import { CheckCircleIcon } from './Icons';

const InfoListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-start gap-3">
        <CheckCircleIcon className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
        <span>{children}</span>
    </li>
);

export const InfoCard: React.FC = () => {
    return (
        <div className="bg-slate-800/60 p-4 rounded-lg shadow-lg text-slate-300 text-sm">
            <h3 className="text-lg font-semibold mb-3 text-slate-200">How it works</h3>
            <ul className="space-y-2">
                <InfoListItem>Select an accent for your AI tutor.</InfoListItem>
                <InfoListItem>Click <strong>Start Speaking</strong> and allow microphone access.</InfoListItem>
                <InfoListItem>The AI will act as an IELTS examiner and begin the test.</InfoListItem>
                <InfoListItem>Speak clearly. Your conversation will be transcribed in real-time.</InfoListItem>
                <InfoListItem>Click <strong>Stop Session</strong> to end the practice.</InfoListItem>
            </ul>
        </div>
    );
};
