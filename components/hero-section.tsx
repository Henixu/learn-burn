"use client"

import { Button } from "@/components/ui/button"
import { Flame, Zap, Trophy } from "lucide-react"

interface HeroSectionProps {
  onGetStarted: () => void
}

export default function HeroSection({ onGetStarted }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-background to-muted py-20 md:py-32">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-slide-up">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="w-6 h-6 text-primary animate-flame" />
              <span className="text-sm font-semibold text-primary uppercase tracking-wider">
                Learn Smarter, Burn Harder
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                Burn & Learn
              </span>
              <br />
              <span className="text-foreground">Your Brain & Body</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Upload your study materials, generate AI-powered quizzes, and get fit while learning. Wrong answer? Do
              push-ups! Track your progress and compete on the leaderboard.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button
                size="lg"
                onClick={onGetStarted}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
              >
                Start Your Challenge
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-secondary text-secondary hover:bg-secondary/10 bg-transparent"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-primary">1000+</div>
                <div className="text-sm text-muted-foreground">Questions Generated</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-secondary">500+</div>
                <div className="text-sm text-muted-foreground">Active Learners</div>
              </div>
              <div className="bg-card border border-border rounded-lg p-4">
                <div className="text-2xl font-bold text-accent">50K+</div>
                <div className="text-sm text-muted-foreground">Push-ups Done</div>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative h-96 md:h-full flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {/* Animated card */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl blur-2xl animate-pulse"></div>
              <div className="relative bg-card border-2 border-primary/30 rounded-2xl p-8 shadow-2xl max-w-sm w-full">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <Zap className="w-8 h-8 text-accent" />
                    <div>
                      <div className="font-semibold">AI-Powered Questions</div>
                      <div className="text-sm text-muted-foreground">Instant quiz generation</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Flame className="w-8 h-8 text-primary animate-flame" />
                    <div>
                      <div className="font-semibold">Push-up Challenges</div>
                      <div className="text-sm text-muted-foreground">Gamified fitness rewards</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Trophy className="w-8 h-8 text-secondary" />
                    <div>
                      <div className="font-semibold">Leaderboard Battles</div>
                      <div className="text-sm text-muted-foreground">Compete with friends</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
