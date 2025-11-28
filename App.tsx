import React, { useState, useEffect } from 'react';
import { GameState, QuizConfig, QuizQuestion, Theme, Language, UserStats } from './types';
import { SetupScreen } from './components/SetupScreen';
import { QuizGame } from './components/QuizGame';
import { ResultsScreen } from './components/ResultsScreen';
import { UserStatsScreen } from './components/UserStatsScreen';
import { generateQuiz } from './services/geminiService';
import { AlertCircle, Palette, Globe, Home as HomeIcon, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { translations } from './translations';
import { setMuted, playClick } from './services/soundService';

const STORAGE_KEY = 'biblioQuizState';
const THEME_KEY = 'biblioQuizTheme';
const LANG_KEY = 'biblioQuizLang';
const SOUND_KEY = 'biblioQuizSound';
const STATS_KEY = 'biblioQuizStats';

const themes: Record<Theme, React.CSSProperties> = {
  Antico: {
    '--bg-main': '#FDFBF7',
    '--bg-card': '#FFFFFF',
    '--text-main': '#1E293B',
    '--text-muted': '#64748B',
    '--primary': '#1E3A8A',
    '--secondary': '#D4AF37',
    '--secondary-light': '#F3E5AB',
    '--accent': '#B45309',
    '--border': '#E2E8F0',
    '--bg-muted': '#F1F5F9',
    '--font-sans': '"Inter", sans-serif',
    '--font-serif': '"Merriweather", serif',
    '--bg-image': 'url("https://images.unsplash.com/photo-1524901548305-08eeddc35080?q=80&w=2670&auto=format&fit=crop")',
    '--overlay-color': 'rgba(253, 251, 247, 0.80)'
  } as React.CSSProperties,
  Moderno: {
    '--bg-main': '#0F172A',
    '--bg-card': '#1E293B',
    '--text-main': '#F8FAFC',
    '--text-muted': '#94A3B8',
    '--primary': '#60A5FA',
    '--secondary': '#FBBF24',
    '--secondary-light': '#78350F',
    '--accent': '#F87171',
    '--border': '#334155',
    '--bg-muted': '#334155',
    '--font-sans': '"Inter", sans-serif',
    '--font-serif': '"Inter", sans-serif',
    '--bg-image': 'url("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop")',
    '--overlay-color': 'rgba(15, 23, 42, 0.90)'
  } as React.CSSProperties,
  Luminoso: {
    '--bg-main': '#F0F9FF',
    '--bg-card': '#FFFFFF',
    '--text-main': '#0C4A6E',
    '--text-muted': '#0369A1',
    '--primary': '#0284C7',
    '--secondary': '#FCD34D',
    '--secondary-light': '#FEF3C7',
    '--accent': '#0EA5E9',
    '--border': '#BAE6FD',
    '--bg-muted': '#E0F2FE',
    '--font-sans': '"Inter", sans-serif',
    '--font-serif': '"Merriweather", serif',
    '--bg-image': 'url("https://images.unsplash.com/photo-1527489377706-5bf97e608852?q=80&w=2759&auto=format&fit=crop")',
    '--overlay-color': 'rgba(240, 249, 255, 0.80)'
  } as React.CSSProperties,
};

export default function App() {
  const [currentTheme, setCurrentTheme] = useState<Theme>(() => {
     const saved = localStorage.getItem(THEME_KEY) as Theme;
     return (saved && themes[saved]) ? saved : 'Antico';
  });

  const [currentLanguage, setCurrentLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY) as Language;
    return (saved && ['it', 'en', 'es', 'fr', 'pt'].includes(saved)) ? saved : 'it';
  });

  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem(SOUND_KEY);
    return saved !== null ? JSON.parse(saved) : true;
  });
  
  const [gameState, setGameState] = useState<GameState>({
    status: 'setup',
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: []
  });

  useEffect(() => {
    setMuted(!isSoundEnabled);
    localStorage.setItem(SOUND_KEY, JSON.stringify(isSoundEnabled));
  }, [isSoundEnabled]);

  useEffect(() => {
    const root = document.documentElement;
    const themeVars = themes[currentTheme];
    Object.entries(themeVars).forEach(([key, value]) => {
      root.style.setProperty(key, value as string);
    });
    localStorage.setItem(THEME_KEY, currentTheme);
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem(LANG_KEY, currentLanguage);
  }, [currentLanguage]);

  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEY);
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        if (parsedState.status === 'playing') {
          setGameState(parsedState);
        }
      } catch (error) {
        console.error("Errore nel ripristino dello stato:", error);
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    if (gameState.status === 'playing') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    } else if (gameState.status === 'setup' || gameState.status === 'finished') {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [gameState]);

  const handleStartQuiz = async (config: QuizConfig) => {
    playClick();
    setGameState(prev => ({ ...prev, status: 'loading', error: undefined }));
    
    try {
      const questions = await generateQuiz(config);
      setGameState({
        status: 'playing',
        questions,
        currentIndex: 0,
        score: 0,
        answers: []
      });
    } catch (err) {
      setGameState(prev => ({ 
        ...prev, 
        status: 'error', 
        error: translations[currentLanguage].errorGen 
      }));
    }
  };

  const handleGameProgress = (currentIndex: number, score: number, answers: number[]) => {
    setGameState(prev => ({
      ...prev,
      currentIndex,
      score,
      answers
    }));
  };

  const handleFinishQuiz = (score: number, answers: number[]) => {
    setGameState(prev => ({
      ...prev,
      status: 'finished',
      score,
      answers
    }));
    localStorage.removeItem(STORAGE_KEY);

    // Update cumulative stats
    try {
      const storedStats = localStorage.getItem(STATS_KEY);
      const stats: UserStats = storedStats ? JSON.parse(storedStats) : { totalQuizzes: 0, totalQuestions: 0, totalCorrect: 0 };
      
      stats.totalQuizzes += 1;
      stats.totalQuestions += gameState.questions.length;
      stats.totalCorrect += score;

      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      console.error("Failed to update user stats", e);
    }
  };

  const resetGame = () => {
    playClick();
    setGameState({
      status: 'setup',
      questions: [],
      currentIndex: 0,
      score: 0,
      answers: []
    });
    localStorage.removeItem(STORAGE_KEY);
  };

  const goToStats = () => {
    playClick();
    setGameState(prev => ({ ...prev, status: 'stats' }));
  }

  const replayGame = () => {
    playClick();
    setGameState(prev => ({
      ...prev,
      status: 'playing',
      currentIndex: 0,
      score: 0,
      answers: []
    }));
  };

  const toggleTheme = () => {
    playClick();
    const themeOrder: Theme[] = ['Antico', 'Moderno', 'Luminoso'];
    const nextIndex = (themeOrder.indexOf(currentTheme) + 1) % themeOrder.length;
    setCurrentTheme(themeOrder[nextIndex]);
  };

  const toggleLanguage = () => {
    playClick();
    const langOrder: Language[] = ['it', 'en', 'es', 'fr', 'pt'];
    const nextIndex = (langOrder.indexOf(currentLanguage) + 1) % langOrder.length;
    setCurrentLanguage(langOrder[nextIndex]);
  };

  const toggleSound = () => {
    setIsSoundEnabled(!isSoundEnabled);
    if (!isSoundEnabled) {
      setTimeout(() => playClick(), 50);
    }
  };

  const t = translations[currentLanguage];

  // We group 'setup' and 'loading' to prevent a full page transition animation
  // when simply switching to the loading spinner state.
  const animationKey = gameState.status === 'loading' ? 'setup' : gameState.status;

  return (
    <div 
      className="min-h-screen bg-theme-bg flex flex-col font-sans text-theme-text selection:bg-biblical-gold/30 transition-colors duration-500 bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{
        backgroundImage: 'var(--bg-image)'
      }}
    >
      <div 
        className="absolute inset-0 z-0 transition-colors duration-500 pointer-events-none"
        style={{
          backgroundColor: 'var(--overlay-color)'
        }}
      ></div>
      
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="h-2 bg-gradient-to-r from-biblical-deepblue via-biblical-gold to-biblical-deepblue w-full"></div>

        <header className="absolute top-4 right-4 z-20 flex flex-col sm:flex-row items-end sm:items-center gap-3 pl-4">
          
          {/* Utilities Group (Circular Buttons) */}
          <div className="flex items-center gap-2 bg-theme-card/80 backdrop-blur-md p-1.5 rounded-full border border-theme-border shadow-sm">
            <button
              onClick={resetGame}
              className="cursor-pointer flex items-center justify-center w-9 h-9 rounded-full text-theme-muted hover:bg-theme-bg-muted hover:text-biblical-deepblue transition-all"
              title={t.menu}
              aria-label={t.menu}
            >
              <HomeIcon className="w-4 h-4" />
            </button>

            <button
              onClick={toggleSound}
              className="cursor-pointer flex items-center justify-center w-9 h-9 rounded-full text-theme-muted hover:bg-theme-bg-muted hover:text-biblical-deepblue transition-all"
              title={isSoundEnabled ? "Mute" : "Unmute"}
              aria-label={isSoundEnabled ? "Mute audio" : "Unmute audio"}
            >
              {isSoundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>

          {/* Preferences Group (Pill Buttons) */}
          <div className="flex items-center gap-2">
            <button 
              onClick={toggleLanguage}
              className="group cursor-pointer flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-theme-card/90 backdrop-blur-md border border-theme-border shadow-sm text-theme-text hover:border-blue-400 hover:shadow-md transition-all duration-300"
              title="Cambia Lingua / Change Language"
              aria-label={`Change language, current is ${currentLanguage}`}
            >
              <div className="bg-blue-100 dark:bg-blue-900/40 p-1 rounded-full group-hover:rotate-12 transition-transform">
                 <Globe className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wide">{currentLanguage}</span>
            </button>

            <button 
              onClick={toggleTheme}
              className="group cursor-pointer flex items-center gap-2 pl-3 pr-4 py-2 rounded-full bg-theme-card/90 backdrop-blur-md border border-theme-border shadow-sm text-theme-text hover:border-purple-400 hover:shadow-md transition-all duration-300"
              title={`Tema: ${currentTheme}`}
              aria-label={`Change theme, current is ${currentTheme}`}
            >
              <div className="bg-purple-100 dark:bg-purple-900/40 p-1 rounded-full group-hover:scale-110 transition-transform">
                {currentTheme === 'Luminoso' ? (
                   <Sparkles className="w-4 h-4 text-yellow-600" />
                ) : (
                   <Palette className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                )}
              </div>
              <span className="text-sm font-semibold hidden sm:inline">{currentTheme}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 flex flex-col items-center justify-center p-4 pt-24 sm:pt-4">
          
          {gameState.status === 'error' && (
            <div role="alert" className="max-w-md w-full bg-red-50 border border-red-200 text-red-800 rounded-lg p-4 mb-6 flex items-start gap-3 animate-page-enter">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold">{t.errorTitle}</h3>
                <p className="text-sm mt-1">{gameState.error}</p>
                <button 
                  onClick={resetGame}
                  className="text-sm font-semibold underline mt-2 hover:text-red-900 cursor-pointer"
                >
                  {t.errorBack}
                </button>
              </div>
            </div>
          )}

          <div key={animationKey} className="w-full flex justify-center animate-page-enter">
            {gameState.status === 'setup' || gameState.status === 'loading' ? (
              <SetupScreen 
                onStart={handleStartQuiz} 
                onStats={goToStats}
                isLoading={gameState.status === 'loading'} 
                language={currentLanguage}
              />
            ) : gameState.status === 'playing' ? (
              <QuizGame 
                questions={gameState.questions}
                onFinish={handleFinishQuiz}
                onProgress={handleGameProgress}
                initialState={{
                  currentIndex: gameState.currentIndex,
                  score: gameState.score,
                  answers: gameState.answers
                }}
                language={currentLanguage}
              />
            ) : gameState.status === 'finished' ? (
              <ResultsScreen 
                score={gameState.score}
                total={gameState.questions.length}
                onRestart={replayGame}
                onHome={resetGame}
                language={currentLanguage}
              />
            ) : gameState.status === 'stats' ? (
               <UserStatsScreen 
                  onBack={resetGame}
                  language={currentLanguage}
               />
            ) : null}
          </div>

        </main>

        <footer className="py-6 text-center text-theme-muted text-sm relative z-10">
          <p>&copy; {new Date().getFullYear()} BiblioQuiz AI • Powered by Gemini</p>
        </footer>
      </div>
    </div>
  );
}