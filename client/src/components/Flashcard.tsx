import { useState, useEffect } from 'react';
import { Volume2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useProgress } from '@/contexts/ProgressContext';
import type { FlashcardItem } from '@shared/schema';

interface FlashcardProps {
  card: FlashcardItem;
  onFlip?: (isFlipped: boolean) => void;
  autoFlip?: boolean;
}

export function Flashcard({ card, onFlip, autoFlip = false }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const { isCardStarred, toggleStarredCard } = useProgress();
  const isStarred = isCardStarred(card.id);

  useEffect(() => {
    if (autoFlip !== undefined) {
      setIsFlipped(autoFlip);
    }
  }, [autoFlip]);

  const handleFlip = () => {
    const newFlipped = !isFlipped;
    setIsFlipped(newFlipped);
    onFlip?.(newFlipped);
  };

  const handleAudioPlay = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!card.audioFiles || card.audioFiles.length === 0) return;

    setIsPlaying(true);
    const audio = new Audio(card.audioFiles[0].url);
    audio.onended = () => setIsPlaying(false);
    audio.onerror = () => setIsPlaying(false);
    
    try {
      await audio.play();
    } catch (error) {
      console.error('Audio playback failed:', error);
      setIsPlaying(false);
    }
  };

  const handleToggleStar = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleStarredCard(card.id);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto perspective-1000" style={{ perspective: '1000px' }}>
      <div
        className={`relative w-full min-h-[400px] md:min-h-[500px] cursor-pointer transition-transform duration-500 preserve-3d ${
          isFlipped ? 'rotate-y-180' : ''
        }`}
        style={{ transformStyle: 'preserve-3d' }}
        onClick={handleFlip}
        data-testid="flashcard-container"
      >
        <Card
          className={`absolute inset-0 w-full h-full backface-hidden shadow-xl hover:shadow-2xl transition-shadow ${
            !isFlipped ? 'z-10' : 'invisible'
          }`}
          style={{ backfaceVisibility: 'hidden' }}
        >
          <div className="relative h-full flex flex-col items-center justify-center p-8 md:p-12">
            <div className="absolute top-4 right-4 flex gap-2">
              {card.audioFiles && card.audioFiles.length > 0 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="w-12 h-12"
                  onClick={handleAudioPlay}
                  disabled={isPlaying}
                  data-testid="button-play-audio"
                  aria-label="Play audio"
                >
                  <Volume2 className={`w-6 h-6 ${isPlaying ? 'text-primary animate-pulse' : ''}`} />
                </Button>
              )}
              <Button
                variant="ghost"
                size="icon"
                className={`w-12 h-12 ${isStarred ? 'text-yellow-500' : ''}`}
                onClick={handleToggleStar}
                data-testid="button-toggle-star"
                aria-label={isStarred ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Star className={`w-6 h-6 ${isStarred ? 'fill-current' : ''}`} />
              </Button>
            </div>

            <div className="text-center max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-medium leading-relaxed font-content" data-testid="text-card-front">
                {card.frontText}
              </h2>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-sm text-muted-foreground">
              <div className="flex flex-wrap gap-2">
                {card.language && (
                  <Badge variant="secondary" data-testid="badge-language">
                    {card.language}
                  </Badge>
                )}
                {card.region && (
                  <Badge variant="outline" data-testid="badge-region">
                    {card.region}
                  </Badge>
                )}
              </div>
              <span className="text-xs" data-testid="text-identifier">
                {card.fullIdentifier}
              </span>
            </div>
          </div>
        </Card>

        <Card
          className={`absolute inset-0 w-full h-full backface-hidden shadow-xl hover:shadow-2xl transition-shadow rotate-y-180 ${
            isFlipped ? 'z-10' : 'invisible'
          }`}
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <div className="relative h-full flex flex-col items-center justify-center p-8 md:p-12">
            <div className="absolute top-4 right-4">
              <Button
                variant="ghost"
                size="icon"
                className={`w-12 h-12 ${isStarred ? 'text-yellow-500' : ''}`}
                onClick={handleToggleStar}
                data-testid="button-toggle-star-back"
                aria-label={isStarred ? 'Remove from favorites' : 'Add to favorites'}
              >
                <Star className={`w-6 h-6 ${isStarred ? 'fill-current' : ''}`} />
              </Button>
            </div>

            <div className="text-center max-w-2xl space-y-4">
              <p className="text-2xl md:text-3xl font-medium leading-relaxed font-content" data-testid="text-card-back">
                {card.backText}
              </p>
              {card.description && card.description !== card.backText && (
                <p className="text-base text-muted-foreground leading-relaxed" data-testid="text-description">
                  {card.description}
                </p>
              )}
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <div className="flex flex-col gap-2">
                {card.collector && (
                  <p className="text-sm text-muted-foreground" data-testid="text-collector">
                    <span className="font-medium">Collector:</span> {card.collector}
                  </p>
                )}
                {card.contentLanguages && card.contentLanguages.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {card.contentLanguages.map((lang, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {lang}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <p className="text-center mt-4 text-sm text-muted-foreground" data-testid="text-flip-hint">
        Click card to flip · Space to flip · ← → to navigate
      </p>

      <style>{`
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backfaceVisibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}
