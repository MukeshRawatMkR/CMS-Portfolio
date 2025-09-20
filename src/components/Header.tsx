import React from "react";
import { Code, Plus, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function Header({ activeTab, onTabChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Code className="h-6 w-6" />
            <span className="text-lg font-semibold">DevShare</span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onTabChange("feed")}
              className={`${activeTab === "feed" ? "text-content-primary" : "text-content-secondary"} hover:text-content-primary`}
            >
              Feed
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onTabChange("trending")}
              className={`${activeTab === "trending" ? "text-content-primary" : "text-content-secondary"} hover:text-content-primary`}
            >
              Trending
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => onTabChange("tags")}
              className={`${activeTab === "tags" ? "text-content-primary" : "text-content-secondary"} hover:text-content-primary`}
            >
              Tags
            </Button>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button 
            size="sm" 
            className="hidden sm:flex"
            onClick={() => onTabChange("create")}
          >
            <Plus className="h-4 w-4 mr-2" />
            New Post
          </Button>
          <Button variant="ghost" size="sm" className="h-9 w-9 px-0">
            <User className="h-4 w-4" />
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}