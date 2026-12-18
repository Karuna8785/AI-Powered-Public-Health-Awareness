import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { translations } from './i18n/translations';
import { AboutPage } from './pages/AboutPage';
import { AuthPage } from './pages/AuthPage';
import { ChatAssistantPage } from './pages/ChatAssistantPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiseasesPage } from './pages/DiseasesPage';
import { HomePage } from './pages/HomePage';
import { PreventionPage } from './pages/PreventionPage';
import { Language, PageRoute, RiskLevel, UserProfile } from './types/health';

const STORAGE_KEY = 'healthai_state_v1';

export function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [language, setLanguage] = useState<Language>('en');
  const [savedDiseaseIds, setSavedDiseaseIds] = useState<string[]>(['dengue']);
  const [completedPreventionIds, setCompletedPreventionIds] = useState<string[]>(['hand-hygiene']);
  const [recentChecks, setRecentChecks] = useState<
    { id: string; query: string; riskLevel: RiskLevel; date: string }[]
  >([]);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [pendingPrompt, setPendingPrompt] = useState<string | undefined>(undefined);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.language) setLanguage(parsed.language);
        if (Array.isArray(parsed.savedDiseaseIds)) setSavedDiseaseIds(parsed.savedDiseaseIds);
        if (Array.isArray(parsed.completedPreventionIds)) {
          setCompletedPreventionIds(parsed.completedPreventionIds);
        }
        if (Array.isArray(parsed.recentChecks)) setRecentChecks(parsed.recentChecks);
        if (parsed.user) setUser(parsed.user);
      }
    } catch {
      // Ignore invalid localStorage state
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language,
          savedDiseaseIds,
          completedPreventionIds,
          recentChecks,
          user,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [language, savedDiseaseIds, completedPreventionIds, recentChecks, user]);

  const t = translations[language];

  const toggleSavedDisease = (id: string) => {
    setSavedDiseaseIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const togglePrevention = (id: string) => {
    setCompletedPreventionIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const recordCheck = (query: string, riskLevel: RiskLevel) => {
    setRecentChecks((prev) => [
      {
        id: `chk-${Date.now()}`,
        query,
        riskLevel,
        date: new Date().toLocaleDateString(),
      },
      ...prev.slice(0, 14),
    ]);
  };

  const handleAskAboutDisease = (prompt: string) => {
    setPendingPrompt(prompt);
    setCurrentPage('chat');
  };

  const handleAuthSuccess = (name: string, email: string) => {
    setUser({
      name,
      email,
      preferredLanguage: language,
      savedDiseaseIds,
      completedPreventionIds,
      recentChecks,
    });
    setCurrentPage('dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        language={language}
        onLanguageChange={setLanguage}
        t={t}
        user={user}
        onLogout={() => setUser(null)}
      />

      <main style={{ flex: 1 }}>
        {currentPage === 'home' && <HomePage t={t} onNavigate={setCurrentPage} />}
        {currentPage === 'chat' && (
          <ChatAssistantPage
            t={t}
            language={language}
            initialPrompt={pendingPrompt}
            onClearInitialPrompt={() => setPendingPrompt(undefined)}
            onRecordCheck={recordCheck}
          />
        )}
        {currentPage === 'diseases' && (
          <DiseasesPage
            t={t}
            language={language}
            savedIds={savedDiseaseIds}
            onToggleSave={toggleSavedDisease}
            onAskAI={handleAskAboutDisease}
          />
        )}
        {currentPage === 'prevention' && (
          <PreventionPage
            t={t}
            language={language}
            completedIds={completedPreventionIds}
            onToggleComplete={togglePrevention}
          />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage
            t={t}
            language={language}
            savedIds={savedDiseaseIds}
            completedPreventionIds={completedPreventionIds}
            recentChecks={recentChecks}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'about' && <AboutPage t={t} />}
        {currentPage === 'auth' && <AuthPage t={t} onAuthSuccess={handleAuthSuccess} />}
      </main>

      <Footer t={t} onNavigate={setCurrentPage} />
    </div>
  );
}

export default App;
