import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import LiveDetection from './pages/LiveDetection';
import TransactionAnalysis from './pages/TransactionAnalysis';
import QuantumInsights from './pages/QuantumInsights';
import AdminAnalytics from './pages/AdminAnalytics';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Render active page subview
  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing setCurrentPage={setCurrentPage} />;
      case 'dashboard':
        return <Dashboard setCurrentPage={setCurrentPage} />;
      case 'live':
        return <LiveDetection />;
      case 'analysis':
        return <TransactionAnalysis />;
      case 'quantum':
        return <QuantumInsights />;
      case 'admin':
        return <AdminAnalytics />;
      default:
        return <Landing setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-cyber-dark text-slate-100 flex relative">
      {/* Background Radial Glow Backdrop */}
      <div className="absolute top-0 inset-x-0 h-[500px] bg-radial-gradient pointer-events-none z-0"></div>

      {/* Navigation Sidebar */}
      <Sidebar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
      />

      {/* Main Content Workspace */}
      <main className={`flex-1 min-h-screen relative z-10 p-8 md:p-12 overflow-x-hidden transition-all duration-305 ${
        isCollapsed ? 'pl-24' : 'pl-80'
      }`}>
        <div className="max-w-6xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
