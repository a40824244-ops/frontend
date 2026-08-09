import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import Cta from "./components/Cta";
import Footer from "./components/Footer";
import AiAnalyzer from "./components/AiAnalyzer";
import AdminDashboard from "./components/AdminDashboard";
import ModelTrainingDashboard from "./components/ModelTrainingDashboard";
import LoginPage from "./components/LoginPage";
import AdminAuthModal from "./components/AdminAuthModal";

function App() {
  const [activeTab, setActiveTab] = useState("hero");

  // Auth State — check existing session from localStorage
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const session = JSON.parse(localStorage.getItem("civicai_session") || "null");
      return session?.email || null;
    } catch {
      return null;
    }
  });

  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [adminToken, setAdminToken] = useState(null);

  const handleAdminLoginSuccess = (email, role, token) => {
    // We only need token for re-auth; store it temporarily
    setAdminToken(token);
    setShowAdminLogin(false);
    setActiveTab('dashboard');
  };

  const handleSetActiveTab = (tab) => {
    setActiveTab(tab);
  };

  const handleLogin = (email) => {
    setCurrentUser(email);
    setActiveTab("hero");
  };

  const handleLogout = () => {
    localStorage.removeItem("civicai_session");
    setCurrentUser(null);
  };

  // ── If NOT logged in → show Login Page (full screen, no app access)
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Render admin login modal when needed
  const adminLoginModal = showAdminLogin ? (
    <AdminAuthModal
      onSuccess={handleAdminLoginSuccess}
      onCancel={() => setShowAdminLogin(false)}
      initialEmail={currentUser || ''}
    />
  ) : null;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans antialiased text-slate-900">
      {adminLoginModal}
      <Header
        activeTab={activeTab}
        setActiveTab={handleSetActiveTab}
        currentUser={currentUser}
        onLogout={handleLogout}
        onAdminPortal={() => handleSetActiveTab('dashboard')}
      />

      <main className="flex-1">
        {activeTab === "hero" && (
          <>
            <Hero onStartAnalyze={() => handleSetActiveTab("analyzer")} />
            <Features />
            <Testimonials />
            <Cta onStartAnalyze={() => handleSetActiveTab("analyzer")} />
          </>
        )}

        {activeTab === "analyzer" && (
          <div className="max-w-6xl mx-auto p-6 md:p-12">
            <div className="mb-6 flex justify-between items-center">
              <button
                onClick={() => handleSetActiveTab("hero")}
                className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1"
              >
                ← Back to Home
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSetActiveTab("training")}
                  className="text-xs font-bold bg-blue-50 text-blue-600 border border-blue-200 px-3 py-1.5 rounded-lg hover:bg-blue-100"
                >
                  Dashboard →
                </button>
              </div>
            </div>
            <AiAnalyzer onBack={() => handleSetActiveTab("hero")} />
          </div>
        )}

        {activeTab === "training" && (
          <div className="max-w-6xl mx-auto p-6 md:p-12">
            <div className="mb-6 flex justify-between items-center">
              <button
                onClick={() => handleSetActiveTab("hero")}
                className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1"
              >
                ← Back to Home
              </button>
              <button
                onClick={() => handleSetActiveTab("analyzer")}
                className="text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                Test AI Analyzer →
              </button>
            </div>
            <ModelTrainingDashboard />
          </div>
        )}

        {activeTab === "features" && (
          <div className="py-8">
            <Features />
          </div>
        )}

        {/* PROTECTED: Admin Dashboard — logged-in user ki email se single identity view */}
        {activeTab === "dashboard" && currentUser && (
          <div className="max-w-6xl mx-auto p-6 md:p-12">
            <div className="mb-6 flex justify-between items-center">
              <button
                onClick={() => handleSetActiveTab("hero")}
                className="text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1"
              >
                ← Back to Home
              </button>
              <button
                onClick={() => handleSetActiveTab("analyzer")}
                className="text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200 px-3 py-1.5 rounded-lg hover:bg-emerald-100"
              >
                + New Complaint
              </button>
            </div>
            <AdminDashboard currentUser={currentUser} onBack={() => handleSetActiveTab("hero")} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
