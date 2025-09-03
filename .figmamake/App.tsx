import React, { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { PostList } from './components/PostList';
import { CommandSearch } from './components/CommandSearch';
import { EmptyState } from './components/EmptyState';
import { mockPosts } from './data/mockData';

export default function App() {
  const [posts, setPosts] = useState(mockPosts);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCommandSearch, setShowCommandSearch] = useState(false);
  const [filteredPosts, setFilteredPosts] = useState(mockPosts);

  // Handle Command+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setShowCommandSearch(true);
      }
      if (e.key === 'Escape') {
        setShowCommandSearch(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter posts based on search query
  useEffect(() => {
    if (!searchQuery.trim()) {
      setFilteredPosts(posts);
      return;
    }

    const filtered = posts.filter(post => 
      post.author.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      post.notes.toLowerCase().includes(searchQuery.toLowerCase())
    );
    
    setFilteredPosts(filtered);
  }, [searchQuery, posts]);

  const updatePost = (id: string, updates: Partial<typeof posts[0]>) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, ...updates } : post
    ));
  };

  return (
    <div className="w-96 h-screen bg-background border-l border-border flex flex-col relative">
      {/* Command+K Search Overlay */}
      {showCommandSearch && (
        <CommandSearch
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onClose={() => setShowCommandSearch(false)}
          posts={filteredPosts}
        />
      )}
      
      {/* Header */}
      <Header 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        {filteredPosts.length === 0 && !searchQuery ? (
          <EmptyState />
        ) : (
          <PostList 
            posts={filteredPosts}
            updatePost={updatePost}
            searchQuery={searchQuery}
          />
        )}
      </div>
    </div>
  );
}