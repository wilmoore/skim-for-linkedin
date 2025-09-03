import React from 'react';
import { Search, Filter, Bookmark } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function Header({ searchQuery, setSearchQuery }: HeaderProps) {
  return (
    <div className="border-b border-border bg-background sticky top-0 z-10">
      {/* Branding */}
      <div className="px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
            <Bookmark className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-medium text-foreground">LinkedIn Saver</h1>
            <p className="text-xs text-muted-foreground">Chrome Extension</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="px-4 py-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search posts... (⌘K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 text-sm border-border bg-input-background"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3 border-border"
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}