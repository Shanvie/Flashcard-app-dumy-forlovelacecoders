import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { X, Filter } from 'lucide-react';
import type { FilterOptions } from '@shared/schema';

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  availableLanguages: string[];
  availableRegions: string[];
}

export function FilterPanel({
  filters,
  onFilterChange,
  availableLanguages,
  availableRegions,
}: FilterPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleLanguage = (language: string) => {
    const current = filters.languages || [];
    const updated = current.includes(language)
      ? current.filter(l => l !== language)
      : [...current, language];
    onFilterChange({ ...filters, languages: updated });
  };

  const toggleRegion = (region: string) => {
    const current = filters.regions || [];
    const updated = current.includes(region)
      ? current.filter(r => r !== region)
      : [...current, region];
    onFilterChange({ ...filters, regions: updated });
  };

  const clearFilters = () => {
    onFilterChange({
      searchQuery: filters.searchQuery,
      languages: [],
      regions: [],
      onlyStarred: false,
      sortBy: 'recent',
    });
  };

  const activeFilterCount = 
    (filters.languages?.length || 0) +
    (filters.regions?.length || 0) +
    (filters.onlyStarred ? 1 : 0);

  return (
    <Card className="overflow-visible">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-lg">Filters</CardTitle>
            {activeFilterCount > 0 && (
              <Badge variant="secondary" data-testid="badge-filter-count">
                {activeFilterCount}
              </Badge>
            )}
          </div>
          <div className="flex gap-1">
            {activeFilterCount > 0 && (
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                data-testid="button-clear-filters"
              >
                <X className="w-4 h-4" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="md:hidden"
              data-testid="button-toggle-filters"
            >
              <Filter className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-semibold">Display</Label>
            <div className="flex items-center space-x-2">
              <Checkbox
                id="starred"
                checked={filters.onlyStarred || false}
                onCheckedChange={(checked) =>
                  onFilterChange({ ...filters, onlyStarred: checked as boolean })
                }
                data-testid="checkbox-only-starred"
              />
              <label
                htmlFor="starred"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                Show only starred cards
              </label>
            </div>
          </div>

          {availableLanguages.length > 0 && (
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Languages</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableLanguages.map((language) => (
                  <div key={language} className="flex items-center space-x-2">
                    <Checkbox
                      id={`lang-${language}`}
                      checked={filters.languages?.includes(language)}
                      onCheckedChange={() => toggleLanguage(language)}
                      data-testid={`checkbox-language-${language}`}
                    />
                    <label
                      htmlFor={`lang-${language}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {language}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          {availableRegions.length > 0 && (
            <div className="space-y-3">
              <Label className="text-sm font-semibold">Regions</Label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {availableRegions.map((region) => (
                  <div key={region} className="flex items-center space-x-2">
                    <Checkbox
                      id={`region-${region}`}
                      checked={filters.regions?.includes(region)}
                      onCheckedChange={() => toggleRegion(region)}
                      data-testid={`checkbox-region-${region}`}
                    />
                    <label
                      htmlFor={`region-${region}`}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {region}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            <Label className="text-sm font-semibold">Sort by</Label>
            <div className="space-y-2">
              {[
                { value: 'recent', label: 'Most Recent' },
                { value: 'alphabetical', label: 'Alphabetical' },
                { value: 'random', label: 'Random' },
              ].map(({ value, label }) => (
                <div key={value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`sort-${value}`}
                    checked={filters.sortBy === value}
                    onCheckedChange={() =>
                      onFilterChange({ ...filters, sortBy: value as any })
                    }
                    data-testid={`checkbox-sort-${value}`}
                  />
                  <label
                    htmlFor={`sort-${value}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {label}
                  </label>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}
