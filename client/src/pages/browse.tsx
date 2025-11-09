import { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { CardGrid } from '@/components/CardGrid';
import { FilterPanel } from '@/components/FilterPanel';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { FlashcardItem, FilterOptions } from '@shared/schema';

export default function BrowsePage() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: '',
    languages: [],
    regions: [],
    onlyStarred: false,
    sortBy: 'recent',
  });

  const { data: cards, isLoading, error, refetch } = useQuery<FlashcardItem[]>({
    queryKey: ['/api/collection/items'],
  });

  const filteredCards = useMemo(() => {
    if (!cards) return [];

    let result = [...cards];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(card =>
        card.frontText.toLowerCase().includes(query) ||
        card.backText.toLowerCase().includes(query) ||
        card.fullIdentifier.toLowerCase().includes(query) ||
        card.description?.toLowerCase().includes(query)
      );
    }

    if (filters.languages && filters.languages.length > 0) {
      result = result.filter(card =>
        filters.languages!.some(lang =>
          card.language?.includes(lang) ||
          card.contentLanguages?.includes(lang) ||
          card.subjectLanguages?.includes(lang)
        )
      );
    }

    if (filters.regions && filters.regions.length > 0) {
      result = result.filter(card =>
        filters.regions!.some(region => card.region?.includes(region))
      );
    }

    if (filters.onlyStarred) {
      const starred = JSON.parse(localStorage.getItem('user-progress') || '{}').starredCards || [];
      result = result.filter(card => starred.includes(card.id));
    }

    switch (filters.sortBy) {
      case 'alphabetical':
        result.sort((a, b) => a.frontText.localeCompare(b.frontText));
        break;
      case 'random':
        result.sort(() => Math.random() - 0.5);
        break;
      default:
        break;
    }

    return result;
  }, [cards, searchQuery, filters]);

  const availableLanguages = useMemo(() => {
    if (!cards) return [];
    const languages = new Set<string>();
    cards.forEach(card => {
      if (card.language) languages.add(card.language);
      card.contentLanguages?.forEach(lang => languages.add(lang));
      card.subjectLanguages?.forEach(lang => languages.add(lang));
    });
    return Array.from(languages).sort();
  }, [cards]);

  const availableRegions = useMemo(() => {
    if (!cards) return [];
    const regions = new Set<string>();
    cards.forEach(card => {
      if (card.region) regions.add(card.region);
    });
    return Array.from(regions).sort();
  }, [cards]);

  const handleCardClick = (card: FlashcardItem) => {
    localStorage.setItem('selected-card-id', card.id);
    setLocation('/');
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto" />
          <p className="text-muted-foreground" data-testid="text-loading">
            Loading flashcard library...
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

  return (
    <div className="container px-4 md:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">Browse Library</h1>
        <p className="text-muted-foreground">
          Explore {cards?.length || 0} flashcards from the GA3 collection
        </p>
      </div>

      <div className="mb-6">
        <div className="relative max-w-2xl">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by content, identifier, or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12"
            data-testid="input-search-browse"
          />
        </div>
      </div>

      <div className="grid lg:grid-cols-[280px_1fr] gap-6">
        <aside className="space-y-4">
          <FilterPanel
            filters={filters}
            onFilterChange={setFilters}
            availableLanguages={availableLanguages}
            availableRegions={availableRegions}
          />
        </aside>

        <main>
          {filteredCards.length > 0 ? (
            <>
              <div className="mb-4 text-sm text-muted-foreground" data-testid="text-results-count">
                Showing {filteredCards.length} of {cards?.length || 0} cards
              </div>
              <CardGrid cards={filteredCards} onCardClick={handleCardClick} />
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground mb-2" data-testid="text-no-results">
                No cards match your filters
              </p>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
