import React, { useState } from "react";
import { Header } from "../components/Header";
import { PostCard } from "../components/PostCard";
import { NewPostForm } from "../components/NewPostForm";
import { ThemeProvider } from "../components/ThemeProvider";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PenTool, Home, TrendingUp, Tag } from "lucide-react";

const Index = () => {
  const [activeTab, setActiveTab] = useState("feed");

  // Sample posts data
  const samplePosts = [
    {
      title: "Revolutionary State Management Pattern I Discovered",
      content: "After years of struggling with Redux boilerplate, I found this amazing pattern that reduces state management code by 60%. It combines the best of Context API with custom hooks to create something truly special...",
      author: "sarah_codes",
      date: "2 hours ago",
      tags: ["react", "state-management", "hooks"],
      likes: 42,
      comments: 8,
      type: "idea" as const
    },
    {
      title: "Why CSS Grid Still Drives Me Crazy",
      content: "I've been coding for 8 years and CSS Grid STILL catches me off guard. Today I spent 3 hours debugging what turned out to be a simple 'fr' unit misunderstanding. The documentation is great but real-world usage is so different...",
      author: "dev_mike92",
      date: "5 hours ago",
      tags: ["css", "frontend", "grid"],
      likes: 89,
      comments: 23,
      type: "frustration" as const
    },
    {
      title: "Should We Abandon TypeScript for Simple Projects?",
      content: "I love TypeScript for large applications, but lately I've been wondering if we're over-engineering simple projects. What's your take on when to use TS vs vanilla JS?",
      author: "code_philosopher",
      date: "1 day ago",
      tags: ["typescript", "javascript", "development"],
      likes: 156,
      comments: 67,
      type: "discussion" as const
    }
  ];
  
  // Get all unique tags from posts
  const allTags = [...new Set(samplePosts.flatMap(post => post.tags))];

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-8">
                <TabsTrigger value="feed" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Feed
                </TabsTrigger>
                <TabsTrigger value="trending" className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Trending
                </TabsTrigger>
                <TabsTrigger value="tags" className="flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Tags
                </TabsTrigger>
                <TabsTrigger value="create" className="flex items-center gap-2">
                  <PenTool className="h-4 w-4" />
                  Create
                </TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-6">
                <div className="text-center py-8">
                  <h1 className="text-3xl font-bold text-content-primary mb-3">
                    Developer Community Hub
                  </h1>
                  <p className="text-content-secondary text-lg">
                    Share ideas, frustrations, and connect with fellow developers
                  </p>
                </div>
                
                <div className="space-y-6">
                  {samplePosts.map((post, index) => (
                    <PostCard key={index} {...post} />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="trending" className="space-y-6">
                <div className="text-center py-8">
                  <h2 className="text-2xl font-bold text-content-primary mb-3">
                    Trending Discussions
                  </h2>
                  <p className="text-content-secondary">
                    Most popular posts in the community this week
                  </p>
                </div>
                
                <div className="space-y-6">
                  {samplePosts
                    .sort((a, b) => (b.likes + b.comments) - (a.likes + a.comments))
                    .map((post, index) => (
                      <PostCard key={index} {...post} />
                    ))}
                </div>
              </TabsContent>

              <TabsContent value="tags" className="space-y-6">
                <div className="text-center py-8">
                  <h2 className="text-2xl font-bold text-content-primary mb-3">
                    Popular Tags
                  </h2>
                  <p className="text-content-secondary">
                    Explore content by topics and technologies
                  </p>
                </div>
                
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {allTags.map((tag, index) => {
                    const tagPosts = samplePosts.filter(post => post.tags.includes(tag));
                    return (
                      <div key={index} className="p-4 border border-border rounded-lg bg-card hover:bg-interactive-hover transition-colors cursor-pointer">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold text-content-primary">#{tag}</h3>
                          <span className="text-sm text-content-secondary">{tagPosts.length} posts</span>
                        </div>
                        <p className="text-sm text-content-secondary">
                          {tagPosts.reduce((sum, post) => sum + post.likes + post.comments, 0)} total interactions
                        </p>
                      </div>
                    );
                  })}
                </div>
              </TabsContent>

              <TabsContent value="create" className="space-y-6">
                <NewPostForm />
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </ThemeProvider>
  );
};

export default Index;
