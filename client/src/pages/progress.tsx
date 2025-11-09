import { useQuery } from '@tanstack/react-query';
import { useProgress } from '@/contexts/ProgressContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Star, BookOpen, TrendingUp, Award, Flame } from 'lucide-react';
import type { FlashcardItem } from '@shared/schema';

export default function ProgressPage() {
  const { progress } = useProgress();
  const { data: allCards } = useQuery<FlashcardItem[]>({
    queryKey: ['/api/collection/items'],
  });

  const totalCards = allCards?.length || 0;
  const studiedPercentage = totalCards > 0 ? (progress.studiedCards.length / totalCards) * 100 : 0;

  const topStudiedCards = Object.entries(progress.cardStats)
    .sort((a, b) => b[1].timesStudied - a[1].timesStudied)
    .slice(0, 5);

  const recentCards = Object.entries(progress.cardStats)
    .sort((a, b) => new Date(b[1].lastStudied).getTime() - new Date(a[1].lastStudied).getTime())
    .slice(0, 5);

  const getCardById = (id: string) => allCards?.find(card => card.id === id);

  const stats = [
    {
      title: 'Total Studied',
      value: progress.totalCardsStudied,
      icon: BookOpen,
      color: 'text-blue-500',
    },
    {
      title: 'Starred Cards',
      value: progress.starredCards.length,
      icon: Star,
      color: 'text-yellow-500',
    },
    {
      title: 'Study Streak',
      value: progress.studyStreak,
      icon: Flame,
      color: 'text-orange-500',
    },
    {
      title: 'Progress',
      value: `${Math.round(studiedPercentage)}%`,
      icon: TrendingUp,
      color: 'text-green-500',
    },
  ];

  return (
    <div className="container px-4 md:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Your Progress</h1>
        <p className="text-muted-foreground">
          Track your learning journey through the GA3 collection
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title} className="overflow-visible">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-3xl font-bold" data-testid={`stat-${stat.title.toLowerCase().replace(' ', '-')}`}>
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5" />
              Overall Progress
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Cards Studied</span>
                <span className="text-sm text-muted-foreground">
                  {progress.studiedCards.length} / {totalCards}
                </span>
              </div>
              <Progress value={studiedPercentage} className="h-3" data-testid="progress-overall" />
            </div>

            <div className="pt-4 border-t">
              <h4 className="text-sm font-semibold mb-3">Confidence Levels</h4>
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map((level) => {
                  const count = Object.values(progress.cardStats).filter(
                    (stat) => stat.confidence === level
                  ).length;
                  const percentage = progress.studiedCards.length > 0
                    ? (count / progress.studiedCards.length) * 100
                    : 0;

                  return (
                    <div key={level}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs text-muted-foreground">
                          Level {level}
                        </span>
                        <span className="text-xs font-medium">{count} cards</span>
                      </div>
                      <Progress value={percentage} className="h-1.5" />
                    </div>
                  );
                })}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="overflow-visible">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Most Studied Cards
            </CardTitle>
          </CardHeader>
          <CardContent>
            {topStudiedCards.length > 0 ? (
              <div className="space-y-3">
                {topStudiedCards.map(([cardId, stats]) => {
                  const card = getCardById(cardId);
                  if (!card) return null;

                  return (
                    <div key={cardId} className="flex items-start justify-between gap-4 pb-3 border-b last:border-0 last:pb-0">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{card.frontText}</p>
                        <p className="text-xs text-muted-foreground truncate">{card.backText}</p>
                      </div>
                      <Badge variant="secondary" className="shrink-0">
                        {stats.timesStudied}x
                      </Badge>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                No study history yet. Start studying to see your progress!
              </p>
            )}
          </CardContent>
        </Card>

        <Card className="overflow-visible lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            {recentCards.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {recentCards.map(([cardId, stats]) => {
                  const card = getCardById(cardId);
                  if (!card) return null;

                  const lastStudied = new Date(stats.lastStudied);
                  const timeAgo = getTimeAgo(lastStudied);

                  return (
                    <div key={cardId} className="flex flex-col gap-2 p-4 rounded-lg border bg-card">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-medium text-sm line-clamp-1">{card.frontText}</p>
                        {progress.starredCards.includes(cardId) && (
                          <Star className="w-4 h-4 text-yellow-500 fill-current shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground line-clamp-2">{card.backText}</p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
                        <span>{timeAgo}</span>
                        <span>{stats.timesStudied} times</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                No recent activity. Start studying to track your progress!
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function getTimeAgo(date: Date): string {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}
