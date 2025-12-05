import React from 'react';
import { FILTERS } from '../constants';
import { Filter, PhotoConfig } from '../types';

interface ControlsProps {
  currentFilter: Filter;
  setFilter: (f: Filter) => void;
  config: PhotoConfig;
  setConfig: (c: PhotoConfig) => void;
  onStart: () => void;
  disabled: boolean;
}

const Controls: React.FC<ControlsProps> = ({
  currentFilter,
  setFilter,
  config,
  setConfig,
  onStart,
  disabled
}) => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8 p-6 border border-white/10 bg-void/50 backdrop-blur-md rounded-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Filter Selection */}
        <div className="space-y-4">
          <h3 className="text-acid font-display font-bold uppercase tracking-widest text-sm">
            01 // Select Filter
          </h3>
          <div className="flex flex-wrap gap-3">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f)}
                disabled={disabled}
                className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border ${
                  currentFilter.id === f.id
                    ? 'bg-acid text-black border-acid shadow-[0_0_15px_rgba(204,255,0,0.4)]'
                    : 'bg-transparent text-gray-400 border-white/20 hover:border-white/50 hover:text-white'
                }`}
              >
                {f.name}
              </button>
            ))}
          </div>
        </div>

        {/* Configuration */}
        <div className="space-y-4">
           <h3 className="text-acid font-display font-bold uppercase tracking-widest text-sm">
            02 // Configure Run
          </h3>
          <div className="flex gap-6">
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-2 uppercase">Count</label>
              <div className="flex items-center gap-2">
                {[1, 3, 4, 6].map((num) => (
                  <button
                    key={num}
                    onClick={() => setConfig({ ...config, count: num })}
                    disabled={disabled}
                    className={`w-10 h-10 flex items-center justify-center rounded border transition-colors ${
                      config.count === num
                        ? 'border-hot text-hot bg-hot/10'
                        : 'border-white/10 text-gray-500 hover:border-white/30'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex-1">
               <label className="block text-xs text-gray-500 mb-2 uppercase">Timer (s)</label>
               <input
                type="range"
                min="1"
                max="10"
                value={config.interval}
                onChange={(e) => setConfig({...config, interval: parseInt(e.target.value)})}
                disabled={disabled}
                className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-acid"
               />
               <div className="text-right text-acid font-mono text-sm mt-1">{config.interval}s</div>
            </div>
          </div>
        </div>
      </div>

      {/* Big Start Button */}
      <button
        onClick={onStart}
        disabled={disabled}
        className="w-full mt-8 bg-white text-black font-display font-black text-2xl uppercase py-6 rounded hover:bg-acid transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
      >
        <span className="relative z-10 group-hover:tracking-widest transition-all">Start Sequence</span>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
      </button>
    </div>
  );
};

export default Controls;
