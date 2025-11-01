"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Flame, CheckCircle2, XCircle } from "lucide-react"

interface FeedbackModalProps {
  isCorrect: boolean
  onClose: () => void
  onNext: () => void
  isLastQuestion: boolean
}

export default function FeedbackModal({ isCorrect, onClose, onNext, isLastQuestion }: FeedbackModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="bg-card border-2 border-primary/30 p-8 max-w-md w-full animate-slide-up">
        <div className="text-center">
          {isCorrect ? (
            <>
              <div className="flex justify-center mb-4">
                <CheckCircle2 className="w-16 h-16 text-green-500 animate-bounce" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Awesome!</h3>
              <p className="text-muted-foreground mb-6">You got it right! Keep up the momentum.</p>
            </>
          ) : (
            <>
              <div className="flex justify-center mb-4">
                <div className="relative">
                  <XCircle className="w-16 h-16 text-destructive" />
                  <Flame className="w-8 h-8 text-primary absolute bottom-0 right-0 animate-flame" />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2">Oops!</h3>
              <p className="text-muted-foreground mb-2">Wrong answer! Time to earn those push-ups.</p>
              <p className="text-sm font-semibold text-destructive mb-6">5 push-ups added to your challenge!</p>
            </>
          )}

          <Button onClick={onNext} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" size="lg">
            {isLastQuestion ? "See Final Results" : "Next Question"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
