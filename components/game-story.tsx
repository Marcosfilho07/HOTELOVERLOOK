"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { 
  Globe, 
  Eye, 
  Users, 
  Search, 
  Brain, 
  BookOpen, 
  Skull, 
  Heart,
  AlertTriangle,
  Hotel,
  ChevronDown,
  ChevronUp
} from "lucide-react"

interface StorySection {
  id: string
  icon: React.ReactNode
  title: string
  subtitle: string
  content: React.ReactNode
}

export function GameStory() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["premissa"])

  const toggleSection = (id: string) => {
    setExpandedSections(prev => 
      prev.includes(id) 
        ? prev.filter(s => s !== id)
        : [...prev, id]
    )
  }

  const sections: StorySection[] = [
    {
      id: "premissa",
      icon: <Globe className="w-6 h-6" />,
      title: "A Premissa Inicial",
      subtitle: "O Universo do Horror Cósmico",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Diferente de outros jogos, <span className="text-primary font-semibold">Chamado de Cthulhu</span> não 
            possui um enredo fixo e linear. O livro estabelece uma <span className="text-foreground">mitologia de fundo 
            (os Mythos de Cthulhu)</span> baseada na literatura de H.P. Lovecraft, sobre a qual todas as histórias 
            e mistérios são construídos.
          </p>
          
          <div className="grid gap-4 mt-6">
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <Eye className="w-4 h-4" />
                A Ilha de Ignorância
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A humanidade vive em uma &quot;ilha tranquila de ignorância&quot;. O mundo comum e as leis 
                da ciência são apenas uma superfície frágil.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <Skull className="w-4 h-4" />
                A Existência dos Antigos
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Escondidos na escuridão do espaço, no fundo dos oceanos ou em locais esquecidos da Terra, 
                habitam deuses cósmicos e entidades alienígenas colossais (como o próprio Cthulhu). 
                Eles são completamente indiferentes à humanidade.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-destructive/30 rounded-lg">
              <h4 className="font-serif text-lg text-destructive mb-2 flex items-center gap-2">
                <Brain className="w-4 h-4" />
                A Revelação Enlouquecedora
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Se os seres humanos algum dia juntarem todas as peças do conhecimento científico e histórico 
                e descobrirem a verdade sobre essas forças e a nossa total insignificância no universo, 
                a mente humana não aguentará. A revelação fará a sociedade enlouquecer ou fugir da luz 
                em busca de segurança.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "inicio",
      icon: <Users className="w-6 h-6" />,
      title: "O Início da Trama",
      subtitle: "O Chamado para a Investigação",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            A história de cada partida começa quando pessoas comuns — chamadas de <span className="text-primary font-semibold">Investigadores</span> — 
            cruzam acidentalmente a linha da normalidade. Eles podem ser detetives, médicos, jornalistas, 
            professores ou ocultistas.
          </p>
          
          <div className="grid md:grid-cols-2 gap-4 mt-6">
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                O Despertar do Mistério
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O ponto de partida (orquestrado pelo mestre do jogo, o <em>Guardião do Conhecimento Arcano</em>) 
                envolve um evento estranho: um desaparecimento inexplicável, a descoberta de um tomo proibido, 
                um assassinato bizarro ou um rastro de criaturas que a ciência não consegue explicar.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <Users className="w-4 h-4" />
                A União do Grupo
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Movidos pela curiosidade, necessidade de sobrevivência ou através de organizações e 
                sociedades secretas, esses investigadores se unem para desvendar o mistério. 
                Eles precisam agir de forma totalmente cooperativa para sobreviver.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "desenvolvimento",
      icon: <Search className="w-6 h-6" />,
      title: "O Desenvolvimento",
      subtitle: "A Busca por Conhecimento e a Decadência Mental",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            À medida que a história avança, o jogo foca no <span className="text-foreground">procedimento 
            investigativo</span> e nas consequências de se descobrir a verdade.
          </p>
          
          <div className="space-y-4 mt-6">
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <Search className="w-4 h-4" />
                Investigação Mundana
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O grupo viaja para locais perigosos, consulta arquivos de jornais, interroga testemunhas 
                e passa horas em bibliotecas analisando diários antigos ou registros históricos.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                O Conhecimento Proibido
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Eventualmente, eles encontram pistas reais ligadas aos <em>Mythos de Cthulhu</em>. 
                Eles decifram livros arcanos esquecidos e descobrem a existência de cultos insanos 
                que tentam invocar ou servir a essas divindades cósmicas.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-destructive/30 rounded-lg">
              <h4 className="font-serif text-lg text-destructive mb-2 flex items-center gap-2">
                <Brain className="w-4 h-4" />
                O Preço da Verdade (Corrupção da Sanidade)
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Cada nova descoberta e cada encontro com o inexplicável corrói progressivamente a mente 
                do investigador. Conforme eles ganham pontos na perícia <em>Mythos de Cthulhu</em> 
                (entendendo como o universo realmente funciona), sua capacidade máxima de manter a 
                Sanidade diminui. Suas crenças e tudo o que consideravam querido no passado começam 
                a perder o sentido diante do horror cósmico.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "climax",
      icon: <Skull className="w-6 h-6" />,
      title: "O Clímax e o Desfecho",
      subtitle: "O Destino dos Investigadores",
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Os investigadores não são super-heróis ou máquinas de combate; eles são <span className="text-foreground">humanos 
            comuns</span> tentando adiar o fim do mundo usando intelecto e estratégia. O combate direto 
            contra as forças do Mythos quase sempre resulta em tragédia.
          </p>
          
          <div className="space-y-4 mt-6">
            <div className="p-4 bg-card/50 border border-green-500/30 rounded-lg">
              <h4 className="font-serif text-lg text-green-400 mb-2 flex items-center gap-2">
                <Heart className="w-4 h-4" />
                O Objetivo da Vitória
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Uma história é considerada bem-sucedida (&quot;vencer&quot;) quando os investigadores decifram 
                as pistas a tempo, sobrevivem aos perigos e conseguem sabotar o plano mestre de um 
                culto ou banir temporariamente uma ameaça sobrenatural.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-destructive/30 rounded-lg">
              <h4 className="font-serif text-lg text-destructive mb-2 flex items-center gap-2">
                <Skull className="w-4 h-4" />
                O Destino Final (Tragédia Inevitável)
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O manual enfatiza que, no longo prazo, não há um &quot;final feliz&quot; definitivo. Se o 
                investigador não morrer fisicamente em decorrência de ferimentos graves ou ataques 
                de monstros, ele eventualmente acumulará traumas, fobias e episódios de insanidade 
                temporária ou indefinida.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-primary/30 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" />
                O Sacrifício Humano
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                O destino inevitável de qualquer investigador veterano é <span className="text-destructive font-semibold">a 
                morte ou o confinamento perpétuo em um sanatório</span>. No entanto, esse sacrifício 
                individual é o que permite manter os olhos da humanidade fechados, salvando o mundo 
                da destruição por mais algum tempo.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "overlook",
      icon: <Hotel className="w-6 h-6" />,
      title: "No Hotel Overlook",
      subtitle: "A Integração ao Cenário de 1870",
      content: (
        <div className="space-y-4">
          <div className="p-6 bg-gradient-to-br from-destructive/10 to-card/50 border border-destructive/30 rounded-lg">
            <p className="text-foreground leading-relaxed text-lg font-serif italic mb-4">
              &quot;A história começa com os investigadores chegando ao Hotel Overlook, atraídos por seus 
              próprios pecados do passado...&quot;
            </p>
          </div>
          
          <p className="text-muted-foreground leading-relaxed">
            Integrando a lógica oficial do Chamado de Cthulhu ao conceito do Hotel Overlook: o hotel 
            funciona exatamente como uma <span className="text-primary font-semibold">manifestação 
            corrompedora dos Mythos</span>.
          </p>
          
          <div className="grid gap-4 mt-6">
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2">A Chegada</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Os investigadores são atraídos ao hotel por seus <span className="text-destructive">Antecedentes</span> — 
                a culpa que carregam. Cada personagem tem um pecado do passado que o hotel conhece e 
                usará contra ele.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-primary/20 rounded-lg">
              <h4 className="font-serif text-lg text-primary mb-2">A Investigação</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A jornada consistirá em investigar as atrocidades históricas do prédio, resistindo aos 
                testes de Sanidade impostos pelo Guardião, enquanto tentam descobrir o ponto fraco 
                da entidade.
              </p>
            </div>
            
            <div className="p-4 bg-card/50 border border-destructive/30 rounded-lg">
              <h4 className="font-serif text-lg text-destructive mb-2">O Destino</h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Se seus pontos de Sanidade chegarem a zero, você se tornará <span className="text-destructive font-semibold">permanentemente 
                parte da mobília espiritual do hotel</span>. Mais uma alma aprisionada nos corredores 
                eternos do Overlook.
              </p>
            </div>
          </div>
          
          <div className="mt-8 p-4 bg-background/50 border border-primary/10 rounded-lg text-center">
            <p className="text-sm text-muted-foreground italic">
              &quot;O hotel sempre esteve aqui. E sempre estará. A única questão é: você conseguirá sair?&quot;
            </p>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="py-8" id="historia">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
          A História do Jogo
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Entenda o universo do horror cósmico de Lovecraft e como ele se manifesta 
          no cenário do Hotel Overlook em 1870.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section, index) => (
          <Card 
            key={section.id}
            className="bg-card/30 border-primary/20 overflow-hidden transition-all duration-300"
          >
            <CardHeader 
              className="cursor-pointer hover:bg-card/50 transition-colors"
              onClick={() => toggleSection(section.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                    {section.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted-foreground tracking-wider">
                        CAPÍTULO {index + 1}
                      </span>
                    </div>
                    <CardTitle className="font-serif text-xl text-foreground">
                      {section.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {section.subtitle}
                    </p>
                  </div>
                </div>
                <div className="text-muted-foreground">
                  {expandedSections.includes(section.id) ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </div>
            </CardHeader>
            
            {expandedSections.includes(section.id) && (
              <CardContent className="pt-0 animate-in fade-in slide-in-from-top-2 duration-300">
                <Separator className="mb-6 bg-primary/20" />
                {section.content}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
