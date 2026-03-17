"use client";

import { useEffect, useRef, useState } from "react";
import { ScanLine, RefreshCcw, Camera, X, CheckCircle2, AlertTriangle, Info } from "lucide-react";
import "./scanner.css";

export default function ScannerPage() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [hasPermission, setHasPermission] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [captureImage, setCaptureImage] = useState(null);
  const [scanResult, setScanResult] = useState(null);

  useEffect(() => {
    let stream = null;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" }
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setHasPermission(true);
      } catch (err) {
        console.error("Camera error:", err);
        setHasPermission(false);
      }
    }

    startCamera();

    return () => {
      // Cleanup video stream on unmount
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    // Draw current video frame to canvas
    const video = videoRef.current;
    const canvas = canvasRef.current;
    
    // Set canvas to match video dimensions
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    
    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    // Extract base64 image (which we could send to a real API)
    const base64Image = canvas.toDataURL("image/jpeg");
    setCaptureImage(base64Image);
    
    // Stop video view, start scanning animation
    setIsScanning(true);
    
    // Call the real API
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: base64Image })
      });
      
      if (!response.ok) {
        throw new Error(`API returned ${response.status}`);
      }
      
      const result = await response.json();
      setScanResult(result);
    } catch (err) {
      console.error("Error analyzing image:", err);
      // Fallback result in case of failure/no API key during testing
      setScanResult({
        item: "Unknown Item (API Error)",
        category: "Garbage",
        color: "#ef4444",
        confidence: "0%",
        instructions: "Could not connect to the AI service. Please check your API key or network connection."
      });
    } finally {
      setIsScanning(false);
    }
  };

  const handleReset = () => {
    setCaptureImage(null);
    setScanResult(null);
    setIsScanning(false);
  };

  if (hasPermission === false) {
    return (
      <div className="scanner-container fade-in">
        <div className="permission-error glass-panel">
          <Camera size={48} className="text-secondary" />
          <h2>Camera Access Required</h2>
          <p>Please allow camera permissions in your browser to use the Upscale Scanner.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="scanner-container fade-in">
      <div className="scanner-header">
        <h1>AI Item Scanner</h1>
        <p>Point at any item to see how to recycle it.</p>
      </div>

      <div className="scanner-viewfinder glass-panel">
        <div className="video-wrapper">
          <video 
            ref={videoRef} 
            autoPlay 
            playsInline 
            muted 
            className="camera-feed live"
            style={{ display: captureImage ? 'none' : 'block' }}
          />
          {captureImage && (
            <img src={captureImage} alt="Captured Item" className="camera-feed captured" />
          )}
          
          <canvas ref={canvasRef} style={{ display: 'none' }} />

          {/* Overlay UI */}
          <div className="scan-overlay">
            <div className={`scan-line ${isScanning ? 'animate-scan' : 'hidden'}`}></div>
            {!captureImage && (
              <>
                <div className="corner top-left"></div>
                <div className="corner top-right"></div>
                <div className="corner bottom-left"></div>
                <div className="corner bottom-right"></div>
              </>
            )}
            
            {/* Analyzing State UI */}
            {isScanning && (
               <div className="analyzing-badge glass-panel fade-in">
                 <RefreshCcw size={16} className="spin-icon text-accent" />
                 <span>AI Analyzing Material...</span>
               </div>
            )}
          </div>
        </div>
        
        {/* Results Card Overlay */}
        {scanResult && (
          <div className="results-card glass-panel slide-up">
            <button className="results-close" onClick={handleReset}>
              <X size={20} />
            </button>
            <div className="results-header">
              <span 
                className="category-badge" 
                style={{ backgroundColor: `${scanResult.color}20`, color: scanResult.color, border: `1px solid ${scanResult.color}40` }}
              >
                {scanResult.category === 'Recycling' || scanResult.category === 'Compost' ? <CheckCircle2 size={16} /> : <AlertTriangle size={16} />}
                {scanResult.category}
              </span>
              <span className="confidence-text">{scanResult.confidence} Match</span>
            </div>
            <h2>{scanResult.item}</h2>
            <div className="instructions-box">
              <Info size={18} className="text-secondary" />
              <p>{scanResult.instructions}</p>
            </div>
          </div>
        )}
        
        <div className="scanner-controls">
          <button className="icon-btn glass-panel text-secondary" onClick={handleReset}>
            <RefreshCcw size={20} />
          </button>
          
          <button 
            className={`capture-btn ${isScanning ? 'processing' : ''}`}
            onClick={handleCapture}
            disabled={isScanning || scanResult}
          >
            <div className="capture-inner">
              <ScanLine size={28} />
            </div>
          </button>
          
          <div style={{ width: 44 }}></div> {/* Spacer for alignment */}
        </div>
      </div>
    </div>
  );
}
