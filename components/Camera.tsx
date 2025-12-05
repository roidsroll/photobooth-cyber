import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Filter, PhotoConfig } from '../types';

interface CameraProps {
  filter: Filter;
  config: PhotoConfig;
  isCapturing: boolean;
  onCaptureComplete: (image: string) => void;
  onSequenceComplete: () => void;
}

const Camera: React.FC<CameraProps> = ({
  filter,
  config,
  isCapturing,
  onCaptureComplete,
  onSequenceComplete,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [shotsTaken, setShotsTaken] = useState(0);
  const [flash, setFlash] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);

  // Initialize Camera
  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 },
            facingMode: 'user',
          },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setStreamError(null);
      } catch (err) {
        console.error("Error accessing camera:", err);
        setStreamError("Camera access denied or unavailable.");
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Capture Function
  const capturePhoto = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        // Flip horizontally to match mirror effect
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);

        // Apply Filter (Baking it in)
        if (filter.ctxFilter !== 'none') {
          ctx.filter = filter.ctxFilter;
        }

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Reset transform
        ctx.setTransform(1, 0, 0, 1, 0, 0);

        const dataUrl = canvas.toDataURL('image/png');
        onCaptureComplete(dataUrl);
        
        // Trigger Flash Visual
        setFlash(true);
        setTimeout(() => setFlash(false), 200);
      }
    }
  }, [filter, onCaptureComplete]);

  // Sequence Logic
  useEffect(() => {
    if (!isCapturing) {
      setShotsTaken(0);
      setCountdown(null);
      return;
    }

    if (shotsTaken >= config.count) {
      onSequenceComplete();
      return;
    }

    let timer = config.interval;
    setCountdown(timer);

    const intervalId = setInterval(() => {
      timer -= 1;
      setCountdown(timer);

      if (timer === 0) {
        clearInterval(intervalId);
        capturePhoto();
        setShotsTaken((prev) => prev + 1);
      }
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isCapturing, shotsTaken, config, capturePhoto, onSequenceComplete]);

  return (
    <div className="relative w-full max-w-4xl mx-auto aspect-video bg-void-light rounded-sm overflow-hidden border-2 border-void-light shadow-[0_0_40px_-10px_rgba(204,255,0,0.1)]">
      {/* Error State */}
      {streamError && (
        <div className="absolute inset-0 flex items-center justify-center text-red-500 font-bold bg-black z-50">
          {streamError}
        </div>
      )}

      {/* Video Feed */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover transform -scale-x-100"
        style={{ filter: filter.css }}
      />
      
      {/* Hidden Canvas for Capture */}
      <canvas ref={canvasRef} className="hidden" />

      {/* Overlays */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Grid Lines for aesthetics */}
        <div className="w-full h-full border-2 border-white/5 opacity-20 relative">
          <div className="absolute top-1/3 w-full h-px bg-white/10"></div>
          <div className="absolute top-2/3 w-full h-px bg-white/10"></div>
          <div className="absolute left-1/3 h-full w-px bg-white/10"></div>
          <div className="absolute left-2/3 h-full w-px bg-white/10"></div>
        </div>

        {/* Countdown */}
        {countdown !== null && countdown > 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="text-[12rem] font-display font-black text-white mix-blend-difference animate-pulse">
               {countdown}
             </div>
          </div>
        )}

        {/* Flash Effect */}
        {flash && <div className="absolute inset-0 bg-white animate-flash z-50"></div>}
      </div>
    </div>
  );
};

export default Camera;
