import { ChevronLeft, ChevronRight, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

interface StudyControlsProps {
  currentIndex: number;
  total: number;
  onPrevious: () => void;
  onNext: () => void;
  onFlip: () => void;
  isFlipped: boolean;
  canGoPrevious: boolean;
  canGoNext: boolean;
  mode: 'browse' | 'quiz' | 'practice';
}

export function StudyControls({
  currentIndex,
  total,
  onPrevious,
  onNext,
  onFlip,
  isFlipped,
  canGoPrevious,
  canGoNext,
  mode,
}: StudyControlsProps) {
  const progress = total > 0 ? ((currentIndex + 1) / total) * 100 : 0;

  const modeLabels = {
    browse: 'Browse Mode',
    quiz: 'Quiz Mode',
    practice: 'Practice Mode',
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container px-4 md:px-6 lg:px-8 py-3">
        <div className="mb-2">
          <div className="flex items-center justify-between text-sm mb-2">
            <Badge variant="secondary" data-testid="badge-mode">
              {modeLabels[mode]}
            </Badge>
            <span className="text-muted-foreground" data-testid="text-progress">
              {currentIndex + 1} of {total}
            </span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-study" />
        </div>

        <div className="flex items-center justify-between gap-2">
          <Button
            variant="outline"
            size="default"
            onClick={onPrevious}
            disabled={!canGoPrevious}
            className="gap-2"
            data-testid="button-previous"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Previous</span>
          </Button>

          <Button
            variant="default"
            size="default"
            onClick={onFlip}
            className="gap-2 min-w-[120px]"
            data-testid="button-flip"
          >
            <RefreshCw className="w-4 h-4" />
            {isFlipped ? 'Show Front' : 'Show Answer'}
          </Button>

          <Button
            variant="outline"
            size="default"
            onClick={onNext}
            disabled={!canGoNext}
            className="gap-2"
            data-testid="button-next"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
