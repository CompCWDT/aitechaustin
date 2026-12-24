
import React from 'react';
import { Route, Routes, BrowserRouter as Router } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './pages/HomePage.jsx';
import AICompaniesHubPage from './pages/AICompaniesHubPage.jsx';
import TopAICompaniesPage from './pages/TopAICompaniesPage.jsx';
import AustinAIDirectoryPage from './pages/AustinAIDirectoryPage.jsx';
import AIConsultingCompaniesPage from './pages/AIConsultingCompaniesPage.jsx';
import AISoftwareCompaniesPage from './pages/AISoftwareCompaniesPage.jsx';
import CompanyPage from './pages/CompanyPage.jsx';
import AIJobsHubPage from './pages/AIJobsHubPage.jsx';
import AISalaryPage from './pages/AISalaryPage.jsx';
import JobPage from './pages/JobPage.jsx';
import EcosystemOverviewPage from './pages/EcosystemOverviewPage.jsx';
import WhyAustinAIHubPage from './pages/WhyAustinAIHubPage.jsx';
import AIIndustryGrowthPage from './pages/AIIndustryGrowthPage.jsx';
import LegalPage from './pages/LegalPage.jsx';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ai-companies-austin/" element={<AICompaniesHubPage />} />
        <Route path="/top-ai-companies-austin/" element={<TopAICompaniesPage />} />
        <Route path="/austin-ai-directory/" element={<AustinAIDirectoryPage />} />
        <Route path="/ai-consulting-companies-austin/" element={<AIConsultingCompaniesPage />} />
        <Route path="/ai-software-companies-austin/" element={<AISoftwareCompaniesPage />} />
        <Route path="/company/:slug" element={<CompanyPage />} />
        <Route path="/ai-jobs-austin/" element={<AIJobsHubPage />} />
        <Route path="/ai-salary-austin/" element={<AISalaryPage />} />
        <Route path="/jobs/:slug" element={<JobPage />} />
        <Route path="/ai-tech-austin-overview/" element={<EcosystemOverviewPage />} />
        <Route path="/why-austin-ai-hub/" element={<WhyAustinAIHubPage />} />
        <Route path="/ai-industry-growth-austin/" element={<AIIndustryGrowthPage />} />
        <Route path="/privacy/" element={<LegalPage kind="privacy" />} />
        <Route path="/terms/" element={<LegalPage kind="terms" />} />
      </Routes>
    </Router>
  );
}

export default App;
