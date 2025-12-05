import React, { useState, useRef } from 'react';
import { CapturedImage } from '../types';
import { analyzePhotos } from '../services/geminiService';

interface GalleryProps {
  images: CapturedImage[];
  onRetake: () => void;
}

const Gallery: React.FC<GalleryProps> = ({ images, onRetake }) => {
  const [analysis, setAnalysis] = useState<{ caption: string; rating: string; reason: string } | null>(null);
  const [loading, setLoading] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const handleMagicAnalysis = async () => {
    if (loading || analysis) return;
    setLoading(true);
    
    // Extract just the data URLs
    const dataUrls = images.map(img => img.dataUrl);
    const result = await analyzePhotos(dataUrls);
    
    setAnalysis(result);
    setLoading(false);
  };

  const downloadStrip = () => {
    // Simple download logic - usually you'd use html2canvas for the whole strip layout
    // but here we will download the first image for simplicity or implement a basic canvas stitcher.
    // Let's create a stitched image on the fly.
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx || images.length === 0) return;

    const imgElements = images.map(src => {
        const img = new Image();
        img.src = src.dataUrl;
        return img;
    });

    // Wait for load (in real app, handle async better)
    // Assuming cached since we just took them.
    const width = imgElements[0].width;
    const height = imgElements[0].height;
    
    canvas.width = width + 40; // 20px padding each side
    canvas.height = (height * images.length) + (20 * (images.length + 1)) + 100; // padding + footer

    // Background
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let y = 20;
    imgElements.forEach(img => {
        ctx.drawImage(img, 20, y, width, height);
        y += height + 20;
    });

    // Footer Text
    ctx.font = 'bold 40px monospace';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText('NEON FLASH', canvas.width / 2, canvas.height - 40);

    const link = document.createElement('a');
    link.download = `neonflash_${Date.now()}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-start animate-slide-up">
      
      {/* The Strip Visual */}
      <div 
        ref={stripRef}
        className="flex-shrink-0 mx-auto md:mx-0 bg-white p-4 pb-8 shadow-2xl rotate-1 transform transition-transform hover:rotate-0 duration-500"
        style={{ width: '320px', backgroundColor: '#fff' }}
      >
        <div className="flex flex-col gap-4">
          {images.map((img) => (
            <img 
              key={img.id} 
              src={img.dataUrl} 
              alt="Photobooth capture" 
              className="w-full aspect-[4/3] object-cover bg-gray-100 grayscale-0 block"
            />
          ))}
        </div>
        <div className="mt-6 text-center">
            <h2 className="font-display font-black text-2xl tracking-tighter text-black uppercase">Neon Flash</h2>
            <p className="font-mono text-xs text-gray-500 mt-1">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Actions & AI */}
      <div className="flex-1 w-full space-y-8">
        <div>
          <h2 className="text-4xl md:text-6xl font-display font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600 mb-4">
            SESSION COMPLETE
          </h2>
          <p className="text-gray-400 font-body text-lg max-w-md">
            Your sequence has been captured. Download your physical memory or let the machine dream about it.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
           <button 
             onClick={downloadStrip}
             className="px-8 py-4 bg-white text-black font-bold uppercase tracking-wide hover:bg-gray-200 transition-colors"
           >
             Download Strip
           </button>
           <button 
             onClick={onRetake}
             className="px-8 py-4 border border-white/20 text-white font-bold uppercase tracking-wide hover:border-white transition-colors"
           >
             New Session
           </button>
        </div>

        {/* AI Section */}
        <div className="border-t border-white/10 pt-8 mt-8">
          {!analysis && !loading && (
             <button 
                onClick={handleMagicAnalysis}
                className="group flex items-center gap-3 text-acid hover:text-white transition-colors"
             >
                <span className="text-2xl">✨</span>
                <span className="font-display font-bold text-xl uppercase border-b border-acid group-hover:border-white">
                  Generate Vibe Report
                </span>
             </button>
          )}

          {loading && (
            <div className="flex items-center gap-4 text-hot font-mono animate-pulse">
               <div className="w-4 h-4 bg-hot rounded-full"></div>
               PROCESSING NEURAL LINK...
            </div>
          )}

          {analysis && (
            <div className="bg-void-light border border-acid/30 p-6 rounded-lg relative overflow-hidden animate-slide-up">
              <div className="absolute -right-10 -top-10 text-9xl opacity-5 select-none">AI</div>
              
              <div className="relative z-10">
                <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-gray-500 font-mono text-xs uppercase">Vibe Rating</span>
                    <span className="text-4xl font-display font-black text-acid">{analysis.rating}/10</span>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4 italic">"{analysis.caption}"</h3>
                
                <div className="text-sm font-mono text-gray-400 border-l-2 border-hot pl-4">
                  {analysis.reason}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
