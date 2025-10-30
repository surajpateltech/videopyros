import React, { useState, useRef } from 'react';
import { useVideoEditor } from '../context/VideoEditorContext';

const Timeline = () => {
  const { currentVideo, processVideo } = useVideoEditor();
  const [trimRange, setTrimRange] = useState({ start: 0, end: 0 });
  const videoRef = useRef(null);

  const handleTrim = async () => {
    try {
      const trimmedVideo = await processVideo(
        'trimVideo', 
        currentVideo, 
        trimRange.start, 
        trimRange.end
      );
      // Handle trimmed video
    } catch (error) {
      console.error('Trimming failed', error);
    }
  };

  return (
    <div className="timeline-container">
      <div className="video-preview">
        <video ref={videoRef} src={URL.createObjectURL(currentVideo)} controls />
      </div>
      <div className="trim-controls">
        <input 
          type="range" 
          min="0" 
          max={videoRef.current?.duration || 0}
          value={trimRange.start}
          onChange={(e) => setTrimRange(prev => ({ 
            ...prev, 
            start: parseFloat(e.target.value) 
          }))}
        />
        <input 
          type="range" 
          min="0" 
          max={videoRef.current?.duration || 0}
          value={trimRange.end}
          onChange={(e) => setTrimRange(prev => ({ 
            ...prev, 
            end: parseFloat(e.target.value) 
          }))}
        />
        <button onClick={handleTrim}>Trim Video</button>
      </div>
    </div>
  );
};

export default Timeline;