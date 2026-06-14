import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ConfigurationWorkspace from './components/ConfigurationWorkspace';
import AllTemplates from './components/AllTemplates';
import TemplateDetailsPage from './pages/TemplateDetailsPage';
import RecordDetailsPage from './pages/RecordDetailsPage';
import { CardProvider } from './context/CardContext';
import { TemplateProvider, useTemplates } from './context/TemplateContext';

function MainLayout() {
  const { activeView } = useTemplates();

  return (
    <div className="flex h-screen bg-workspace-bg font-sans text-primary-text">
      <Sidebar />
      {activeView === 'Dashboard' && <Dashboard />}
      {activeView === 'Configuration' && <ConfigurationWorkspace />}
      {activeView === 'AllTemplates' && <AllTemplates />}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TemplateProvider>
        <CardProvider>
          <Routes>
            <Route path="/templates/:templateSlug" element={<TemplateDetailsPage />} />
            <Route path="/templates/:templateSlug/:recordId" element={<RecordDetailsPage />} />
            <Route path="*" element={<MainLayout />} />
          </Routes>
        </CardProvider>
      </TemplateProvider>
    </BrowserRouter>
  );
}

export default App;
