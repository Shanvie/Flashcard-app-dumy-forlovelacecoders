import { useLocation } from 'wouter';
import { BookOpen, Library, TrendingUp, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useProgress } from '@/contexts/ProgressContext';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';

export function Header() {
  const [location, navigate] = useLocation();
  const { progress } = useProgress();
  const [searchOpen, setSearchOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Study', icon: BookOpen },
    { path: '/browse', label: 'Browse', icon: Library },
    { path: '/progress', label: 'Progress', icon: TrendingUp },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4 md:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-xl font-bold hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2 cursor-pointer" 
            data-testid="link-home"
          >
            <BookOpen className="w-6 h-6 text-primary" />
            <span className="hidden sm:inline">PARADISEC Learning</span>
            <span className="sm:hidden">PARADISEC</span>
          </button>
          
          <nav className="hidden md:flex items-center gap-2">
            {navItems.map(({ path, label, icon: Icon }) => (
              <Button
                key={path}
                variant={location === path ? 'secondary' : 'ghost'}
                size="sm"
                className="gap-2"
                onClick={() => navigate(path)}
                data-testid={`link-${label.toLowerCase()}`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {!searchOpen && (
            <Badge variant="secondary" className="hidden sm:flex gap-1 px-3" data-testid="badge-cards-studied">
              <span className="text-xs text-muted-foreground">Today:</span>
              <span className="font-semibold">{progress.totalCardsStudied}</span>
            </Badge>
          )}

          <div className={`${searchOpen ? 'w-48 sm:w-64' : 'w-0 sm:w-48'} transition-all duration-200 overflow-hidden`}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search cards..."
                className="pl-9 h-9"
                onFocus={() => setSearchOpen(true)}
                onBlur={() => setSearchOpen(false)}
                data-testid="input-search"
              />
            </div>
          </div>

          <ThemeToggle />
        </div>
      </div>

      <nav className="md:hidden border-t">
        <div className="container flex items-center justify-around px-4 py-2">
          {navItems.map(({ path, label, icon: Icon }) => (
            <Button
              key={path}
              variant={location === path ? 'secondary' : 'ghost'}
              size="sm"
              className="flex-col h-auto py-2 px-3 gap-1"
              onClick={() => navigate(path)}
              data-testid={`link-mobile-${label.toLowerCase()}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>
      </nav>
    </header>
  );
}
