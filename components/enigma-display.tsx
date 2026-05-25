"use client"

import { useState, useEffect, useCallback } from "react"
import type { Enigma } from "@/app/page"
import { Button } from "@/components/ui/button"
import { RotateCcw } from "lucide-react"

interface EnigmaDisplayProps {
  enigma: Enigma
  onReset: () => void
}

export function EnigmaDisplay({ enigma, onReset }: EnigmaDisplayProps) {
  const [revealedHints, setRevealedHints] = useState<number[]>([])
  const [showAnswer, setShowAnswer] = useState(false)
  const [countdown, setCountdown] = useState<number | null>(null)

  const resetEnigma = useCallback(() => {
    setRevealedHints([])
    setShowAnswer(false)
    setCountdown(null)
  }, [])

  const handleNewEnigma = useCallback(() => {
    resetEnigma()
    onReset()
  }, [resetEnigma, onReset])

  // Auto-reset timer when answer is revealed
  useEffect(() => {
    if (showAnswer) {
      setCountdown(30)
      
      const interval = setInterval(() => {
        setCountdown(prev => {
          if (prev === null || prev <= 1) {
            clearInterval(interval)
            handleNewEnigma()
            return null
          }
          return prev - 1
        })
      }, 1000)

      return () => clearInterval(interval)
    }
  }, [showAnswer, handleNewEnigma])

  // Reset state when enigma changes
  useEffect(() => {
    resetEnigma()
  }, [enigma, resetEnigma])

  const revealHint = (index: number) => {
    if (!revealedHints.includes(index)) {
      setRevealedHints([...revealedHints, index])
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "fácil": return "text-green-400 border-green-400/30 bg-green-400/10"
      case "médio": return "text-yellow-400 border-yellow-400/30 bg-yellow-400/10"
      case "difícil": return "text-red-400 border-red-400/30 bg-red-400/10"
      default: return "text-primary border-primary/30 bg-primary/10"
    }
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        {/* Enigma card */}
        <div className="relative bg-card border border-border rounded-lg p-8 md:p-12 paper-texture">
          {/* Decorative corners */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t border-l border-primary/40" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-primary/40" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b border-l border-primary/40" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b border-r border-primary/40" />

          {/* Header with category and difficulty */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 text-xs tracking-widest uppercase border border-primary/30 text-primary rounded">
                {enigma.category}
              </span>
              <span className={`px-3 py-1 text-xs tracking-widest uppercase border rounded ${getDifficultyColor(enigma.difficulty)}`}>
                {enigma.difficulty}
              </span>
            </div>
            <div className="flex items-center gap-3">
              {countdown !== null && (
                <span className="text-sm text-muted-foreground">
                  Novo enigma em {countdown}s
                </span>
              )}
              <Button 
                onClick={handleNewEnigma}
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Novo Enigma
              </Button>
            </div>
          </div>

          {/* Question */}
          <div className="mb-10">
            <h3 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">O Enigma</h3>
            <p className="font-serif text-2xl md:text-3xl leading-relaxed text-foreground italic">
              &ldquo;{enigma.question}&rdquo;
            </p>
          </div>

          {/* Hints section */}
          <div className="mb-10">
            <h3 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Pistas</h3>
            <div className="grid gap-3">
              {enigma.hints.map((hint, index) => (
                <div key={index} className="relative">
                  {revealedHints.includes(index) ? (
                    <div className="flex items-start gap-3 p-4 bg-secondary/50 rounded-lg border border-border animate-in fade-in duration-500">
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-primary/20 text-primary text-sm">
                        {index + 1}
                      </span>
                      <p className="text-foreground">{hint}</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => revealHint(index)}
                      className="w-full flex items-center gap-3 p-4 bg-secondary/30 rounded-lg border border-border hover:bg-secondary/50 hover:border-primary/30 transition-all group"
                    >
                      <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-muted text-muted-foreground text-sm group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground group-hover:text-foreground transition-colors">
                        Clique para revelar a pista {index + 1}
                      </span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Answer section */}
          <div>
            <h3 className="text-xs tracking-widest uppercase text-muted-foreground mb-4">A Resposta</h3>
            {showAnswer ? (
              <div className="p-6 bg-primary/10 rounded-lg border border-primary/30 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-sm text-primary tracking-widest uppercase">Revelado</span>
                  </div>
                  {countdown !== null && (
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary transition-all duration-1000 ease-linear"
                          style={{ width: `${(countdown / 30) * 100}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground w-8">{countdown}s</span>
                    </div>
                  )}
                </div>
                <p className="font-serif text-2xl md:text-3xl text-primary">
                  {enigma.answer}
                </p>
              </div>
            ) : (
              <Button
                onClick={() => setShowAnswer(true)}
                variant="outline"
                className="w-full py-6 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Revelar Resposta
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
