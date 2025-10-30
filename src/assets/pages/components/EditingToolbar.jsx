import React from 'react';
import { FaCut, FaMagic, FaRandom } from 'react-icons/fa';
import './EditingToolbar.css';

const EditingToolbar = ({ onSplit, onTrim, onAddTransition, onAddEffect, selectedClipIndex }) => {
  return (
    <div className="editing-toolbar">
      <button 
        onClick={onSplit}
        disabled={selectedClipIndex === null}
        title="Split Clip"
      >
        <FaCut />
        <span>Split</span>
      </button>
      <button 
        onClick={onTrim}
        disabled={selectedClipIndex === null}
        title="Trim Clip"
      >
        <FaCut />
        <span>Trim</span>
      </button>
      <button 
        onClick={onAddEffect}
        disabled={selectedClipIndex === null}
        title="Add Effect"
      >
        <FaMagic />
        <span>Effects</span>
      </button>
      <button 
        onClick={onAddTransition}
        disabled={selectedClipIndex === null}
        title="Add Transition"
      >
        <FaRandom />
        <span>Transition</span>
      </button>
    </div>
  );
};

export default EditingToolbar;