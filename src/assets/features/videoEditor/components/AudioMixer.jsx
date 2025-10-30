import React, { useState, useRef, useEffect } from 'react';
import WaveSurfer from 'wavesurfer.js';

const AudioMixer = ({ audioFile, onAudioProcess }) => {
  const [volume, setVolume] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const waveformRef = useRef(null);
  const waveSurferRef = useRef(null);

  useEffect(() => {
    if (audioFile) {
      waveSurferRef.current = WaveSurfer.create({
        container: waveformRef.current,
        waveColor: 'violet',
        progressColor: 'purple',
        responsive: true,
        height: 100,
        barWidth: 2,
        barRadius: 3,
        cursorWidth: 1
      });

      waveSurferRef.current.loadBlob(audioFile);

      waveSurferRef.current.on('ready', () => {
        // Trigger initial audio processing
        onAudioProcess({
          volume,
          duration: waveSurferRef.current.getDuration()
        });
      });

      return () => {
        waveSurferRef.current.destroy();
      };
    }
  }, [audioFile]);

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    
    if (waveSurferRef.current) {
      waveSurferRef.current.setVolume(newVolume);
      onAudioProcess({
        volume: newVolume,
        duration: waveSurferRef.current.getDuration()
      });
    }
  };

  const togglePlayPause = () => {
    if (waveSurferRef.current) {
      waveSurferRef.current.playPause();
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="audio-mixer">
      <div ref={waveformRef} className="waveform" />
      <div className="audio-controls">
        <button onClick={togglePlayPause}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <div className="volume-control">
          <label>Volume</label>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.1" 
            value={volume}
            onChange={handleVolumeChange}
          />
        </div>
      </div>
    </div>
  );
};

export default AudioMixer;