import { useState, useEffect, useCallback, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Flashcard } from '@/components/Flashcard';
import { StudyControls } from '@/components/StudyControls';
import { useProgress } from '@/contexts/ProgressContext';
import { Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { FlashcardItem } from '@shared/schema';

type StudyMode = 'browse' | 'quiz' | 'practice';

export default function StudyPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [mode, setMode] = useState<StudyMode>('browse');
  const { addStudiedCard, progress } = useProgress();

  const { data: cards, isLoading, error, refetch } = useQuery<FlashcardItem[]>({
    queryKey: ['/api/collection/items'],
  });

  const studyCards = useMemo(() => {
    if (!cards) return [];
    
    switch (mode) {
      case 'browse':
        return cards;
      case 'quiz':
        return [...cards].sort(() => Math.random() - 0.5);
      case 'practice':
        return cards.filter(card => progress.starredCards.includes(card.id));
      default:
        return cards;
    }
  }, [cards, mode, progress.starredCards]);

  const currentCard = studyCards[currentIndex];

  const handleNext = useCallback(() => {
    if (currentCard) {
      addStudiedCard(currentCard.id);
    }
    if (currentIndex < studyCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  }, [currentIndex, studyCards.length, currentCard, addStudiedCard]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  }, [currentIndex]);

  const handleFlip = useCallback(() => {
    setIsFlipped(!isFlipped);
  }, [isFlipped]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key) {
        case ' ':
          e.preventDefault();
          handleFlip();
          break;
        case 'ArrowLeft':
          e.preventDefault();
          handlePrevious();
          break;
        case 'ArrowRight':
          e.preventDefault();
          handleNext();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleFlip, handleNext, handlePrevious]);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [mode]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground" data-testid="text-loading">
            Loading flashcards from PARADISEC GA3 collection...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4 max-w-md">
          <p className="text-lg font-medium text-destructive" data-testid="text-error">
            Failed to load flashcards
          </p>
          <p className="text-sm text-muted-foreground">
            There was an error connecting to the PARADISEC API. Please try again.
          </p>
          <Button onClick={() => refetch()} data-testid="button-retry">
            Retry
          </Button>
        </div>
      </div>
    );
  }

  if (!studyCards || studyCards.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <p className="text-lg font-medium" data-testid="text-no-cards">
            {mode === 'practice' ? 'No starred cards' : 'No flashcards available'}
          </p>
          <p className="text-sm text-muted-foreground">
            {mode === 'practice' 
              ? 'Star some cards to add them to your practice deck'
              : 'No cards found in the GA3 collection'
            }
          </p>
          {mode === 'practice' && (
            <Button onClick={() => setMode('browse')} data-testid="button-browse-mode">
              Switch to Browse Mode
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pb-32">
      <div className="container px-4 md:px-6 lg:px-8 py-8">
        <div className="mb-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2">Study Flashcards</h1>
            <p className="text-muted-foreground">
              Learn language materials from the PARADISEC GA3 collection
            </p>
          </div>
          
          <Select value={mode} onValueChange={(value) => setMode(value as StudyMode)}>
            <SelectTrigger className="w-48" data-testid="select-study-mode">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="browse">Browse Mode</SelectItem>
              <SelectItem value="quiz">Quiz Mode</SelectItem>
              <SelectItem value="practice">Practice Mode</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center justify-center min-h-[500px]">
          {currentCard && (
            <Flashcard
              key={currentCard.id}
              card={currentCard}
              onFlip={setIsFlipped}
              autoFlip={isFlipped}
            />
          )}
        </div>
      </div>

      <StudyControls
        currentIndex={currentIndex}
        total={studyCards.length}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onFlip={handleFlip}
        isFlipped={isFlipped}
        canGoPrevious={currentIndex > 0}
        canGoNext={currentIndex < studyCards.length - 1}
        mode={mode}
      />
    </div>
  );
}
