import React from 'react';
import './TransitionModal.css';

const TransitionModal = ({ onClose, onAddTransition }) => {
  const transitions = [
    { id: 'fade', name: 'Fade' },
    { id: 'slide', name: 'Slide' },
    { id: 'zoom', name: 'Zoom' },
    { id: 'wipe', name: 'Wipe' },
    { id: 'dissolve', name: 'Dissolve' }
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Add Transition</h2>
        <div className="transitions-grid">
          {transitions.map(transition => (
            <button
              key={transition.id}
              onClick={() => onAddTransition(transition)}
              className="transition-button"
            >
              {transition.name}
            </button>
          ))}
        </div>
        <button onClick={onClose} className="close-button">Close</button>
      </div>
    </div>
  );
};

export default TransitionModal;