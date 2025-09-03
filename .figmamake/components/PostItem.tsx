import React, { useState } from 'react';
import { ExternalLink, StickyNote, X, Plus } from 'lucide-react';
import { LinkedInPost } from '../data/mockData';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';

interface PostItemProps {
  post: LinkedInPost;
  updatePost: (id: string, updates: Partial<LinkedInPost>) => void;
}

export function PostItem({ post, updatePost }: PostItemProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(post.notes);
  const [newTag, setNewTag] = useState('');
  const [addingTag, setAddingTag] = useState(false);

  const handleSaveNotes = () => {
    updatePost(post.id, { notes: notesValue });
    setEditingNotes(false);
  };

  const handleAddTag = () => {
    if (newTag.trim() && !post.tags.includes(newTag.trim())) {
      updatePost(post.id, { tags: [...post.tags, newTag.trim()] });
      setNewTag('');
      setAddingTag(false);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    updatePost(post.id, { tags: post.tags.filter(tag => tag !== tagToRemove) });
  };

  const tagColors = [
    'bg-blue-100 text-blue-800 border-blue-200',
    'bg-green-100 text-green-800 border-green-200',
    'bg-purple-100 text-purple-800 border-purple-200',
    'bg-orange-100 text-orange-800 border-orange-200',
    'bg-pink-100 text-pink-800 border-pink-200',
    'bg-indigo-100 text-indigo-800 border-indigo-200'
  ];

  const getTagColor = (index: number) => tagColors[index % tagColors.length];

  return (
    <Card className="p-4 hover:shadow-sm transition-shadow border border-border">
      {/* Post Header */}
      <div 
        className="cursor-pointer" 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start gap-3 mb-3">
          <Avatar className="w-10 h-10">
            <AvatarImage src={post.author.avatar} alt={post.author.name} />
            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-medium text-foreground truncate">
                  {post.author.name}
                </h3>
                <p className="text-xs text-muted-foreground truncate">
                  {post.author.title}
                </p>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className="text-xs text-muted-foreground">{post.timestamp}</span>
                {post.notes && (
                  <StickyNote className="w-4 h-4 text-primary" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Post Content */}
        <p className="text-sm text-foreground mb-3 line-clamp-3">
          {post.content}
        </p>

        {/* Inline Tags */}
        <div className="flex flex-wrap gap-1">
          {post.tags.slice(0, 3).map((tag, index) => (
            <Badge
              key={tag}
              variant="secondary"
              className={`text-xs px-2 py-1 ${getTagColor(index)}`}
            >
              {tag}
            </Badge>
          ))}
          {post.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs px-2 py-1 bg-gray-100 text-gray-600">
              +{post.tags.length - 3}
            </Badge>
          )}
        </div>
      </div>

      {/* Expanded Content */}
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-border space-y-4">
          {/* All Tags */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Tags</h4>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, index) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className={`text-xs px-2 py-1 ${getTagColor(index)} flex items-center gap-1`}
                >
                  {tag}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveTag(tag);
                    }}
                    className="hover:bg-black/10 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              ))}
              
              {addingTag ? (
                <div className="flex items-center gap-1">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                      if (e.key === 'Escape') {
                        setAddingTag(false);
                        setNewTag('');
                      }
                    }}
                    className="h-6 text-xs w-20"
                    placeholder="Tag name"
                    autoFocus
                  />
                  <Button
                    size="sm"
                    onClick={handleAddTag}
                    className="h-6 px-2 text-xs"
                  >
                    Add
                  </Button>
                </div>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    setAddingTag(true);
                  }}
                  className="h-6 px-2 text-xs border-dashed"
                >
                  <Plus className="w-3 h-3 mr-1" />
                  Add Tag
                </Button>
              )}
            </div>
          </div>

          {/* Notes */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-2">Notes</h4>
            {editingNotes ? (
              <div className="space-y-2">
                <Textarea
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  className="text-sm min-h-[80px] resize-none"
                  placeholder="Add your notes..."
                />
                <div className="flex gap-2">
                  <Button size="sm" onClick={handleSaveNotes} className="text-xs">
                    Save
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => {
                      setEditingNotes(false);
                      setNotesValue(post.notes);
                    }}
                    className="text-xs"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            ) : (
              <div 
                className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors min-h-[60px] p-2 border border-dashed border-border rounded-md"
                onClick={(e) => {
                  e.stopPropagation();
                  setEditingNotes(true);
                }}
              >
                {post.notes || 'Click to add notes...'}
              </div>
            )}
          </div>

          {/* Open LinkedIn Post Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              window.open(post.linkedinUrl, '_blank');
            }}
            className="w-full justify-center gap-2"
          >
            <ExternalLink className="w-4 h-4" />
            Open LinkedIn Post
          </Button>
        </div>
      )}
    </Card>
  );
}