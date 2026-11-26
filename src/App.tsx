import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { AnalyzePage } from './pages/AnalyzePage';
import { BilingualReviewPage } from './pages/BilingualReviewPage';
import { BatchAnalysisPage } from './pages/BatchAnalysisPage';
import { ResearchPage } from './pages/ResearchPage';

export function App() {
  const [globalLanguage, setGlobalLanguage] = useState<'en' | 'hi'>('en');

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-background text-text-primary selection:bg-primary-subtle selection:text-primary">
        <Header
          currentLanguage={globalLanguage}
          onLanguageChange={setGlobalLanguage}
        />

        <div className="flex-1 flex flex-col">
          <Routes>
            <Route path="/" element={<AnalyzePage />} />
            <Route path="/bilingual" element={<BilingualReviewPage />} />
            <Route path="/batch" element={<BatchAnalysisPage />} />
            <Route path="/research" element={<ResearchPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
