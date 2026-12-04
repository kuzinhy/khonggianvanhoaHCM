import React from 'react';
import { AppProvider } from './AppContext';
import { HcmCulturalSpacePage } from './HcmCulturalSpacePage';
import { HcmErrorBoundary } from './components/HcmErrorBoundary';

export function App() {
  return (
    <HcmErrorBoundary>
      <AppProvider>
        <HcmCulturalSpacePage />
      </AppProvider>
    </HcmErrorBoundary>
  );
}

export default App;
