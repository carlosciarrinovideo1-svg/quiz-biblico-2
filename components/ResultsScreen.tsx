import React, { useState } from 'react';
import { Button } from './Button';
import { Trophy, RotateCcw, Home, BookOpen, Share2 } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { playFanfare, playClick } from '../services/soundService';

interface ResultsScreenProps {
  score: number;
  total: number;
  onRestart: () => void;
  onHome: () => void;
  language: Language;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, total, onRestart, onHome, language }) => {
  const t = translations[language];
  const percentage = Math.round((score / total) * 100);
  const [copied, setCopied] = useState(false);

  React.useEffect(() => {
    // Delay slightly for smooth transition
    const timer = setTimeout(() => {
        playFanfare();
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  let message = "";
  let subMessage = "";
  let colorClass = "";

  if (percentage === 100) {
    message = t.perfectTitle;
    subMessage = t.perfectSub;
    colorClass = "text-biblical-gold";
  } else if (percentage >= 80) {
    message = t.excellentTitle;
    subMessage = t.excellentSub;
    colorClass = "text-biblical-deepblue";
  } else if (percentage >= 50) {
    message = t.goodTitle;
    subMessage = t.goodSub;
    colorClass = "text-biblical-clay";
  } else {
    message = t.studyTitle;
    subMessage = t.studySub;
    colorClass = "text-theme-muted";
  }

  const handleRestart = () => {
    playClick();
    onRestart();
  };

  const handleHome = () => {
    playClick();
    onHome();
  };

  const handleReadBible = () => {
    playClick();
    window.open('https://www.bible.com', '_blank', 'noopener,noreferrer');
  };

  const handleShare = async () => {
    playClick();
    const shareText = `${t.shareResult} ${score}/${total} (${percentage}%) ${t.shareTitle}`;
    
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

  return (
    <div className="max-w-xl mx-auto p-8 text-center animate-in zoom-in-95 duration-500 w-full">
      <div className="bg-theme-card rounded-3xl shadow-2xl p-10 border-4 border-double border-theme-border transition-colors duration-300">
        <div className="inline-flex items-center justify-center p-6 rounded-full bg-theme-bg-muted mb-8 ring-8 ring-theme-bg-muted/50">
          <Trophy className={`w-16 h-16 ${colorClass}`} />
        </div>
        
        <h2 className={`text-4xl font-serif font-bold mb-2 ${colorClass}`}>
          {score} / {total}
        </h2>
        
        <div className="text-sm font-semibold text-theme-muted uppercase tracking-widest mb-8">
          {t.finalScore}
        </div>

        <h3 className="text-2xl font-bold text-theme-text mb-3">{message}</h3>
        <p className="text-theme-muted mb-10 leading-relaxed">{subMessage}</p>

        <div className="grid gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Button onClick={handleRestart} variant="primary" fullWidth className="gap-2">
              <RotateCcw className="w-4 h-4" />
              {t.playAgain}
            </Button>
            
            <Button onClick={handleShare} variant="secondary" fullWidth className="gap-2 relative">
              <Share2 className="w-4 h-4" />
              {copied ? t.copied : t.share}
            </Button>
          </div>
          
          <Button onClick={handleReadBible} variant="outline" fullWidth className="gap-2">
            <BookOpen className="w-4 h-4" />
            {t.readBible}
          </Button>

          <Button onClick={handleHome} variant="ghost" fullWidth className="gap-2">
            <Home className="w-4 h-4" />
            {t.menu}
          </Button>
        </div>
      </div>
    </div>
  );
};