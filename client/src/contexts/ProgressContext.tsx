import { createContext, useContext, useState, useEffect } from 'react';
import type { UserProgress } from '@shared/schema';

interface ProgressContextType {
  progress: UserProgress;
  updateProgress: (updates: Partial<UserProgress>) => void;
  addStudiedCard: (cardId: string) => void;
  toggleStarredCard: (cardId: string) => void;
  updateCardStats: (cardId: string, confidence: number) => void;
  isCardStarred: (cardId: string) => boolean;
}

const defaultProgress: UserProgress = {
  studiedCards: [],
  starredCards: [],
  cardStats: {},
  totalCardsStudied: 0,
  studyStreak: 0,
};

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const stored = localStorage.getItem('user-progress');
    return stored ? JSON.parse(stored) : defaultProgress;
  });

  useEffect(() => {
    localStorage.setItem('user-progress', JSON.stringify(progress));
  }, [progress]);

  const updateProgress = (updates: Partial<UserProgress>) => {
    setProgress(prev => ({ ...prev, ...updates }));
  };

  const addStudiedCard = (cardId: string) => {
    setProgress(prev => {
      const isNew = !prev.studiedCards.includes(cardId);
      const now = new Date().toISOString();
      
      return {
        ...prev,
        studiedCards: isNew ? [...prev.studiedCards, cardId] : prev.studiedCards,
        totalCardsStudied: isNew ? prev.totalCardsStudied + 1 : prev.totalCardsStudied,
        lastStudyDate: now,
        cardStats: {
          ...prev.cardStats,
          [cardId]: {
            timesStudied: (prev.cardStats[cardId]?.timesStudied || 0) + 1,
            lastStudied: now,
            confidence: prev.cardStats[cardId]?.confidence || 3,
          },
        },
      };
    });
  };

  const toggleStarredCard = (cardId: string) => {
    setProgress(prev => ({
      ...prev,
      starredCards: prev.starredCards.includes(cardId)
        ? prev.starredCards.filter(id => id !== cardId)
        : [...prev.starredCards, cardId],
    }));
  };

  const updateCardStats = (cardId: string, confidence: number) => {
    setProgress(prev => ({
      ...prev,
      cardStats: {
        ...prev.cardStats,
        [cardId]: {
          ...prev.cardStats[cardId],
          confidence,
          timesStudied: prev.cardStats[cardId]?.timesStudied || 0,
          lastStudied: prev.cardStats[cardId]?.lastStudied || new Date().toISOString(),
        },
      },
    }));
  };

  const isCardStarred = (cardId: string) => {
    return progress.starredCards.includes(cardId);
  };

  return (
    <ProgressContext.Provider value={{
      progress,
      updateProgress,
      addStudiedCard,
      toggleStarredCard,
      updateCardStats,
      isCardStarred,
    }}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within ProgressProvider');
  }
  return context;
}
