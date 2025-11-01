"use client"

import { useState } from "react"
import Navigation from "@/components/navigation"
import HeroSection from "@/components/hero-section"
import UploadSection from "@/components/upload-section"
import QuizSection from "@/components/quiz-section"
import LeaderboardSection from "@/components/leaderboard-section"

export default function Home() {
  const [currentSection, setCurrentSection] = useState<"home" | "upload" | "quiz" | "leaderboard">("home")
  const [quizData, setQuizData] = useState(null)

  return (
    <div className="min-h-screen bg-background">
      <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />

      {currentSection === "home" && <HeroSection onGetStarted={() => setCurrentSection("upload")} />}

      {currentSection === "upload" && (
        <UploadSection
          onQuizGenerated={(data) => {
            setQuizData(data)
            setCurrentSection("quiz")
          }}
        />
      )}

      {currentSection === "quiz" && quizData && (
        <QuizSection quizData={quizData} onComplete={() => setCurrentSection("leaderboard")} />
      )}

      {currentSection === "leaderboard" && (
        <LeaderboardSection
          onNewQuiz={() => {
            setCurrentSection("upload")
            setQuizData(null)
          }}
        />
      )}
    </div>
  )
}
