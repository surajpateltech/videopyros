import React, { useState, useCallback, useRef, useEffect } from 'react';
import { useDropzone } from 'react-dropzone';
import { 
  FaCloudUploadAlt, 
  FaVideo, 
  FaMusic, 
  FaImage, 
  FaPlus, 
  FaTrash, 
  FaCut, 
  FaFont, 
  FaPalette,
  FaVolumeUp,
  FaPlay,
  FaPause,
  FaStop,
  FaExpand,
  FaCompress,
  FaSave,
  FaFileExport
} from 'react-icons/fa';

import Timeline from './components/Timeline';
import EditingToolbar from './components/EditingToolbar';
import VideoEffectsModal from './components/VideoEffectsModal';
import TransitionModal from './components/TransitionModal';

import './EditorPage.css';

const EditorPage = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [currentClips, setCurrentClips] = useState([]);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedClipIndex, setSelectedClipIndex] = useState(null);
  const [showEffectsModal, setShowEffectsModal] = useState(false);
  const [showTransitionModal, setShowTransitionModal] = useState(false);
  const videoRef = useRef(null);

  const onDrop = useCallback(acceptedFiles => {
    const newFiles = acceptedFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      preview: URL.createObjectURL(file),
      type: file.type.startsWith('video/') ? 'video' : 
             file.type.startsWith('audio/') ? 'audio' : 
             file.type.startsWith('image/') ? 'image' : 'other'
    }));

    const newClips = newFiles.map(file => ({
      id: file.id,
      file: file.file,
      preview: file.preview,
      start: 0,
      end: file.type === 'video' ? 
        videoRef.current?.duration || 10 : 5,
      effects: [],
      transitions: []
    }));

    setUploadedFiles(prevFiles => [...prevFiles, ...newFiles]);
    setCurrentClips(prevClips => [...prevClips, ...newClips]);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.avi', '.mov'],
      'audio/*': ['.mp3', '.wav'],
      'image/*': ['.jpg', '.jpeg', '.png', '.gif']
    },
    multiple: true
  });

  const handleSeek = (time) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const handlePlayPause = () => {
    const video = videoRef.current;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleSplitClip = () => {
    if (selectedClipIndex === null || !videoRef.current) return;

    const clipToSplit = currentClips[selectedClipIndex];
    const newClips = [
      {
        ...clipToSplit,
        end: currentTime
      },
      {
        ...clipToSplit,
        id: Date.now() + Math.random(),
        start: currentTime,
        end: clipToSplit.end
      }
    ];

    const updatedClips = [
      ...currentClips.slice(0, selectedClipIndex),
      ...newClips,
      ...currentClips.slice(selectedClipIndex + 1)
    ];

    setCurrentClips(updatedClips);
    setSelectedClipIndex(null);
  };

  const handleTrimClip = () => {
    if (selectedClipIndex === null) return;
    
    const updatedClips = currentClips.map((clip, index) => 
      index === selectedClipIndex 
        ? { ...clip, start: currentTime } 
        : clip
    );

    setCurrentClips(updatedClips);
    setSelectedClipIndex(null);
  };

  const handleAddEffect = (effect) => {
    if (selectedClipIndex !== null) {
      const updatedClips = currentClips.map((clip, index) => 
        index === selectedClipIndex 
          ? { ...clip, effects: [...clip.effects, effect] } 
          : clip
      );
      setCurrentClips(updatedClips);
      setShowEffectsModal(false);
    }
  };

  const handleAddTransition = (transition) => {
    if (selectedClipIndex !== null) {
      const updatedClips = currentClips.map((clip, index) => 
        index === selectedClipIndex 
          ? { ...clip, transitions: [...clip.transitions, transition] } 
          : clip
      );
      setCurrentClips(updatedClips);
      setShowTransitionModal(false);
    }
  };

  const handleExportProject = () => {
    // Future: Implement project export logic
    console.log('Exporting project', currentClips);
  };

  const handleSaveProject = () => {
    // Future: Implement project save logic
    localStorage.setItem('videoPyrosProject', JSON.stringify(currentClips));
    alert('Project saved successfully!');
  };

  return (
    <div className="editor-page">
      <div className="editor-container">
        <div className="video-editing-area">
          {uploadedFiles.length > 0 ? (
            <div className="video-preview-container">
              <video 
                ref={videoRef}
                src={uploadedFiles[0].preview}
                className="video-preview"
                onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
              />
              
              <div className="video-controls">
                <button onClick={handlePlayPause}>
                  {isPlaying ? <FaPause /> : <FaPlay />}
                </button>
                <button onClick={() => videoRef.current.pause()}>
                  <FaStop />
                </button>
                <button onClick={handleSaveProject}>
                  <FaSave /> Save
                </button>
                <button onClick={handleExportProject}>
                  <FaFileExport /> Export
                </button>
              </div>
            </div>
          ) : (
            <div {...getRootProps()} className="dropzone">
              <input {...getInputProps()} />
              <FaCloudUploadAlt className="upload-icon" />
              <p>Drag 'n' drop media files, or click to select</p>
            </div>
          )}

          <Timeline 
            duration={videoRef.current?.duration || 0}
            currentTime={currentTime}
            onSeek={handleSeek}
            clips={currentClips}
            onClipSelect={(index) => setSelectedClipIndex(index)}
            selectedClipIndex={selectedClipIndex}
          />

          <EditingToolbar 
            onSplit={handleSplitClip}
            onTrim={handleTrimClip}
            onAddTransition={() => setShowTransitionModal(true)}
            onAddEffect={() => setShowEffectsModal(true)}
            selectedClipIndex={selectedClipIndex}
          />

          {showEffectsModal && (
            <VideoEffectsModal 
              onClose={() => setShowEffectsModal(false)}
              onAddEffect={handleAddEffect}
            />
          )}

          {showTransitionModal && (
            <TransitionModal 
              onClose={() => setShowTransitionModal(false)}
              onAddTransition={handleAddTransition}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default EditorPage;