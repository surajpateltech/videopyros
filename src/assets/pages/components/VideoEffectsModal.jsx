import React from 'react';
import './VideoEffectsModal.css';

const VideoEffectsModal = ({ onClose, onAddEffect }) => {
  const effects = [
    { id: 'blur', name: 'Blur', value: 'blur(5px)' },
    { id: 'brightness', name: 'Brightness', value: 'brightness(150%)' },
    { id: 'contrast', name: 'Contrast', value: 'contrast(200%)' },
    { id: 'grayscale', name: 'Grayscale', value: 'grayscale(100%)' },
    { id: 'sepia', name: 'Sepia', value: 'sepia(100%)' }
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add Effect</h2>
        <div className="effects-grid">
          {effects.map(effect => (
            <button
              key={effect.id}
              onClick={() => onAddEffect(effect)}
              className="effect-button"
            >
              {effect.name}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="close-button">Close</button>
      </div>
    </div>
  );
};

export default VideoEffectsModal;