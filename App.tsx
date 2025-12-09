import React, { useState, useEffect } from 'react';
import { CreateSnippet } from './views/CreateSnippet';
import { ViewSnippet } from './views/ViewSnippet';

const App: React.FC = () => {
  const [route, setRoute] = useState<string>(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Router Logic
  // Route: #/s/:id -> ViewSnippet
  // Route: (empty) or #/ -> CreateSnippet

  const viewMatch = route.match(/^#\/s\/(.+)$/);

  if (viewMatch) {
    const snippetId = viewMatch[1];
    return <ViewSnippet snippetId={snippetId} />;
  }

  return <CreateSnippet />;
};

export default App;