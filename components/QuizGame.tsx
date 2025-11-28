import React, { useState, useEffect } from 'react';
import { QuizQuestion, Language } from '../types';
import { Button } from './Button';
import { ArrowRight, ArrowLeft, CheckCircle2, XCircle, Info, Book, ChevronDown, ChevronUp, LifeBuoy, Sparkles, Heart, Share2, Star } from 'lucide-react';
import { generateHint } from '../services/geminiService';
import { translations } from '../translations';
import { playClick, playSuccess, playError } from '../services/soundService';

interface QuizGameProps {
  questions: QuizQuestion[];
  onFinish: (score: number, answers: number[]) => void;
  onProgress?: (currentIndex: number, score: number, answers: number[]) => void;
  initialState?: {
    currentIndex: number;
    score: number;
    answers: number[];
  };
  language: Language;
}

const FAV_STORAGE_KEY = 'biblioQuizFavorites';

export const QuizGame: React.FC<QuizGameProps> = ({ questions, onFinish, onProgress, initialState, language }) => {
  const [currentIndex, setCurrentIndex] = useState(initialState?.currentIndex || 0);
  const [score, setScore] = useState(initialState?.score || 0);
  const [answers, setAnswers] = useState<number[]>(initialState?.answers || []);
  
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerRevealed, setIsAnswerRevealed] = useState(false);
  const [isExplanationVisible, setIsExplanationVisible] = useState(false);
  const [encouragement, setEncouragement] = useState<string>("");
  
  // Hint state
  const [hint, setHint] = useState<string | null>(null);
  const [isLoadingHint, setIsLoadingHint] = useState(false);

  // Favorites state
  const [isFavorite, setIsFavorite] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = translations[language];
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (onProgress) {
      onProgress(currentIndex, score, answers);
    }
  }, [currentIndex, score, answers, onProgress]);

  // Check favorite status on question change
  useEffect(() => {
    try {
      const stored = localStorage.getItem(FAV_STORAGE_KEY);
      const favorites: QuizQuestion[] = stored ? JSON.parse(stored) : [];
      // We identify questions by their text
      const found = favorites.some(q => q.question === currentQuestion.question);
      setIsFavorite(found);
    } catch (e) {
      console.error("Error reading favorites", e);
    }
  }, [currentIndex, currentQuestion]);

  useEffect(() => {
    // Check if we have an answer for the current index
    if (answers[currentIndex] !== undefined) {
      setSelectedOption(answers[currentIndex]);
      setIsAnswerRevealed(true);
      // Don't auto-show explanation when navigating back, keep it hidden by default
      setIsExplanationVisible(false);
    } else {
      setSelectedOption(null);
      setIsAnswerRevealed(false);
      setIsExplanationVisible(false);
      setEncouragement("");
    }
    // Reset hint for new question view
    setHint(null);
    setIsLoadingHint(false);
    setCopied(false);
  }, [currentIndex, answers]);

  const handleOptionClick = (index: number) => {
    if (isAnswerRevealed) return;
    
    setSelectedOption(index);
    setIsAnswerRevealed(true);
    
    const isCorrect = index === currentQuestion.correctAnswerIndex;
    
    if (isCorrect) {
      playSuccess();
      const phrases = t.encouragements.correct;
      setEncouragement(phrases[Math.floor(Math.random() * phrases.length)]);
      setScore(s => s + 1);
    } else {
      playError();
      const phrases = t.encouragements.wrong;
      setEncouragement(phrases[Math.floor(Math.random() * phrases.length)]);
    }
    
    const newAnswers = [...answers];
    newAnswers[currentIndex] = index;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    playClick();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
    } else {
      onFinish(score, answers);
    }
  };

  const handlePrevious = () => {
    playClick();
    if (currentIndex > 0) {
      setCurrentIndex(c => c - 1);
    }
  };

  const requestHint = async () => {
    if (hint || isAnswerRevealed || isLoadingHint) return;
    playClick();
    setIsLoadingHint(true);
    try {
      const hintText = await generateHint(currentQuestion.question, currentQuestion.options, language);
      setHint(hintText);
    } catch (e) {
      setHint(t.hintFallback);
    } finally {
      setIsLoadingHint(false);
    }
  };

  const toggleFavorite = () => {
    playClick();
    try {
      const stored = localStorage.getItem(FAV_STORAGE_KEY);
      let favorites: QuizQuestion[] = stored ? JSON.parse(stored) : [];
      
      if (isFavorite) {
        // Remove
        favorites = favorites.filter(q => q.question !== currentQuestion.question);
        setIsFavorite(false);
      } else {
        // Add
        favorites.push(currentQuestion);
        setIsFavorite(true);
      }
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error("Error updating favorites", e);
    }
  };

  const handleShare = async () => {
    playClick();
    const shareText = `${t.shareQuestion}\n\n"${currentQuestion.question}"\n\n${t.shareTitle}`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: t.shareTitle,
          text: shareText,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Share canceled');
      }
    } else {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${window.location.href}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy', err);
      }
    }
  };

  const progressPercentage = ((currentIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentIndex === questions.length - 1;

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6 w-full">
      {/* Header / Progress */}
      <div className="mb-8" role="region" aria-label={t.progressBarLabel}>
        <div className="flex justify-between items-end mb-2">
          <span className="text-sm font-semibold text-biblical-deepblue uppercase tracking-wider">
            {t.question} {currentIndex + 1} {t.of} {questions.length}
          </span>
          <div className="flex items-center gap-4">
             {/* Hint Button */}
            {!isAnswerRevealed && !hint && (
              <button 
                onClick={requestHint}
                disabled={isLoadingHint}
                className="text-xs flex items-center gap-1 text-biblical-clay hover:text-orange-600 transition-colors cursor-pointer bg-orange-50 px-2 py-1 rounded-full border border-orange-200"
                title={t.askHelp}
                aria-label={t.askHelp}
              >
                <LifeBuoy className={`w-4 h-4 ${isLoadingHint ? 'animate-spin' : ''}`} aria-hidden="true" />
                {isLoadingHint ? t.seeking : t.askHelp}
              </button>
            )}
            <span className="text-sm font-bold text-biblical-gold" aria-live="polite">{t.score}: {score}</span>
          </div>
        </div>
        <div 
          className="w-full bg-theme-border rounded-full h-2.5 overflow-hidden"
          role="progressbar"
          aria-valuenow={Math.round(progressPercentage)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={t.progressBarLabel}
        >
          <div 
            className="bg-biblical-deepblue h-2.5 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Hint Bubble */}
      {hint && !isAnswerRevealed && (
        <div 
          className="mb-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 p-4 rounded-xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2"
          role="status"
          aria-live="polite"
        >
          <Sparkles className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h4 className="text-xs font-bold text-blue-600 uppercase mb-1">{t.hintTitle}</h4>
            <p className="text-sm text-theme-text italic">"{hint}"</p>
          </div>
        </div>
      )}

      {/* Question Card */}
      <div className="bg-theme-card rounded-2xl shadow-xl border border-theme-border overflow-hidden relative transition-colors duration-300">
        <div className="p-6 md:p-10">
          <div className="flex justify-between items-start gap-4 mb-6">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-theme-text leading-snug flex-1">
              {currentQuestion.question}
            </h2>
            <div className="flex items-center gap-2 shrink-0">
               <button
                onClick={handleShare}
                className="p-2 rounded-full hover:bg-theme-bg-muted transition-colors text-theme-muted hover:text-blue-500 relative"
                title={t.share}
                aria-label={t.share}
              >
                <Share2 className="w-6 h-6" aria-hidden="true" />
                {copied && (
                  <span className="absolute -top-8 right-0 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap animate-in fade-in zoom-in">
                    {t.copied}
                  </span>
                )}
              </button>

              <button
                onClick={toggleFavorite}
                className="p-2 rounded-full hover:bg-theme-bg-muted transition-colors text-theme-muted hover:text-red-500"
                title={isFavorite ? t.removeFromFavorites : t.addToFavorites}
                aria-label={isFavorite ? t.removeFromFavorites : t.addToFavorites}
              >
                <Heart 
                  className={`w-6 h-6 transition-all duration-300 ${isFavorite ? 'fill-red-500 text-red-500 scale-110' : ''}`} 
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>

          <div className="grid gap-3" role="group" aria-label={t.question}>
            {currentQuestion.options.map((option, idx) => {
              let buttonStyle = "border-theme-border hover:bg-theme-bg-muted hover:border-theme-muted text-theme-muted cursor-pointer";
              let icon = null;
              let hoverEffect = "";
              let animationClass = "";
              let transformClass = "";
              let ariaPressed = false;

              // Hover effect only when interactive
              if (!isAnswerRevealed) {
                 hoverEffect = "hover:scale-[1.01] hover:shadow-md hover:border-biblical-deepblue/30";
              }

              // Persistent emphasis for selected option
              if (idx === selectedOption) {
                 transformClass = "scale-[1.02] shadow-lg z-10 ring-offset-1";
                 ariaPressed = true;
              }

              if (isAnswerRevealed) {
                if (idx === currentQuestion.correctAnswerIndex) {
                  buttonStyle = "bg-green-50 dark:bg-green-900/30 border-green-500 text-green-700 dark:text-green-300 ring-1 ring-green-500";
                  icon = <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" aria-hidden="true" />;
                  if (selectedOption === idx) {
                      animationClass = "animate-success-pop";
                  }
                } else if (idx === selectedOption) {
                  buttonStyle = "bg-red-50 dark:bg-red-900/30 border-red-300 text-red-800 dark:text-red-300";
                  icon = <XCircle className="w-5 h-5 text-red-500" aria-hidden="true" />;
                  animationClass = "animate-shake";
                } else {
                  buttonStyle = "opacity-50 border-theme-border bg-theme-bg-muted cursor-default";
                  transformClass = ""; // Remove emphasis from non-selected items
                }
              } else if (selectedOption === idx) {
                // Before reveal animation triggers
                buttonStyle = "border-biblical-deepblue bg-theme-bg-muted text-biblical-deepblue ring-1 ring-biblical-deepblue";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswerRevealed}
                  aria-pressed={ariaPressed}
                  aria-label={`${t.optionLabel} ${idx + 1}: ${option}`}
                  className={`w-full p-4 md:p-5 rounded-xl border-2 text-left transition-all duration-300 flex items-center justify-between group relative overflow-hidden ${buttonStyle} ${hoverEffect} ${animationClass} ${transformClass}`}
                >
                  <span className="text-lg font-medium relative z-10">{option}</span>
                  <div className="relative z-10">{icon}</div>

                  {/* Special Visuals for Correct Answer */}
                  {isAnswerRevealed && idx === currentQuestion.correctAnswerIndex && selectedOption === idx && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                      <Star className="w-32 h-32 text-yellow-400 fill-yellow-400 animate-star-burst drop-shadow-xl" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
        
        {isAnswerRevealed && (
          <div className="px-6 md:px-10 pb-6 flex flex-col gap-6 border-t border-theme-border pt-6 animate-in slide-in-from-bottom-2 fade-in duration-300">
              
              {/* Encouragement Badge */}
              <div className="flex justify-center" aria-live="polite">
                 <span 
                    key={encouragement}
                    className={`px-4 py-1.5 rounded-full text-sm font-bold font-serif shadow-sm border animate-in zoom-in fade-in slide-in-from-bottom-3 duration-300 ${
                    selectedOption === currentQuestion.correctAnswerIndex 
                    ? 'bg-green-100 text-green-800 border-green-200 dark:bg-green-900/50 dark:text-green-200 dark:border-green-800' 
                    : 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/50 dark:text-orange-200 dark:border-orange-800'
                 }`}>
                    {encouragement}
                 </span>
              </div>

             <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
                {/* Toggle Explanation Button */}
                <Button 
                  onClick={() => {
                    playClick();
                    setIsExplanationVisible(!isExplanationVisible);
                  }} 
                  variant="ghost" 
                  className="text-biblical-clay hover:bg-orange-50 dark:hover:bg-orange-900/20 gap-2 w-full md:w-auto order-3 md:order-1"
                  aria-expanded={isExplanationVisible}
                  aria-controls="explanation-section"
                >
                  {isExplanationVisible ? (
                    <> {t.hideExplanation} <ChevronUp className="w-4 h-4" aria-hidden="true" /></>
                  ) : (
                    <> {t.showExplanation} <ChevronDown className="w-4 h-4" aria-hidden="true" /></>
                  )}
                </Button>

                <div className="flex gap-3 w-full md:w-auto justify-end order-1 md:order-2">
                  {/* Previous Button */}
                  {currentIndex > 0 && (
                    <Button 
                      onClick={handlePrevious} 
                      variant="outline" 
                      className="gap-2 w-1/2 md:w-auto"
                      aria-label={t.prev}
                    >
                      <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                      {t.prev}
                    </Button>
                  )}
                  
                  {/* Next/Finish Button */}
                  <Button 
                    onClick={handleNext} 
                    variant="primary" 
                    className="pl-8 pr-6 gap-2 w-1/2 md:w-auto"
                    aria-label={isLastQuestion ? t.finish : t.next}
                  >
                    {isLastQuestion ? t.finish : t.next}
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </Button>
                </div>
            </div>
          </div>
        )}

        {/* Conditional Explanation Section */}
        {isAnswerRevealed && isExplanationVisible && (
          <div id="explanation-section" className="bg-theme-bg-muted border-t border-theme-border p-6 md:p-8 animate-in slide-in-from-top-2 fade-in duration-300">
            <div className="flex items-start gap-4">
              <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full shrink-0">
                <Info className="w-6 h-6 text-biblical-clay" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-bold text-biblical-clay mb-1 flex items-center gap-2">
                  {t.explanation}
                </h3>
                <p className="text-theme-text leading-relaxed">
                  {currentQuestion.explanation}
                </p>
                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-theme-muted bg-theme-card inline-flex px-3 py-1 rounded-full border border-theme-border">
                  <Book className="w-4 h-4" aria-hidden="true" />
                  {currentQuestion.reference}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};