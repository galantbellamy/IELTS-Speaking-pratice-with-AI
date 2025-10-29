
import React, { useState, useEffect, useRef } from 'react';
import { Accent, ConversationStatus, TranscriptionTurn } from './types';
import { ACCENTS } from './constants';
import { useIeltsTutor } from './hooks/useIeltsTutor';
import { AccentSelector } from './components/AccentSelector';
import { ConversationControls } from './components/ConversationControls';
import { TranscriptionView } from './components/TranscriptionView';
import { InfoCard } from './components/InfoCard';
import { ErrorDisplay } from './components/ErrorDisplay';

export default function App() {
  const [selectedAccent, setSelectedAccent] = useState<Accent>(ACCENTS[0]);
  const { 
    status, 
    startConversation, 
    stopConversation, 
    transcriptionHistory,
    error
  } = useIeltsTutor();
  
  const isConversationActive = status !== ConversationStatus.DISCONNECTED && status !== ConversationStatus.ERROR;
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [transcriptionHistory]);

  const handleToggleConversation = () => {
    if (isConversationActive) {
      stopConversation();
    } else {
      startConversation(selectedAccent);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      <header className="bg-slate-800/50 backdrop-blur-sm shadow-lg sticky top-0 z-10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-cyan-400">
            IELTS Speaking AI Tutor
          </h1>
          <a
            href="https://ai.google.dev/docs/gemini_api_reference/live_api_reference"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-slate-400 hover:text-cyan-400 transition-colors"
          >
            Powered by Gemini Live
          </a>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 flex flex-col">
        <div className="flex-grow flex flex-col md:flex-row gap-4 h-[calc(100vh-150px)]">
          {/* Left Panel: Controls and Info */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            <InfoCard />
            <AccentSelector
              accents={ACCENTS}
              selectedAccent={selectedAccent}
              onSelect={setSelectedAccent}
              disabled={isConversationActive}
            />
          </div>
          
          {/* Right Panel: Transcription */}
          <div className="w-full md:w-2/3 bg-slate-800/60 rounded-lg shadow-inner flex flex-col overflow-hidden">
            <TranscriptionView transcriptionHistory={transcriptionHistory} />
            <div ref={endOfMessagesRef} />
          </div>
        </div>
      </main>

      <footer className="sticky bottom-0 left-0 right-0 p-4 bg-slate-900/80 backdrop-blur-sm border-t border-slate-700">
         {error && <ErrorDisplay message={error} />}
        <ConversationControls
          status={status}
          onToggleConversation={handleToggleConversation}
        />
      </footer>
    </div>
  );
}
