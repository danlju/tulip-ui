import React from 'react';
import { MoonIcon, SunIcon } from 'lucide-react';
import { useDarkMode } from '../contexts/DarkModeContext';
export function DarkModeToggle() {
  const {
    isDarkMode,
    toggleDarkMode
  } = useDarkMode();
  return <button onClick={toggleDarkMode} className="p-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors" aria-label="Toggle dark mode">
      {isDarkMode ? <SunIcon className="w-5 h-5 text-yellow-500" /> : <MoonIcon className="w-5 h-5 text-gray-700" />}
    </button>;
}