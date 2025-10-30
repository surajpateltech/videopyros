import React from 'react';
import './Timeline.css';

const Timeline = ({ duration, currentTime, onSeek, clips, onClipSelect, selectedClipIndex }) => {
  const handleTimelineClick = (e) => {
    const timeline = e.currentTarget;
    const rect = timeline.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    const newTime = percentage * duration;
    onSeek(newTime);
  };

  return (
    <div className="timeline">
      <div className="timeline-ruler" onClick={handleTimelineClick}>
        <div 
          className="timeline-progress" 
          style={{ width: `${(currentTime / duration) * 100}%` }}
        />
      </div>
      <div className="clips-container">
        {clips.map((clip, index) => (
          <div
            key={clip.id}
            className={`clip ${selectedClipIndex === index ? 'selected' : ''}`}
            style={{
              width: `${((clip.end - clip.start) / duration) * 100}%`,
              left: `${(clip.start / duration) * 100}%`
            }}
            onClick={() => onClipSelect(index)}
          >
            <div className="clip-info">
              <span>{clip.file.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;