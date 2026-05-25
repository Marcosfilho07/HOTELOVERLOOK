"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { EnigmaGenerator } from "@/components/enigma-generator"
import { EnigmaDisplay } from "@/components/enigma-display"
import { CharacterSheet } from "@/components/character-sheet"
import { GameStory } from "@/components/game-story"
import { GameRules } from "@/components/game-rules"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skull, User, HelpCircle, BookOpen, Dices } from "lucide-react"

export interface Enigma {
  question: string
  hints: string[]
  answer: string
  category: string
  difficulty: "fácil" | "médio" | "difícil"
}

export default function Home() {
  const [currentEnigma, setCurrentEnigma] = useState<Enigma | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  const handleResetEnigma = () => {
    setCurrentEnigma(null)
  }

  return (
    <main className="min-h-screen ornament">
      <HeroSection />
      
      <section className="py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Tabs defaultValue="historia" className="w-full">
            <TabsList className="w-full h-auto bg-card/50 border border-primary/20 p-2 gap-2 mb-8 flex-wrap">
              <TabsTrigger 
                value="historia" 
                className="flex-1 py-3 text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <BookOpen className="w-5 h-5 mr-2" />
                História
              </TabsTrigger>
              <TabsTrigger 
                value="regras" 
                className="flex-1 py-3 text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <Dices className="w-5 h-5 mr-2" />
                Regras
              </TabsTrigger>
              <TabsTrigger 
                value="enigmas" 
                className="flex-1 py-3 text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <HelpCircle className="w-5 h-5 mr-2" />
                Enigmas
              </TabsTrigger>
              <TabsTrigger 
                value="ficha" 
                className="flex-1 py-3 text-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <User className="w-5 h-5 mr-2" />
                Ficha
              </TabsTrigger>
            </TabsList>

            <TabsContent value="historia" className="mt-0">
              <GameStory />
            </TabsContent>

            <TabsContent value="regras" className="mt-0">
              <GameRules />
            </TabsContent>

            <TabsContent value="enigmas" className="mt-0">
              <EnigmaGenerator 
                onGenerate={setCurrentEnigma} 
                isGenerating={isGenerating}
                setIsGenerating={setIsGenerating}
              />
              {currentEnigma && (
                <EnigmaDisplay enigma={currentEnigma} onReset={handleResetEnigma} />
              )}
            </TabsContent>

            <TabsContent value="ficha" className="mt-0">
              <CharacterSheet />
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </main>
  )
}
