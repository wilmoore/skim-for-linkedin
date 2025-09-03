import React from 'react';
import { Bookmark, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function EmptyState() {
  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="text-center max-w-sm">
        {/* Illustration */}
        <div className="w-32 h-32 mx-auto mb-6 relative">
          <div className="w-full h-full bg-muted rounded-2xl flex items-center justify-center border-2 border-dashed border-border">
            <div className="text-center">
              <Bookmark className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
              <div className="flex items-center justify-center gap-1">
                <div className="w-2 h-2 bg-muted-foreground rounded-full opacity-30"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full opacity-60"></div>
                <div className="w-2 h-2 bg-muted-foreground rounded-full opacity-30"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Text Content */}
        <h3 className="text-lg font-medium text-foreground mb-2">
          No posts saved yet
        </h3>
        <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
          Visit a LinkedIn post to start capturing insights and building your knowledge collection.
        </p>

        {/* Instructions */}
        <div className="bg-accent/50 rounded-lg p-4 border border-accent">
          <div className="flex items-center gap-2 mb-2">
            <Plus className="w-4 h-4 text-primary" />
            <h4 className="text-sm font-medium text-foreground">How to save posts</h4>
          </div>
          <ol className="text-xs text-muted-foreground text-left space-y-1">
            <li>1. Browse LinkedIn posts</li>
            <li>2. Click the extension icon</li>
            <li>3. Posts get saved automatically</li>
          </ol>
        </div>
      </div>
    </div>
  );
}