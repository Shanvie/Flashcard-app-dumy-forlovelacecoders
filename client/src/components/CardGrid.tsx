import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Volume2 } from 'lucide-react';
import { useProgress } from '@/contexts/ProgressContext';
import type { FlashcardItem } from '@shared/schema';

interface CardGridProps {
  cards: FlashcardItem[];
  onCardClick: (card: FlashcardItem) => void;
}

export function CardGrid({ cards, onCardClick }: CardGridProps) {
  const { isCardStarred, progress } = useProgress();

  if (cards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <p className="text-lg text-muted-foreground mb-2" data-testid="text-no-cards">
          No flashcards found
        </p>
        <p className="text-sm text-muted-foreground">
          Try adjusting your filters or search query
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const isStarred = isCardStarred(card.id);
        const stats = progress.cardStats[card.id];

        return (
          <Card
            key={card.id}
            className="min-h-[200px] cursor-pointer hover-elevate active-elevate-2 transition-all hover:scale-105 overflow-visible"
            onClick={() => onCardClick(card)}
            data-testid={`card-item-${card.id}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-2">
                <CardTitle className="text-base font-semibold line-clamp-2">
                  {card.frontText}
                </CardTitle>
                <div className="flex gap-1 shrink-0">
                  {card.audioFiles && card.audioFiles.length > 0 && (
                    <Volume2 className="w-4 h-4 text-muted-foreground" />
                  )}
                  {isStarred && (
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  )}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground line-clamp-3">
                {card.backText}
              </p>

              <div className="flex flex-wrap gap-1">
                {card.language && (
                  <Badge variant="secondary" className="text-xs">
                    {card.language}
                  </Badge>
                )}
                {card.region && (
                  <Badge variant="outline" className="text-xs">
                    {card.region}
                  </Badge>
                )}
              </div>

              {stats && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t">
                  <span>Studied {stats.timesStudied}x</span>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
