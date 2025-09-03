import React, { useEffect, useRef } from 'react';
import { Search, Command } from 'lucide-react';
import { LinkedInPost } from '../data/mockData';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

interface CommandSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onClose: () => void;
  posts: LinkedInPost[];
}

export function CommandSearch({ searchQuery, setSearchQuery, onClose, posts }: CommandSearchProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleResultClick = (post: LinkedInPost) => {
    window.open(post.linkedinUrl, '_blank');
    onClose();
  };

  return (
    <div className="absolute inset-0 bg-background/95 backdrop-blur-sm z-50 flex flex-col">
      {/* Search Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2 mb-2">
          <Command className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Quick Search</span>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            type="text"
            placeholder="Search saved posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-10 border-border bg-input-background text-sm"
          />
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Press <kbd className="px-1 py-0.5 bg-muted rounded text-xs">Esc</kbd> to close
        </p>
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto">
        {searchQuery.trim() === '' ? (
          <div className="p-8 text-center">
            <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-sm text-muted-foreground">
              Start typing to search your saved posts
            </p>
          </div>
        ) : posts.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm text-muted-foreground mb-2">No posts found</p>
            <p className="text-xs text-muted-foreground">
              Try different search terms
            </p>
          </div>
        ) : (
          <div className="p-4">
            <p className="text-xs text-muted-foreground mb-4">
              {posts.length} result{posts.length !== 1 ? 's' : ''} found
            </p>
            <div className="space-y-3">
              {posts.map((post) => (
                <div
                  key={post.id}
                  onClick={() => handleResultClick(post)}
                  className="p-3 rounded-lg border border-border hover:bg-accent cursor-pointer transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8 flex-shrink-0">
                      <AvatarImage src={post.author.avatar} alt={post.author.name} />
                      <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-sm font-medium text-foreground truncate">
                          {post.author.name}
                        </h4>
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          {post.timestamp}
                        </span>
                      </div>
                      
                      <p className="text-xs text-muted-foreground truncate mb-2">
                        {post.author.title}
                      </p>
                      
                      <p className="text-sm text-foreground line-clamp-2 mb-2">
                        {post.content}
                      </p>
                      
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 2).map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs px-1.5 py-0.5 bg-accent text-accent-foreground"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {post.tags.length > 2 && (
                          <Badge
                            variant="secondary"
                            className="text-xs px-1.5 py-0.5 bg-muted text-muted-foreground"
                          >
                            +{post.tags.length - 2}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}