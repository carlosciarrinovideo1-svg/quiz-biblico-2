import React, { useState, useEffect } from 'react';
import { Language, UserStats, QuizQuestion } from '../types';
import { translations } from '../translations';
import { Button } from './Button';
import { ArrowLeft, BarChart3, CheckCircle, HelpCircle, Heart, Trash2, Book } from 'lucide-react';
import { playClick } from '../services/soundService';

const STATS_KEY = 'biblioQuizStats';
const FAV_STORAGE_KEY = 'biblioQuizFavorites';

interface UserStatsScreenProps {
  onBack: () => void;
  language: Language;
}

export const UserStatsScreen: React.FC<UserStatsScreenProps> = ({ onBack, language }) => {
  const [stats, setStats] = useState<UserStats | null>(null);
  const [favorites, setFavorites] = useState<QuizQuestion[]>([]);
  const t = translations[language];

  useEffect(() => {
    // Load Stats
    const savedStats = localStorage.getItem(STATS_KEY);
    if (savedStats) {
      setStats(JSON.parse(savedStats));
    } else {
      setStats({ totalQuizzes: 0, totalQuestions: 0, totalCorrect: 0 });
    }

    // Load Favorites
    const savedFavs = localStorage.getItem(FAV_STORAGE_KEY);
    if (savedFavs) {
      setFavorites(JSON.parse(savedFavs));
    }
  }, []);

  const handleBack = () => {
    playClick();
    onBack();
  };

  const removeFavorite = (questionText: string) => {
    playClick();
    const updated = favorites.filter(q => q.question !== questionText);
    setFavorites(updated);
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(updated));
  };

  const averageScore = stats && stats.totalQuestions > 0 
    ? Math.round((stats.totalCorrect / stats.totalQuestions) * 100) 
    : 0;

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-3 mb-8">
        <Button onClick={handleBack} variant="ghost" className="p-2">
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="text-3xl font-serif font-bold text-biblical-deepblue">{t.userStats}</h2>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="bg-theme-card p-6 rounded-2xl shadow border border-theme-border flex flex-col items-center justify-center text-center">
          <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-full mb-3 text-biblical-deepblue">
            <HelpCircle className="w-8 h-8" />
          </div>
          <span className="text-4xl font-bold text-theme-text mb-1">{stats?.totalQuizzes || 0}</span>
          <span className="text-sm font-semibold uppercase text-theme-muted tracking-wide">{t.totalQuizzes}</span>
        </div>

        <div className="bg-theme-card p-6 rounded-2xl shadow border border-theme-border flex flex-col items-center justify-center text-center">
          <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-full mb-3 text-yellow-600">
            <CheckCircle className="w-8 h-8" />
          </div>
          <span className="text-4xl font-bold text-theme-text mb-1">{averageScore}%</span>
          <span className="text-sm font-semibold uppercase text-theme-muted tracking-wide">{t.averageScore}</span>
        </div>

        <div className="bg-theme-card p-6 rounded-2xl shadow border border-theme-border flex flex-col items-center justify-center text-center">
          <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full mb-3 text-purple-600">
            <BarChart3 className="w-8 h-8" />
          </div>
          <span className="text-4xl font-bold text-theme-text mb-1">{stats?.totalQuestions || 0}</span>
          <span className="text-sm font-semibold uppercase text-theme-muted tracking-wide">{t.totalQuestions}</span>
        </div>
      </div>

      {/* Favorites Section */}
      <div className="bg-theme-card rounded-2xl shadow border border-theme-border p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6 border-b border-theme-border pb-4">
          <Heart className="w-6 h-6 text-red-500 fill-red-500" />
          <h3 className="text-xl font-bold text-theme-text">{t.yourFavorites}</h3>
          <span className="ml-auto bg-theme-bg-muted px-3 py-1 rounded-full text-xs font-bold text-theme-muted">
            {favorites.length}
          </span>
        </div>

        {favorites.length === 0 ? (
          <div className="text-center py-10 text-theme-muted">
            <Heart className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>{t.noFavorites}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {favorites.map((q, idx) => (
              <div key={idx} className="bg-theme-bg p-4 rounded-xl border border-theme-border transition-colors hover:border-theme-muted group relative">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h4 className="font-serif font-bold text-theme-text mb-2 pr-8">{q.question}</h4>
                    <p className="text-sm text-theme-muted mb-2">{t.explanation}: {q.explanation}</p>
                    <div className="flex items-center gap-2 text-xs font-semibold text-biblical-clay">
                      <Book className="w-3 h-3" />
                      {q.reference}
                    </div>
                  </div>
                  <button 
                    onClick={() => removeFavorite(q.question)}
                    className="text-theme-muted hover:text-red-500 p-2 hover:bg-theme-card rounded-full transition-colors absolute top-2 right-2 opacity-100 md:opacity-0 group-hover:opacity-100"
                    title={t.delete}
                    aria-label={t.delete}
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};