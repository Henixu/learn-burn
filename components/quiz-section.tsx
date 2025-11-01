"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { ChevronRight, Flame } from "lucide-react"
import FeedbackModal from "@/components/feedback-modal"

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
}

interface QuizSectionProps {
  quizData: {
    fileName: string
    questions: Question[]
    totalQuestions: number
  }
  onComplete: () => void
}

export default function QuizSection({ quizData, onComplete }: QuizSectionProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [pushups, setPushups] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showFeedback, setShowFeedback] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [answered, setAnswered] = useState(false)

  const question = quizData.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / quizData.totalQuestions) * 100

  const handleAnswer = (optionIndex: number) => {
    if (answered) return

    setSelectedAnswer(optionIndex)
    const correct = optionIndex === question.correct
    setIsCorrect(correct)
    setAnswered(true)

    if (correct) {
      setScore(score + 10)
    } else {
      setPushups(pushups + 5)
    }

    setShowFeedback(true)
  }

  const handleNext = () => {
    if (currentQuestion < quizData.totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
      setShowFeedback(false)
    } else {
      onComplete()
    }
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-background to-muted py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-slide-up">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl font-bold mb-2">Quiz Challenge</h2>
              <p className="text-muted-foreground">{quizData.fileName}</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground mb-1">
                Question {currentQuestion + 1} of {quizData.totalQuestions}
              </div>
              <Progress value={progress} className="w-32 h-2" />
            </div>
          </div>
        </div>

        {/* Score and Pushups */}
        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Correct Answers</p>
                <p className="text-4xl font-bold text-primary">{score}</p>
              </div>
              <div className="text-5xl">✓</div>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5 border border-destructive/20 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Push-ups Earned</p>
                <p className="text-4xl font-bold text-destructive">{pushups}</p>
              </div>
              <Flame className="w-12 h-12 text-destructive animate-flame" />
            </div>
          </Card>
        </div>

        {/* Question Card */}
        <Card className="bg-card border-2 border-primary/20 p-8 mb-8 animate-slide-up">
          <h3 className="text-2xl font-bold mb-8">{question.question}</h3>

          <div className="space-y-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={answered}
                className={`w-full p-4 text-left rounded-lg border-2 transition-all ${
                  selectedAnswer === index
                    ? isCorrect
                      ? "border-green-500 bg-green-50 dark:bg-green-950"
                      : "border-destructive bg-destructive/10"
                    : "border-border hover:border-primary/50 bg-card"
                } ${answered ? "cursor-default" : "cursor-pointer hover:bg-muted"}`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{option}</span>
                  {selectedAnswer === index && (
                    <span className={isCorrect ? "text-green-600" : "text-destructive"}>{isCorrect ? "✓" : "✗"}</span>
                  )}
                  {answered && index === question.correct && selectedAnswer !== index && (
                    <span className="text-green-600">✓ Correct</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </Card>

        {/* Feedback Modal */}
        {showFeedback && (
          <FeedbackModal
            isCorrect={isCorrect}
            onClose={() => setShowFeedback(false)}
            onNext={handleNext}
            isLastQuestion={currentQuestion === quizData.totalQuestions - 1}
          />
        )}

        {/* Next Button */}
        {answered && !showFeedback && (
          <div className="flex justify-end">
            <Button onClick={handleNext} className="bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
              {currentQuestion === quizData.totalQuestions - 1 ? "See Results" : "Next Question"}
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
