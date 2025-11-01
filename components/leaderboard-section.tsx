"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trophy, Flame, Medal } from "lucide-react"

interface LeaderboardSectionProps {
  onNewQuiz: () => void
}

export default function LeaderboardSection({ onNewQuiz }: LeaderboardSectionProps) {
  const [leaderboardData] = useState([
    { rank: 1, name: "Alex Champion", score: 150, pushups: 25, streak: 12 },
    { rank: 2, name: "Jordan Fit", score: 140, pushups: 35, streak: 10 },
    { rank: 3, name: "Casey Strong", score: 130, pushups: 20, streak: 8 },
    { rank: 4, name: "Morgan Swift", score: 120, pushups: 40, streak: 7 },
    { rank: 5, name: "Taylor Burn", score: 110, pushups: 45, streak: 6 },
  ])

  const [userStats] = useState({
    rank: 12,
    name: "You",
    score: 80,
    pushups: 15,
    streak: 3,
    totalQuizzes: 8,
  })

  return (
    <section className="min-h-screen bg-gradient-to-br from-background to-muted py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Trophy className="w-8 h-8 text-accent" />
            <h2 className="text-4xl md:text-5xl font-bold">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Leaderboard
              </span>
            </h2>
          </div>
          <p className="text-lg text-muted-foreground">See how you stack up against other learners</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Leaderboard */}
          <div className="lg:col-span-2">
            <Card className="bg-card border border-border overflow-hidden">
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border-b border-border p-6">
                <h3 className="text-xl font-bold">Top Performers</h3>
              </div>

              <div className="divide-y divide-border">
                {leaderboardData.map((user, index) => (
                  <div
                    key={user.rank}
                    className={`p-6 flex items-center justify-between hover:bg-muted/50 transition-colors ${
                      index === 0 ? "bg-accent/5" : ""
                    }`}
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                        {user.rank === 1 && <Trophy className="w-5 h-5 text-accent" />}
                        {user.rank === 2 && <Medal className="w-5 h-5 text-secondary" />}
                        {user.rank === 3 && <Medal className="w-5 h-5 text-primary" />}
                        {user.rank > 3 && <span className="font-bold text-sm">{user.rank}</span>}
                      </div>
                      <div>
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.streak} day streak</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Score</p>
                        <p className="text-lg font-bold text-primary">{user.score}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Push-ups</p>
                        <p className="text-lg font-bold text-destructive flex items-center gap-1">
                          <Flame className="w-4 h-4" />
                          {user.pushups}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* User Stats */}
          <div className="space-y-6">
            <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 p-6">
              <h3 className="font-bold mb-6">Your Stats</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Rank</p>
                  <p className="text-3xl font-bold text-primary">#{userStats.rank}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Score</p>
                  <p className="text-2xl font-bold">{userStats.score}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Push-ups Completed</p>
                  <p className="text-2xl font-bold text-destructive flex items-center gap-2">
                    <Flame className="w-5 h-5" />
                    {userStats.pushups}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Current Streak</p>
                  <p className="text-2xl font-bold text-accent">{userStats.streak} days</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Quizzes Completed</p>
                  <p className="text-2xl font-bold">{userStats.totalQuizzes}</p>
                </div>
              </div>
            </Card>

            <Button
              onClick={onNewQuiz}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
              size="lg"
            >
              Take Another Quiz
            </Button>
          </div>
        </div>

        {/* Achievements */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6">Achievements</h3>
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: "🔥", title: "On Fire", desc: "5 day streak" },
              { icon: "🧠", title: "Brain Master", desc: "50 correct answers" },
              { icon: "💪", title: "Fitness Warrior", desc: "100 push-ups" },
              { icon: "🏆", title: "Top 10", desc: "Reach top 10" },
            ].map((achievement, index) => (
              <Card
                key={index}
                className="bg-card border border-border p-6 text-center hover:border-primary/50 transition-colors"
              >
                <div className="text-4xl mb-3">{achievement.icon}</div>
                <h4 className="font-semibold mb-1">{achievement.title}</h4>
                <p className="text-sm text-muted-foreground">{achievement.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
