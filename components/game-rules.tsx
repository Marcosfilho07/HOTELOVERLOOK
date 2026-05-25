"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { 
  Dices, 
  Brain, 
  Heart, 
  Swords, 
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Target,
  Skull,
  Shield,
  Zap,
  Hotel
} from "lucide-react"

interface RuleSection {
  id: string
  title: string
  icon: React.ReactNode
  content: React.ReactNode
}

export function GameRules() {
  const [expandedSections, setExpandedSections] = useState<string[]>(["testes"])

  const toggleSection = (id: string) => {
    setExpandedSections(prev =>
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    )
  }

  const ruleSections: RuleSection[] = [
    {
      id: "testes",
      title: "1. Testes de Atributos e Perícias",
      icon: <Dices className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Para realizar qualquer ação difícil (como investigar um documento, arrombar uma porta ou usar primeiros socorros), 
            você rola o <strong className="text-primary">D100</strong> (dois dados de dez lados: um para dezenas, outro para unidades).
          </p>
          
          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3 flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" />
              Sucesso no Teste
            </h4>
            <p className="text-muted-foreground mb-4">
              Você passa no teste se o resultado do dado for <strong className="text-green-400">igual ou menor</strong> ao 
              valor que você possui na sua ficha para aquela perícia ou atributo.
            </p>
          </div>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">Níveis de Sucesso</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-background/30 rounded border-l-4 border-muted-foreground">
                <span className="font-mono text-sm bg-muted-foreground/20 px-2 py-1 rounded">Regular</span>
                <span className="text-muted-foreground">Igual ou menor que o valor total da perícia.</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-background/30 rounded border-l-4 border-blue-500">
                <span className="font-mono text-sm bg-blue-500/20 px-2 py-1 rounded text-blue-400">Bom/Sólido</span>
                <span className="text-muted-foreground">Igual ou menor que <strong>metade (1/2)</strong> do valor.</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-background/30 rounded border-l-4 border-purple-500">
                <span className="font-mono text-sm bg-purple-500/20 px-2 py-1 rounded text-purple-400">Extremo</span>
                <span className="text-muted-foreground">Igual ou menor que <strong>um quinto (1/5)</strong> do valor.</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-background/30 rounded border-l-4 border-primary">
                <span className="font-mono text-sm bg-primary/20 px-2 py-1 rounded text-primary">Crítico</span>
                <span className="text-muted-foreground">Resultado igual a <strong>01</strong>. Sempre um sucesso absoluto.</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-background/30 rounded border-l-4 border-destructive">
                <span className="font-mono text-sm bg-destructive/20 px-2 py-1 rounded text-destructive">Desastre</span>
                <span className="text-muted-foreground">Resultado <strong>96-100</strong>. Algo dá terrivelmente errado.</span>
              </div>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
            <p className="text-sm text-primary italic">
              Exemplo: Se você tem Investigar 60%, um resultado de 60 ou menos é Regular, 
              30 ou menos é Bom, 12 ou menos é Extremo, e 01 é Crítico.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "forcar",
      title: "2. Forçando Testes",
      icon: <Zap className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Se você falhar num teste de perícia, você pode pedir ao Guardião para <strong className="text-primary">Forçar o Teste</strong>.
          </p>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">Como Funciona</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Você deve <strong>justificar narrativamente</strong> o que o seu personagem está fazendo de diferente para se esforçar mais.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                Exemplos: usar uma ferramenta mais pesada, concentrar-se por mais tempo, tentar uma abordagem diferente.
              </li>
            </ul>
          </div>

          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <h4 className="font-serif text-lg text-destructive mb-3 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              O Perigo
            </h4>
            <p className="text-muted-foreground">
              Se falhar num teste forçado, o Guardião aplicará uma <strong className="text-destructive">consequência severa</strong> ou 
              um <strong className="text-destructive">desastre terrível</strong>.
            </p>
          </div>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Restrições Importantes
            </h4>
            <p className="text-destructive font-medium">
              NUNCA se podem forçar testes de Combate ou testes de Sanidade.
            </p>
          </div>
        </div>
      )
    },
    {
      id: "sanidade",
      title: "3. Sanidade e Insanidade",
      icon: <Brain className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <p className="text-lg text-center text-destructive font-serif">
              &quot;É o coração do jogo e a regra mais importante no cenário do Hotel Overlook.&quot;
            </p>
          </div>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">O Teste de Sanidade</h4>
            <p className="text-muted-foreground mb-3">
              Sempre que um investigador vê um monstro, descobre um cadáver horroroso ou vivencia um trauma do passado, 
              ele faz um teste com base nos seus pontos de Sanidade atuais.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded">
                <span className="font-medium text-green-400">Se passar:</span>
                <p className="text-sm text-muted-foreground mt-1">Perde pouca ou nenhuma Sanidade.</p>
              </div>
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded">
                <span className="font-medium text-destructive">Se falhar:</span>
                <p className="text-sm text-muted-foreground mt-1">Perde uma quantidade significativa (ex: 1D6 ou 1D20 pontos).</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="bg-card/50 border border-yellow-500/30 rounded-lg p-4">
              <h4 className="font-serif text-lg text-yellow-400 mb-2 flex items-center gap-2">
                <Skull className="w-5 h-5" />
                Insanidade Temporária
              </h4>
              <p className="text-muted-foreground">
                Se perder <strong>5 ou mais pontos de Sanidade de uma só vez</strong> e falhar num teste de Ideia, 
                o personagem entra em Insanidade Temporária (ganha fobias, manias ou surtos que duram algumas horas).
              </p>
            </div>

            <div className="bg-card/50 border border-orange-500/30 rounded-lg p-4">
              <h4 className="font-serif text-lg text-orange-400 mb-2 flex items-center gap-2">
                <Skull className="w-5 h-5" />
                Insanidade Indefinida
              </h4>
              <p className="text-muted-foreground">
                Se perder <strong>um quinto (1/5) da Sanidade total num único dia</strong>, 
                o personagem fica indefinidamente insano (precisa de internamento ou tratamento a longo prazo).
              </p>
            </div>

            <div className="bg-destructive/20 border border-destructive/50 rounded-lg p-4">
              <h4 className="font-serif text-lg text-destructive mb-2 flex items-center gap-2">
                <Skull className="w-5 h-5" />
                Insanidade Permanente
              </h4>
              <p className="text-muted-foreground">
                Se os pontos de Sanidade chegarem a <strong className="text-destructive">0 (zero)</strong>, 
                o personagem enlouquece de forma irreversível e torna-se um NPC controlado pelo mestre.
              </p>
              <p className="text-destructive font-medium mt-2 italic">
                No Hotel Overlook: ele passa a fazer parte da mobília ou do staff fantasma do hotel.
              </p>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "saude",
      title: "4. Saúde, Ferimentos e Cura",
      icon: <Heart className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            Os pontos de vida (PV) medem a integridade física do investigador.
          </p>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">Estados de Ferimento</h4>
            
            <div className="space-y-3">
              <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded">
                <span className="font-medium text-orange-400">Lesão Grave</span>
                <p className="text-sm text-muted-foreground mt-1">
                  Perder <strong>metade (1/2) ou mais dos PV máximos de uma só vez</strong>. O personagem cai no chão.
                </p>
              </div>
              
              <div className="p-3 bg-destructive/10 border border-destructive/30 rounded">
                <span className="font-medium text-destructive">Morrendo</span>
                <p className="text-sm text-muted-foreground mt-1">
                  PV chegam a 0 com Lesão Grave. Morrerá no final de cada rodada a menos que receba 
                  <strong> Primeiros Socorros</strong> bem-sucedidos.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card/50 border border-green-500/30 rounded-lg p-4">
            <h4 className="font-serif text-lg text-green-400 mb-3">Cura</h4>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-2 bg-background/30 rounded">
                <span className="font-mono text-sm bg-green-500/20 px-2 py-1 rounded text-green-400">Primeiros Socorros</span>
                <span className="text-muted-foreground">Recupera imediatamente <strong>1 PV</strong></span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-background/30 rounded">
                <span className="font-mono text-sm bg-green-500/20 px-2 py-1 rounded text-green-400">Medicina</span>
                <span className="text-muted-foreground">Recupera <strong>1D3 PVs</strong></span>
              </div>
              <div className="flex items-center gap-3 p-2 bg-background/30 rounded">
                <span className="font-mono text-sm bg-green-500/20 px-2 py-1 rounded text-green-400">Descanso Natural</span>
                <span className="text-muted-foreground">Recupera <strong>1 PV por dia</strong> (mais sob cuidados médicos)</span>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      id: "combate",
      title: "5. Combate",
      icon: <Swords className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-4">
            <p className="text-muted-foreground">
              O combate é <strong className="text-destructive">dinâmico e muito perigoso</strong>. 
              Os investigadores raramente aguentam muitos tiros ou ataques de criaturas.
            </p>
          </div>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">Iniciativa</h4>
            <p className="text-muted-foreground">
              Determinada pelo atributo <strong className="text-primary">DES (Destreza)</strong>. 
              Quem tem maior Destreza age primeiro.
            </p>
          </div>

          <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
            <h4 className="font-serif text-lg text-foreground mb-3">Atacar e Defender (Corpo a Corpo)</h4>
            <p className="text-muted-foreground mb-3">
              Quando ataca em combate corporal, o alvo pode escolher:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded">
                <span className="font-medium text-blue-400">Esquivar</span>
                <p className="text-sm text-muted-foreground mt-1">
                  Se vencer o teste, não sofre dano.
                </p>
              </div>
              <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded">
                <span className="font-medium text-orange-400">Contra-atacar</span>
                <p className="text-sm text-muted-foreground mt-1">
                  Se vencer o teste, é o alvo que causa dano ao atacante.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card/50 border border-destructive/30 rounded-lg p-4">
            <h4 className="font-serif text-lg text-destructive mb-3">Armas de Fogo</h4>
            <p className="text-muted-foreground">
              <strong>Não podem ser contra-atacadas ou esquivadas</strong> a curto alcance 
              (a menos que o alvo já esteja perto de uma cobertura).
            </p>
          </div>
        </div>
      )
    },
    {
      id: "hotel",
      title: "6. No Hotel Overlook",
      icon: <Hotel className="w-6 h-6" />,
      content: (
        <div className="space-y-4">
          <p className="text-muted-foreground">
            As regras do Chamado de Cthulhu encaixam perfeitamente no cenário do Hotel Overlook:
          </p>

          <div className="space-y-3">
            <div className="bg-card/50 border border-primary/20 rounded-lg p-4">
              <h4 className="font-serif text-lg text-primary mb-2">Investigação</h4>
              <p className="text-muted-foreground">
                Os jogadores usam as perícias da ficha (como <em>Psicologia</em>, <em>Encontrar</em> ou <em>Ocultismo</em>) 
                para perceberem que o hotel é uma entidade viva.
              </p>
            </div>

            <div className="bg-card/50 border border-destructive/20 rounded-lg p-4">
              <h4 className="font-serif text-lg text-destructive mb-2">A Culpa</h4>
              <p className="text-muted-foreground">
                Sempre que o hotel usar os pecados do passado (Antecedentes) contra os jogadores, 
                o mestre exigirá <strong className="text-destructive">Testes de Sanidade</strong>.
              </p>
            </div>

            <div className="bg-card/50 border border-yellow-500/20 rounded-lg p-4">
              <h4 className="font-serif text-lg text-yellow-400 mb-2">Violência não é a Solução</h4>
              <p className="text-muted-foreground">
                Se os jogadores tentarem resolver tudo à força com tiroteios (Combate), 
                as regras de dano punitivo do jogo farão com que eles <strong>morram rapidamente</strong>, 
                forçando-os a usar a inteligência para encontrar o ponto fraco do hotel.
              </p>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 mt-6">
            <p className="text-center text-primary italic font-serif">
              &quot;O objetivo do sistema não é transformar os jogadores em heróis de ação, 
              mas sim em humanos comuns tentando sobreviver e desvendar mistérios sem perder a sanidade.&quot;
            </p>
          </div>
        </div>
      )
    }
  ]

  return (
    <div className="py-8" id="regras">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
          Regras do Sistema
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          O Chamado de Cthulhu utiliza o sistema D100. Conheça as regras principais 
          para sobreviver aos horrores do Hotel Overlook.
        </p>
      </div>

      {/* Quick reference card */}
      <Card className="bg-card/50 border-primary/20 mb-8">
        <CardHeader>
          <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
            <Dices className="w-5 h-5" />
            Referência Rápida - Níveis de Sucesso
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-primary/20">
                  <th className="text-left py-2 px-3 text-muted-foreground">Nível</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Resultado</th>
                  <th className="text-left py-2 px-3 text-muted-foreground">Exemplo (Perícia 60%)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2 px-3 text-destructive font-medium">Desastre</td>
                  <td className="py-2 px-3 text-muted-foreground">96-100</td>
                  <td className="py-2 px-3 text-muted-foreground">96, 97, 98, 99, 100</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 px-3 text-muted-foreground font-medium">Falha</td>
                  <td className="py-2 px-3 text-muted-foreground">{"> Perícia"}</td>
                  <td className="py-2 px-3 text-muted-foreground">61-95</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 px-3 text-foreground font-medium">Regular</td>
                  <td className="py-2 px-3 text-muted-foreground">{"≤ Perícia"}</td>
                  <td className="py-2 px-3 text-muted-foreground">31-60</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 px-3 text-blue-400 font-medium">Bom/Sólido</td>
                  <td className="py-2 px-3 text-muted-foreground">{"≤ 1/2 Perícia"}</td>
                  <td className="py-2 px-3 text-muted-foreground">13-30</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2 px-3 text-purple-400 font-medium">Extremo</td>
                  <td className="py-2 px-3 text-muted-foreground">{"≤ 1/5 Perícia"}</td>
                  <td className="py-2 px-3 text-muted-foreground">02-12</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 text-primary font-medium">Crítico</td>
                  <td className="py-2 px-3 text-muted-foreground">01</td>
                  <td className="py-2 px-3 text-muted-foreground">01</td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Rule sections */}
      <div className="space-y-4">
        {ruleSections.map((section) => (
          <Card 
            key={section.id} 
            className="bg-card/50 border-primary/20 overflow-hidden"
          >
            <CardHeader 
              className="cursor-pointer hover:bg-primary/5 transition-colors"
              onClick={() => toggleSection(section.id)}
            >
              <CardTitle className="font-serif text-xl flex items-center justify-between">
                <span className="flex items-center gap-3 text-foreground">
                  <span className="text-primary">{section.icon}</span>
                  {section.title}
                </span>
                {expandedSections.includes(section.id) ? (
                  <ChevronUp className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-muted-foreground" />
                )}
              </CardTitle>
            </CardHeader>
            {expandedSections.includes(section.id) && (
              <CardContent className="pt-0 animate-in fade-in slide-in-from-top-2 duration-200">
                {section.content}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
