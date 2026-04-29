import React, { useState, useEffect } from 'react';
import Home from './pages/Home';
import Admin from './pages/Admin';

import { Toaster } from 'react-hot-toast';

function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      {currentPath === '/admin' ? <Admin /> : <Home />}
    </>
  );
}

export default App;
