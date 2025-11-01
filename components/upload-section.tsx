"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Upload, Loader2 } from "lucide-react"

interface UploadSectionProps {
  onQuizGenerated: (data: any) => void
}

export default function UploadSection({ onQuizGenerated }: UploadSectionProps) {
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleGenerateQuiz = async () => {
    if (!file) return

    setLoading(true)

    // Simulate AI question generation
    setTimeout(() => {
      const mockQuestions = [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["London", "Paris", "Berlin", "Madrid"],
          correct: 1,
        },
        {
          id: 2,
          question: "Which planet is known as the Red Planet?",
          options: ["Venus", "Mars", "Jupiter", "Saturn"],
          correct: 1,
        },
        {
          id: 3,
          question: "What is the largest ocean on Earth?",
          options: ["Atlantic", "Indian", "Arctic", "Pacific"],
          correct: 3,
        },
        {
          id: 4,
          question: "Who wrote Romeo and Juliet?",
          options: ["Jane Austen", "William Shakespeare", "Mark Twain", "Charles Dickens"],
          correct: 1,
        },
        {
          id: 5,
          question: "What is the chemical symbol for Gold?",
          options: ["Go", "Gd", "Au", "Ag"],
          correct: 2,
        },
      ]

      onQuizGenerated({
        fileName: file.name,
        questions: mockQuestions,
        totalQuestions: mockQuestions.length,
      })
      setLoading(false)
    }, 2000)
  }

  return (
    <section className="min-h-screen bg-gradient-to-br from-background to-muted py-12 md:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Upload Your Study Material
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Upload a PDF and let AI generate challenging questions for you
          </p>
        </div>

        <Card className="border-2 border-dashed border-primary/30 bg-card/50 backdrop-blur-sm p-12 text-center hover:border-primary/60 transition-colors">
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`transition-all ${dragActive ? "bg-primary/10 rounded-lg" : ""}`}
          >
            <div className="flex flex-col items-center gap-4">
              <div className={`p-4 rounded-full ${dragActive ? "bg-primary/20" : "bg-primary/10"} transition-colors`}>
                <Upload className={`w-12 h-12 ${dragActive ? "text-primary" : "text-primary/60"} transition-colors`} />
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-2">{file ? file.name : "Drag and drop your PDF here"}</h3>
                <p className="text-muted-foreground mb-4">
                  {file ? "Ready to generate quiz?" : "or click to browse your files"}
                </p>
              </div>

              {!file && <input type="file" accept=".pdf" onChange={handleChange} className="hidden" id="file-input" />}

              {!file && (
                <label htmlFor="file-input">
                  <Button asChild variant="outline" className="cursor-pointer bg-transparent">
                    <span>Browse Files</span>
                  </Button>
                </label>
              )}

              {file && (
                <div className="flex gap-4">
                  <Button onClick={() => setFile(null)} variant="outline">
                    Change File
                  </Button>
                  <Button
                    onClick={handleGenerateQuiz}
                    disabled={loading}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Generating Questions...
                      </>
                    ) : (
                      "Generate Quiz"
                    )}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Card>

        {/* Info cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="bg-card border border-border p-6">
            <div className="text-3xl font-bold text-primary mb-2">1</div>
            <h4 className="font-semibold mb-2">Upload PDF</h4>
            <p className="text-sm text-muted-foreground">Select any study material in PDF format</p>
          </Card>
          <Card className="bg-card border border-border p-6">
            <div className="text-3xl font-bold text-secondary mb-2">2</div>
            <h4 className="font-semibold mb-2">AI Generates</h4>
            <p className="text-sm text-muted-foreground">Our AI creates challenging multiple-choice questions</p>
          </Card>
          <Card className="bg-card border border-border p-6">
            <div className="text-3xl font-bold text-accent mb-2">3</div>
            <h4 className="font-semibold mb-2">Take Quiz</h4>
            <p className="text-sm text-muted-foreground">Answer questions and earn points or do push-ups</p>
          </Card>
        </div>
      </div>
    </section>
  )
}
