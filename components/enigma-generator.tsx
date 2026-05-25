"use client"

import { useState } from "react"
import type { Enigma } from "@/app/page"
import { Button } from "@/components/ui/button"

const ENIGMAS_DATABASE: Enigma[] = [
  // O Hotel e sua Natureza
  {
    question: "Não sou construção de pedra e madeira, mas algo mais antigo. Respiro através de corredores vazios e me alimento de segredos enterrados. Quanto mais você nega sua culpa, mais forte me torno. O que sou eu?",
    hints: ["Uma entidade maligna", "Parece um edifício, mas é vivo", "Alimenta-se de emoções humanas negativas"],
    answer: "O Hotel Overlook",
    category: "O Hotel",
    difficulty: "fácil"
  },
  {
    question: "Décadas de atrocidades me nutriram. Hóspedes ricos esconderam seus pecados em meus quartos. Assassinos, ladrões e mentirosos — todos deixaram algo para trás. O que exatamente eu absorvo?",
    hints: ["Não é algo físico", "Relacionado a emoções negativas", "A energia de atos terríveis"],
    answer: "A energia das atrocidades / Culpa e sofrimento",
    category: "O Hotel",
    difficulty: "médio"
  },
  {
    question: "Envio convites que parecem coincidências. Atraio aqueles que carregam fardos pesados em suas consciências. Não é acaso — é fome. Que tipo de pessoas eu busco?",
    hints: ["Pessoas com passado problemático", "Carregam peso emocional", "Cometeram erros graves"],
    answer: "Investigadores com crimes ou erros em seus Antecedentes",
    category: "O Hotel",
    difficulty: "médio"
  },
  
  // A Mecânica da Culpa
  {
    question: "Todo investigador que entra carrega algo em comum. Um momento em que tudo deu errado. Uma decisão que custou uma vida, uma liberdade, ou uma fortuna. Que elemento narrativo obrigatório é este?",
    hints: ["Está no background do personagem", "Envolve uma falha ou erro", "Resulta em tragédia"],
    answer: "Uma falha crítica ou erro grave no passado",
    category: "Mecânica da Culpa",
    difficulty: "fácil"
  },
  {
    question: "Isis era brilhante, mas arrogante. Acusou um inocente que morreu na prisão. Os crimes reais recomeçaram depois. O que ela perdeu além de sua carreira?",
    hints: ["Algo intangível mas vital", "O hotel se alimenta disso", "Relacionado à mente"],
    answer: "Sua estabilidade emocional e Sanidade",
    category: "Mecânica da Culpa",
    difficulty: "médio"
  },
  {
    question: "O hotel sabe o que você fez. Ele usa seus segredos como armas. Cada lembrança dolorosa exige um teste. Que atributo do sistema está constantemente em risco?",
    hints: ["Um atributo do Chamado de Cthulhu", "Diminui com trauma", "Chegar a zero é fatal"],
    answer: "Sanidade / Pontos de Sanidade",
    category: "Mecânica da Culpa",
    difficulty: "fácil"
  },
  
  // O Destino das Vítimas
  {
    question: "Quando a última gota de razão se esvai, você não morre — algo pior acontece. Deixa de ser humano. Torna-se parte de algo maior e mais terrível. Qual é o destino de quem perde toda a Sanidade no Overlook?",
    hints: ["Não é a morte física", "Relacionado ao hotel", "Uma transformação"],
    answer: "Tornar-se parte do hotel / Ser absorvido pelo hotel",
    category: "Destino das Vítimas",
    difficulty: "médio"
  },
  {
    question: "Os corredores estão cheios de rostos familiares — mas não são mais pessoas. São ecos presos, servindo a uma vontade antiga. Como são chamados aqueles que sucumbiram ao hotel?",
    hints: ["Eram hóspedes anteriores", "Perderam sua humanidade", "Servem ao hotel agora"],
    answer: "Manifestações / Espíritos presos / Parte do hotel",
    category: "Destino das Vítimas",
    difficulty: "difícil"
  },
  
  // Horror Cósmico e Mythos
  {
    question: "Este jogo utiliza um sistema clássico de horror investigativo. Investigadores confrontam mistérios e o terror do cosmos indiferente. Que sistema de RPG é a base?",
    hints: ["Criado por Sandy Petersen", "Baseado em obras de H.P. Lovecraft", "Usa dados percentuais"],
    answer: "Chamado de Cthulhu / Call of Cthulhu",
    category: "Sistema",
    difficulty: "fácil"
  },
  {
    question: "O hotel opera como as forças que corrompem a humanidade no Mythos. Não é um ser dos Mitos em si, mas imita seu funcionamento. Que tipo de força ele representa?",
    hints: ["Relacionado ao Mythos de Lovecraft", "Corrompe e destrói", "Força sobrenatural"],
    answer: "Forças corrompedoras do Mythos",
    category: "Horror Cósmico",
    difficulty: "difícil"
  },
  {
    question: "O Guardião do Conhecimento Arcano não é apenas um narrador. Ele controla algo vivo e malévolo. Que papel especial o Guardião assume nesta aventura?",
    hints: ["Controla o antagonista", "Não é um monstro tradicional", "É o próprio cenário"],
    answer: "Controlar o Hotel Overlook como antagonista",
    category: "Sistema",
    difficulty: "médio"
  },
  
  // Sobrevivência
  {
    question: "No Overlook, sobreviver não é apenas manter seu corpo intacto. Há uma batalha invisível acontecendo. Dois tipos de sobrevivência são necessários. Quais são?",
    hints: ["Uma é óbvia, a outra é mental", "O hotel ataca ambas", "Psicológica e..."],
    answer: "Sobrevivência psicológica e física",
    category: "Sobrevivência",
    difficulty: "fácil"
  },
  {
    question: "Para resistir às visões torturantes e às memórias forçadas à superfície, os investigadores devem fazer algo constantemente. Que tipo de testes o hotel exige?",
    hints: ["Testes de dado", "Relacionados à resistência mental", "E outros atributos"],
    answer: "Testes de Sanidade e atributos",
    category: "Sobrevivência",
    difficulty: "médio"
  },
  {
    question: "O hotel tem um método. Descobre seus segredos mais profundos. Usa-os contra você. Força você a reviver seus piores momentos. Que técnica de tortura psicológica ele emprega?",
    hints: ["Usa informações pessoais", "Faz você confrontar o passado", "Manipulação emocional"],
    answer: "Usar culpa e segredos para torturar",
    category: "Horror Cósmico",
    difficulty: "difícil"
  },
  
  // Investigação
  {
    question: "Os personagens não são guerreiros ou magos. São pessoas comuns enfrentando o impossível. Que tipo de protagonistas o sistema de Chamado de Cthulhu utiliza?",
    hints: ["Um termo específico do sistema", "Pessoas que buscam respostas", "Confrontam mistérios"],
    answer: "Investigadores",
    category: "Sistema",
    difficulty: "fácil"
  },
  {
    question: "A narrativa gira em torno de confrontar o desconhecido. Três elementos principais definem a experiência: mistérios, segredos e algo mais terrível. Qual é o terceiro elemento?",
    hints: ["Relacionado a Lovecraft", "Algo além da compreensão", "Terror do cosmos"],
    answer: "Horror cósmico",
    category: "Horror Cósmico",
    difficulty: "médio"
  }
]

