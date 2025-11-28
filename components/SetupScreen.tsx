import React, { useState } from 'react';
import { Difficulty, QuizConfig, Topic, Language } from '../types';
import { Button } from './Button';
import { BookOpen, Zap, ExternalLink, Flame, BarChart3 } from 'lucide-react';
import { translations } from '../translations';
import { playClick } from '../services/soundService';

interface SetupScreenProps {
  onStart: (config: QuizConfig) => void;
  onStats: () => void;
  isLoading: boolean;
  language: Language;
}

export const SetupScreen: React.FC<SetupScreenProps> = ({ onStart, onStats, isLoading, language }) => {
  const [topic, setTopic] = useState<Topic>(Topic.General);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.Medium);
  const [numberOfQuestions, setNumberOfQuestions] = useState<number>(5);

  const t = translations[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart({ topic, difficulty, numberOfQuestions, language });
  };

  const handleMegaQuiz = () => {
    playClick();
    onStart({
      topic: Topic.General,
      difficulty: Difficulty.Medium,
      numberOfQuestions: 100, // Mega Quiz setting
      language
    });
  };

  const handleSetTopic = (t: Topic) => {
    playClick();
    setTopic(t);
  };

  const handleSetDifficulty = (d: Difficulty) => {
    playClick();
    setDifficulty(d);
  };

  const handleReadBible = () => {
    playClick();
    window.open('https://www.bible.com', '_blank', 'noopener,noreferrer');
  };

  const handleStats = () => {
    playClick();
    onStats();
  }

  return (
    <div className="max-w-2xl mx-auto p-6 w-full">
      <div className="text-center mb-10 relative">
        <h1 className="text-4xl font-serif font-bold text-biblical-deepblue mb-4 flex items-center justify-center gap-3">
          <BookOpen className="w-10 h-10 text-biblical-gold" />
          {t.appTitle}
        </h1>
        <p className="text-theme-muted text-lg">{t.appSubtitle}</p>
        
        {/* Stats Button */}
        <button 
          onClick={handleStats}
          className="absolute right-0 top-0 hidden md:flex items-center gap-2 text-theme-muted hover:text-biblical-deepblue transition-colors text-sm font-semibold bg-theme-card px-3 py-1.5 rounded-full border border-theme-border shadow-sm hover:shadow"
        >
          <BarChart3 className="w-4 h-4" />
          {t.userStats}
        </button>
      </div>

      <div className="bg-theme-card rounded-2xl shadow-xl border border-theme-border p-8 transition-colors duration-300">
        <form onSubmit={handleSubmit} className="space-y-8">
          
          {/* Mega Quiz Hero Button */}
          <div className="mb-8 p-1 bg-gradient-to-r from-biblical-deepblue via-purple-600 to-biblical-gold rounded-xl shadow-lg">
             <button
               type="button"
               onClick={handleMegaQuiz}
               disabled={isLoading}
               className="w-full bg-theme-card hover:bg-opacity-95 text-biblical-deepblue p-4 rounded-lg flex items-center justify-between group transition-all duration-200 cursor-pointer"
             >
               <div className="text-left">
                 <h3 className="text-lg font-bold font-serif bg-clip-text text-transparent bg-gradient-to-r from-biblical-deepblue to-purple-700">
                   {t.megaQuizBtn}
                 </h3>
                 <p className="text-sm text-theme-muted">{t.megaQuizSub}</p>
               </div>
               <div className="bg-yellow-100 p-2 rounded-full group-hover:scale-110 transition-transform duration-300">
                 <Flame className="w-6 h-6 text-orange-500" />
               </div>
             </button>
          </div>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-theme-border"></div>
            <span className="flex-shrink-0 mx-4 text-theme-muted text-sm uppercase font-semibold">Custom Quiz</span>
            <div className="flex-grow border-t border-theme-border"></div>
          </div>

          {/* Topic Section */}
          <div>
            <label className="block text-sm font-semibold text-theme-muted mb-3 uppercase tracking-wider">{t.selectTopic}</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.values(Topic).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSetTopic(key)}
                  className={`p-4 rounded-xl text-left transition-all border-2 cursor-pointer relative z-0 hover:z-10 ${
                    topic === key 
                      ? 'border-biblical-deepblue bg-theme-bg-muted text-biblical-deepblue shadow-sm ring-1 ring-biblical-deepblue font-serif' 
                      : 'border-theme-border bg-theme-bg text-theme-muted hover:border-theme-muted hover:shadow-sm font-serif'
                  }`}
                >
                  <span className="font-medium">{t.topics[key]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty & Length Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-semibold text-theme-muted mb-3 uppercase tracking-wider">{t.difficulty}</label>
              <div className="flex gap-2">
                {Object.values(Difficulty).map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleSetDifficulty(d)}
                    className={`flex-1 py-3 px-4 rounded-lg font-medium text-sm border-2 transition-all cursor-pointer font-serif ${
                      difficulty === d
                        ? 'border-biblical-clay bg-theme-bg-muted text-biblical-clay shadow-sm'
                        : 'border-theme-border text-theme-muted hover:border-theme-muted hover:bg-theme-bg-muted/50'
                    }`}
                  >
                    {t.difficulties[d]}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-theme-muted mb-3 uppercase tracking-wider">{t.questions}</label>
              <div className="flex items-center justify-between bg-theme-bg p-3 rounded-lg border border-theme-border">
                <button 
                  type="button"
                  onClick={() => {
                      playClick();
                      setNumberOfQuestions(Math.max(3, numberOfQuestions - 1));
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-theme-card shadow text-theme-muted hover:bg-theme-bg-muted cursor-pointer hover:text-biblical-deepblue transition-colors"
                >
                  -
                </button>
                <span className="text-lg font-bold text-biblical-deepblue w-8 text-center">{numberOfQuestions}</span>
                <button 
                  type="button"
                  onClick={() => {
                      playClick();
                      setNumberOfQuestions(Math.min(20, numberOfQuestions + 1));
                  }}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-theme-card shadow text-theme-muted hover:bg-theme-bg-muted cursor-pointer hover:text-biblical-deepblue transition-colors"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <Button 
              type="submit" 
              fullWidth 
              disabled={isLoading} 
              className="text-lg py-4 font-serif"
              variant="secondary"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-biblical-deepblue"></span>
                  {t.loading}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {t.start} <Zap className="w-5 h-5" />
                </span>
              )}
            </Button>
            
            {/* Mobile Stats Button */}
            <Button
               type="button"
               variant="outline"
               fullWidth
               onClick={handleStats}
               className="md:hidden text-theme-muted"
            >
               <span className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                {t.userStats}
              </span>
            </Button>

            <Button
              type="button"
              variant="ghost"
              fullWidth
              onClick={handleReadBible}
              className="text-theme-muted hover:text-biblical-deepblue font-medium"
            >
              <span className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                {t.readBible}
                <ExternalLink className="w-3 h-3 opacity-60" />
              </span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};