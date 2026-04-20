import React from 'react';
import { AppRouter } from './AppRouter';
import { DarkModeProvider } from './contexts/DarkModeContext';
export function App() {
  return <DarkModeProvider>
      <AppRouter />
    </DarkModeProvider>;
}