import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './assets/context/ThemeContext';
import { AuthProvider } from './assets/context/AuthContext';
import ErrorBoundary from './assets/components/common/ErrorBoundary';
import Spinner from './assets/components/ui/Spinner';
import './assets/components/ui/Spinner.css';
import './index.css';

// Lazy load pages
const Home = lazy(() => import('./assets/pages/HomePage'));
const Editing = lazy(() => import('./assets/pages/EditorPage'));
const Export = lazy(() => import('./assets/pages/Export'));
const Login = lazy(() => import('./assets/pages/AuthPage'));
const Navbar = lazy(() => import('./assets/components/layouts/Navbar'));
const Footer = lazy(() => import('./assets/components/layouts/Footer'));

const App = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <AuthProvider>
          <Router>
            <Suspense fallback={<Spinner />}>
              <Navbar />             
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/editing" element={<Editing />} />
                <Route path="/export" element={<Export />} />
                <Route path="/login" element={<Login />} />
              </Routes>
              <Footer />

            </Suspense>
          </Router>
        </AuthProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;