interface EnigmaGeneratorProps {
  onGenerate: (enigma: Enigma) => void
  isGenerating: boolean
  setIsGenerating: (value: boolean) => void
}

export function EnigmaGenerator({ onGenerate, isGenerating, setIsGenerating }: EnigmaGeneratorProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("todos")
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("todos")

  const categories = [
    "todos", 
    "O Hotel", 
    "Mecânica da Culpa", 
    "Destino das Vítimas", 
    "Sistema", 
    "Horror Cósmico", 
    "Sobrevivência"
  ]
  const difficulties = ["todos", "fácil", "médio", "difícil"]

  const generateEnigma = () => {
    setIsGenerating(true)
    
    let filteredEnigmas = ENIGMAS_DATABASE
    
    if (selectedCategory !== "todos") {
      filteredEnigmas = filteredEnigmas.filter(e => e.category === selectedCategory)
    }
    
    if (selectedDifficulty !== "todos") {
      filteredEnigmas = filteredEnigmas.filter(e => e.difficulty === selectedDifficulty)
    }

    setTimeout(() => {
      if (filteredEnigmas.length > 0) {
        const randomIndex = Math.floor(Math.random() * filteredEnigmas.length)
        onGenerate(filteredEnigmas[randomIndex])
      } else {
        const randomIndex = Math.floor(Math.random() * ENIGMAS_DATABASE.length)
        onGenerate(ENIGMAS_DATABASE[randomIndex])
      }
      setIsGenerating(false)
    }, 2000)
  }

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
            Invoque um Enigma
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            O hotel murmura seus segredos para aqueles corajosos — ou tolos — 
            o suficiente para ouvir. Escolha sua categoria e prepare sua mente.
          </p>
        </div>

        {/* Filters */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {/* Category selector */}
          <div className="space-y-3">
            <label className="block text-sm tracking-widest uppercase text-muted-foreground">
              Categoria
            </label>
            <div className="relative">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full appearance-none bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat} className="bg-card">
                    {cat === "todos" ? "Todas as Categorias" : cat}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Difficulty selector */}
          <div className="space-y-3">
            <label className="block text-sm tracking-widest uppercase text-muted-foreground">
              Dificuldade
            </label>
            <div className="relative">
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full appearance-none bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
              >
                {difficulties.map((diff) => (
                  <option key={diff} value={diff} className="bg-card">
                    {diff === "todos" ? "Todas as Dificuldades" : diff.charAt(0).toUpperCase() + diff.slice(1)}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Sanity warning */}
        <div className="mb-8 p-4 border border-destructive/30 bg-destructive/5 rounded-lg text-center">
          <p className="text-sm text-destructive/80">
            Cada enigma invocado pode despertar memórias. Proceda com cautela.
          </p>
        </div>

        {/* Generate button */}
        <div className="text-center">
          <Button
            onClick={generateEnigma}
            disabled={isGenerating}
            className="relative px-12 py-6 text-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 disabled:opacity-50"
          >
            {isGenerating ? (
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                O hotel sussurra...
              </span>
            ) : (
              <span className="flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                Invocar Enigma
              </span>
            )}
          </Button>
        </div>
      </div>
    </section>
  )
}
