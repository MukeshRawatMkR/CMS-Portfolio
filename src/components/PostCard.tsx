import React from "react";
import { Heart, MessageCircle, Share, Bookmark, Calendar, Tag } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface PostCardProps {
  title: string;
  content: string;
  author: string;
  date: string;
  tags: string[];
  likes: number;
  comments: number;
  type: "idea" | "frustration" | "discussion";
}

export function PostCard({ 
  title, 
  content, 
  author, 
  date, 
  tags, 
  likes, 
  comments, 
  type 
}: PostCardProps) {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "idea": return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400";
      case "frustration": return "bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400";
      default: return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400";
    }
  };

  return (
    <Card className="p-6 hover:shadow-md transition-shadow border-border bg-card">
      <div className="flex flex-col gap-4">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center text-sm font-medium">
            {author.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-medium text-content-primary text-sm">{author}</span>
              <span className="text-content-tertiary text-xs">•</span>
              <div className="flex items-center gap-1 text-content-tertiary text-xs">
                <Calendar className="h-3 w-3" />
                {date}
              </div>
            </div>
            <Badge 
              variant="outline" 
              className={`${getTypeColor(type)} border-0 text-xs px-2 py-0.5 h-auto`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Badge>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-content-primary leading-tight">
            {title}
          </h3>
          <p className="text-content-secondary text-sm leading-relaxed line-clamp-3">
            {content}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <Badge 
              key={index} 
              variant="secondary" 
              className="text-xs px-2 py-1 bg-muted hover:bg-interactive-hover cursor-pointer transition-colors"
            >
              <Tag className="h-2.5 w-2.5 mr-1" />
              {tag}
            </Badge>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="h-8 px-2 text-content-secondary hover:text-red-500">
              <Heart className="h-4 w-4 mr-1" />
              {likes}
            </Button>
            <Button variant="ghost" size="sm" className="h-8 px-2 text-content-secondary hover:text-blue-500">
              <MessageCircle className="h-4 w-4 mr-1" />
              {comments}
            </Button>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="sm" className="h-8 w-8 px-0 text-content-secondary">
              <Bookmark className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 px-0 text-content-secondary">
              <Share className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}