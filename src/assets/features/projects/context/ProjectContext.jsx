import React, { createContext, useReducer, useContext } from 'react';
import axios from 'axios';

const ProjectContext = createContext();

const initialState = {
  projects: [],
  currentProject: null,
  loading: false,
  error: null
};

const projectReducer = (state, action) => {
  switch (action.type) {
    case 'FETCH_PROJECTS_START':
      return { ...state, loading: true };
    case 'FETCH_PROJECTS_SUCCESS':
      return { 
        ...state, 
        projects: action.payload, 
        loading: false 
      };
    case 'CREATE_PROJECT_SUCCESS':
      return { 
        ...state, 
        projects: [action.payload, ...state.projects],
        currentProject: action.payload
      };
    case 'SET_CURRENT_PROJECT':
      return { 
        ...state, 
        currentProject: action.payload 
      };
    case 'UPDATE_PROJECT_SUCCESS':
      return {
        ...state,
        projects: state.projects.map(project => 
          project._id === action.payload._id ? action.payload : project
        ),
        currentProject: action.payload
      };
    case 'PROJECT_ERROR':
      return { 
        ...state, 
        error: action.payload, 
        loading: false 
      };
    default:
      return state;
  }
};

export const ProjectProvider = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, initialState);

  const projectActions = {
    fetchProjects: async () => {
      dispatch({ type: 'FETCH_PROJECTS_START' });
      try {
        const response = await axios.get('/api/projects');
        dispatch({ 
          type: 'FETCH_PROJECTS_SUCCESS', 
          payload: response.data 
        });
      } catch (error) {
        dispatch({ 
          type: 'PROJECT_ERROR', 
          payload: error.response?.data?.message || 'Failed to fetch projects' 
        });
      }
    },

    createProject: async (projectData) => {
      try {
        const response = await axios.post('/api/projects', projectData);
        dispatch({ 
          type: 'CREATE_PROJECT_SUCCESS', 
          payload: response.data 
        });
        return response.data;
      } catch (error) {
        dispatch({ 
          type: 'PROJECT_ERROR', 
          payload: error.response?.data?.message || 'Failed to create project' 
        });
      }
    },

    updateProject: async (projectId, updateData) => {
      try {
        const response = await axios.patch(`/api/projects/${projectId}`, updateData);
        dispatch({ 
          type: 'UPDATE_PROJECT_SUCCESS', 
          payload: response.data 
        });
        return response.data;
      } catch (error) {
        dispatch({ 
          type: 'PROJECT_ERROR', 
          payload: error.response?.data?.message || 'Failed to update project' 
        });
      }
    }
  };

  return (
    <ProjectContext.Provider value={{ ...state, ...projectActions }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProject = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProject must be used within a ProjectProvider');
  }
  return context;
};