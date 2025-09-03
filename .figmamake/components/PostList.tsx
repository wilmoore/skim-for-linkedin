import React from 'react';
import { PostItem } from './PostItem';
import { LinkedInPost } from '../data/mockData';
import { ScrollArea } from './ui/scroll-area';

interface PostListProps {
  posts: LinkedInPost[];
  updatePost: (id: string, updates: Partial<LinkedInPost>) => void;
  searchQuery: string;
}

export function PostList({ posts, updatePost, searchQuery }: PostListProps) {
  if (posts.length === 0 && searchQuery) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">No posts found</p>
          <p className="text-sm text-muted-foreground">
            Try adjusting your search terms
          </p>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="flex-1">
      <div className="p-4">
        <div className="space-y-4">
          {posts.map((post) => (
            <PostItem
              key={post.id}
              post={post}
              updatePost={updatePost}
            />
          ))}
        </div>
      </div>
    </ScrollArea>
  );
}