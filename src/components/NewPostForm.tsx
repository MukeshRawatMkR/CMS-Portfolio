import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { X, Plus } from "lucide-react";

export function NewPostForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState("");
  const [tags, setTags] = useState([]);
  const [currentTag, setCurrentTag] = useState("");

  const handleAddTag = () => {
    if (currentTag.trim() && !tags.includes(currentTag.trim())) {
      setTags([...tags, currentTag.trim()]);
      setCurrentTag("");
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  const handlePublishPost = () => {
    if (!title.trim() || !content.trim() || !type) {
      return;
    }
    
    // Create new post object
    const newPost = {
      title: title.trim(),
      content: content.trim(),
      type: type,
      tags: tags,
      author: "current_user", // In a real app, this would come from authentication
      date: "now",
      likes: 0,
      comments: 0
    };
    
    console.log("Publishing new post:", newPost);
    
    // Reset form
    setTitle("");
    setContent("");
    setType("");
    setTags([]);
    
    // Show success message (you could use a toast here)
    alert("Post published successfully!");
  };

  const handleSaveDraft = () => {
    const draft = {
      title,
      content,
      type,
      tags
    };
    
    console.log("Saving draft:", draft);
    localStorage.setItem("devshare-draft", JSON.stringify(draft));
    alert("Draft saved!");
  };

  return (
    <Card className="p-6 border-border bg-card">
      <div className="space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-content-primary mb-4">
            Share with the Community
          </h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-content-primary mb-2 block">
              What type of post is this?
            </label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue placeholder="Select post type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="idea">💡 Idea - Share your brilliant concepts</SelectItem>
                <SelectItem value="frustration">😤 Frustration - Vent about coding challenges</SelectItem>
                <SelectItem value="discussion">💬 Discussion - Start a conversation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm font-medium text-content-primary mb-2 block">
              Title
            </label>
            <Input
              placeholder="Give your post a clear, descriptive title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-background border-border"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-content-primary mb-2 block">
              Content
            </label>
            <Textarea
              placeholder="Share your thoughts, ideas, or frustrations with the developer community..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[120px] bg-background border-border"
            />
          </div>

          <div>
            <label className="text-sm font-medium text-content-primary mb-2 block">
              Tags
            </label>
            <div className="flex gap-2 mb-3">
              <Input
                placeholder="Add tags (e.g., javascript, react, web-dev)"
                value={currentTag}
                onChange={(e) => setCurrentTag(e.target.value)}
                onKeyPress={handleKeyPress}
                className="bg-background border-border"
              />
              <Button 
                type="button" 
                onClick={handleAddTag}
                variant="outline"
                size="sm"
                className="px-3"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, index) => (
                <Badge 
                  key={index} 
                  variant="secondary" 
                  className="bg-muted text-content-primary px-2 py-1"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="ml-2 text-content-tertiary hover:text-content-primary"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 pt-4 border-t">
          <Button 
            className="flex-1"
            disabled={!title.trim() || !content.trim() || !type}
            onClick={handlePublishPost}
          >
            Publish Post
          </Button>
          <Button 
            variant="outline"
            onClick={handleSaveDraft}
          >
            Save Draft
          </Button>
        </div>
      </div>
    </Card>
  );
}