
import React, { useState, useCallback } from 'react';
import Camera from './components/Camera';
import Controls from './components/Controls';
import Gallery from './components/Gallery';
import { AppState, CapturedImage, Filter, PhotoConfig } from './types';
import { DEFAULT_CONFIG, FILTERS } from './constants';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [filter, setFilter] = useState<Filter>(FILTERS[0]);
  const [config, setConfig] = useState<PhotoConfig>(DEFAULT_CONFIG);
  const [captures, setCaptures] = useState<CapturedImage[]>([]);

  const startSequence = () => {
    setCaptures([]);
    setAppState(AppState.CAPTURING);
  };

  const handleCapture = useCallback((dataUrl: string) => {
    const newImage: CapturedImage = {
      id: crypto.randomUUID(),
      dataUrl,
      filterId: filter.id,
    };
    setCaptures((prev) => [...prev, newImage]);
  }, [filter]);

  const handleSequenceComplete = useCallback(() => {
    // Small delay for UX
    setTimeout(() => {
        setAppState(AppState.REVIEW);
    }, 500);
  }, []);

  const handleRetake = () => {
    setCaptures([]);
    setAppState(AppState.IDLE);
  };

  return (
    <div className="min-h-screen bg-void text-gray-100 p-4 md:p-8 flex flex-col">
      {/* Header */}
      <header className="flex justify-between items-end border-b border-white/10 pb-6 mb-8 max-w-7xl mx-auto w-full">
        <div>
          <h1 className="font-display font-black text-3xl md:text-5xl tracking-tighter text-white">
            NEON<span className="text-acid">FLASH</span>
          </h1>
          <p className="font-mono text-xs md:text-sm text-gray-500 mt-1 uppercase tracking-widest">
            Digital Imaging Terminal v2.5
          </p>
        </div>
        <div className="hidden md:block text-right">
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse delay-75"></div>
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse delay-150"></div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center w-full max-w-7xl mx-auto">
        
        {appState !== AppState.REVIEW && (
          <>
            <Camera
              filter={filter}
              config={config}
              isCapturing={appState === AppState.CAPTURING}
              onCaptureComplete={handleCapture}
              onSequenceComplete={handleSequenceComplete}
            />
            
            <Controls
              currentFilter={filter}
              setFilter={setFilter}
              config={config}
              setConfig={setConfig}
              onStart={startSequence}
              disabled={appState === AppState.CAPTURING}
            />
          </>
        )}

        {appState === AppState.REVIEW && (
          <Gallery 
            images={captures} 
            onRetake={handleRetake} 
          />
        )}

      </main>

      {/* Footer */}
      <footer className="mt-12 text-center text-white/20 text-xs font-mono py-4">
        POWERED BY GEMINI 2.5 FLASH // <span className="hover:text-acid cursor-pointer">BUILD 9092</span>
      </footer>
    </div>
  );
};

export default App;
