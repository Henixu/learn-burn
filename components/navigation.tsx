"use client"

import { Button } from "@/components/ui/button"
import { Flame } from "lucide-react"

interface NavigationProps {
  currentSection: string
  setCurrentSection: (section: any) => void
}

export default function Navigation({ currentSection, setCurrentSection }: NavigationProps) {
  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentSection("home")}>
            <div className="animate-flame">
              <Flame className="w-8 h-8 text-primary" />
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Burn & Learn
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Button
              variant={currentSection === "home" ? "default" : "ghost"}
              onClick={() => setCurrentSection("home")}
              className="text-sm"
            >
              Home
            </Button>
            <Button
              variant={currentSection === "upload" ? "default" : "ghost"}
              onClick={() => setCurrentSection("upload")}
              className="text-sm"
            >
              Start Quiz
            </Button>
            <Button
              variant={currentSection === "leaderboard" ? "default" : "ghost"}
              onClick={() => setCurrentSection("leaderboard")}
              className="text-sm"
            >
              Leaderboard
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
