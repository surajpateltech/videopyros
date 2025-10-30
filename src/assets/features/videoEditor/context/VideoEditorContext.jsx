import React, { createContext, useContext, useReducer } from 'react';
import videoProcessor from '../utils/videoProcessing';

const VideoEditorContext = createContext();

const initialState = {
  currentVideo: null,
  editHistory: [],
  processingStatus: 'idle',
  selectedTool: null
};

const videoEditorReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CURRENT_VIDEO':
      return { 
        ...state, 
        currentVideo: action.payload,
        editHistory: [...state.editHistory, action.payload]
      };
    case 'UPDATE_PROCESSING_STATUS':
      return { ...state, processingStatus: action.payload };
    case 'SELECT_TOOL':
      return { ...state, selectedTool: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const VideoEditorProvider = ({ children }) => {
  const [state, dispatch] = useReducer(videoEditorReducer, initialState);

  const actions = {
    setCurrentVideo: (video) => {
      dispatch({ type: 'SET_CURRENT_VIDEO', payload: video });
    },
    processVideo: async (processingMethod, ...args) => {
      try {
        dispatch({ type: 'UPDATE_PROCESSING_STATUS', payload: 'processing' });
        const processedVideo = await videoProcessor[processingMethod](...args);
        dispatch({ type: 'SET_CURRENT_VIDEO', payload: processedVideo });
        dispatch({ type: 'UPDATE_PROCESSING_STATUS', payload: 'completed' });
        return processedVideo;
      } catch (error) {
        dispatch({ type: 'UPDATE_PROCESSING_STATUS', payload: 'error' });
        throw error;
      }
    },
    selectTool: (tool) => {
      dispatch({ type: 'SELECT_TOOL', payload: tool });
    },
    reset: () => {
      dispatch({ type: 'RESET' });
    }
  };

  return (
    <VideoEditorContext.Provider value={{ ...state, ...actions }}>
      {children}
    </VideoEditorContext.Provider>
  );
};

export const useVideoEditor = () => {
  const context = useContext(VideoEditorContext);
  if (!context) {
    throw new Error('useVideoEditor must be used within a VideoEditorProvider');
  }
  return context;
};