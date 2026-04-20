import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ProjectList } from './pages/ProjectList';
import { BuildHistory } from './pages/BuildHistory';
export function AppRouter() {
  return <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProjectList />} />
        <Route path="/project/:projectId" element={<BuildHistory />} />
      </Routes>
    </BrowserRouter>;
}