"use client"

import { useState, useEffect, useCallback } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { Progress } from "@/components/ui/progress"
import { 
  User, 
  Brain, 
  Heart, 
  MapPin, 
  Package, 
  Skull, 
  BookOpen, 
  Ghost, 
  Coins, 
  Shield,
  Save,
  RotateCcw,
  AlertTriangle,
  Users,
  Search,
  Trash2,
  Check
} from "lucide-react"

interface CharacterData {
  // Informações Básicas
  nome: string
  jogador: string
  ocupacao: string
  idade: string
  sexo: string
  residencia: string
  naturalidade: string

  // Atributos
  forca: number
  constituicao: number
  tamanho: number
  destreza: number
  aparencia: number
  inteligencia: number
  poder: number
  educacao: number

  // Pontos Derivados
  pontosVida: number
  pontosVidaMax: number
  sanidade: number
  sanidadeMax: number
  sorte: number
  pontosMagia: number
  pontosMagiaMax: number

  // Antecedentes
  descricaoPessoal: string
  ideologiaCrenca: string
  pessoasSignificativas: string
  locaisImportantes: string
  pertencesQueridos: string
  caracteristicas: string

  // Condições
  ferimentosCicatrizes: string
  fobiasManias: string
  tomosArcanosFeticoArtefatos: string
  encontrosEntidades: string

  // Dinheiro e Recursos
  nivelGastos: string
  dinheiro: string
  patrimonio: string

  // Equipamento
  equipamentoPertences: string

  // A Culpa (mecânica especial do jogo)
  culpaAntecedente: string
}

const initialCharacter: CharacterData = {
  nome: "",
  jogador: "",
  ocupacao: "",
  idade: "",
  sexo: "",
  residencia: "",
  naturalidade: "",
  forca: 50,
  constituicao: 50,
  tamanho: 50,
  destreza: 50,
  aparencia: 50,
  inteligencia: 50,
  poder: 50,
  educacao: 50,
  pontosVida: 10,
  pontosVidaMax: 10,
  sanidade: 50,
  sanidadeMax: 99,
  sorte: 50,
  pontosMagia: 10,
  pontosMagiaMax: 10,
  descricaoPessoal: "",
  ideologiaCrenca: "",
  pessoasSignificativas: "",
  locaisImportantes: "",
  pertencesQueridos: "",
  caracteristicas: "",
  ferimentosCicatrizes: "",
  fobiasManias: "",
  tomosArcanosFeticoArtefatos: "",
  encontrosEntidades: "",
  nivelGastos: "",
  dinheiro: "",
  patrimonio: "",
  equipamentoPertences: "",
  culpaAntecedente: "",
}

const STORAGE_KEY = "overlook-characters"

interface StoredCharacters {
  [playerName: string]: CharacterData
}

export function CharacterSheet() {
  const [character, setCharacter] = useState<CharacterData>(initialCharacter)
  const [saved, setSaved] = useState(false)
  const [savedPlayers, setSavedPlayers] = useState<string[]>([])
  const [showPlayerList, setShowPlayerList] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [autoLoaded, setAutoLoaded] = useState(false)

  // Load list of saved players on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const characters: StoredCharacters = JSON.parse(stored)
      setSavedPlayers(Object.keys(characters))
    }
  }, [])

  // Auto-load character when player name changes
  const handlePlayerNameChange = useCallback((value: string) => {
    setCharacter(prev => ({ ...prev, jogador: value }))
    setSaved(false)
    setAutoLoaded(false)

    if (value.trim().length >= 2) {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const characters: StoredCharacters = JSON.parse(stored)
        const normalizedInput = value.trim().toLowerCase()
        
        // Find exact or partial match
        const matchedPlayer = Object.keys(characters).find(
          name => name.toLowerCase() === normalizedInput
        )
        
        if (matchedPlayer) {
          setCharacter(characters[matchedPlayer])
          setAutoLoaded(true)
          setTimeout(() => setAutoLoaded(false), 3000)
        }
      }
    }
  }, [])

  const updateField = (field: keyof CharacterData, value: string | number) => {
    if (field === "jogador") {
      handlePlayerNameChange(value as string)
    } else {
      setCharacter(prev => ({ ...prev, [field]: value }))
      setSaved(false)
    }
  }

  const handleSave = () => {
    if (!character.jogador.trim()) {
      alert("Por favor, insira o nome do jogador antes de salvar.")
      return
    }

    const stored = localStorage.getItem(STORAGE_KEY)
    const characters: StoredCharacters = stored ? JSON.parse(stored) : {}
    
    characters[character.jogador.trim()] = character
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters))
    
    setSavedPlayers(Object.keys(characters))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleReset = () => {
    setCharacter(initialCharacter)
    setAutoLoaded(false)
  }

  const handleLoadPlayer = (playerName: string) => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const characters: StoredCharacters = JSON.parse(stored)
      if (characters[playerName]) {
        setCharacter(characters[playerName])
        setShowPlayerList(false)
        setAutoLoaded(true)
        setTimeout(() => setAutoLoaded(false), 3000)
      }
    }
  }

  const handleDeletePlayer = (playerName: string, e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm(`Tem certeza que deseja excluir a ficha de "${playerName}"?`)) {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const characters: StoredCharacters = JSON.parse(stored)
        delete characters[playerName]
        localStorage.setItem(STORAGE_KEY, JSON.stringify(characters))
        setSavedPlayers(Object.keys(characters))
        
        if (character.jogador === playerName) {
          setCharacter(initialCharacter)
        }
      }
    }
  }

  const filteredPlayers = savedPlayers.filter(name =>
    name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Calcular movimento base
  const calcularMovimento = () => {
    if (character.destreza < character.tamanho && character.forca < character.tamanho) return 7
    if (character.destreza > character.tamanho && character.forca > character.tamanho) return 9
    return 8
  }

  return (
    <div className="py-8" id="ficha">
      <div className="text-center mb-12">
        <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">
          Ficha do Investigador
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Crie seu personagem para enfrentar os horrores do Hotel Overlook. 
          Lembre-se: todos carregam uma culpa que o hotel usará contra você.
        </p>
      </div>

        <div className="flex flex-col items-center gap-4 mb-8">
          {/* Notification for auto-load */}
          {autoLoaded && (
            <div className="flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg text-green-400 animate-in fade-in slide-in-from-top-2 duration-300">
              <Check className="w-4 h-4" />
              <span className="text-sm">Ficha carregada automaticamente!</span>
            </div>
          )}

          <div className="flex flex-wrap justify-center gap-4">
            <Button 
              onClick={handleSave}
              className="bg-primary hover:bg-primary/90"
            >
              <Save className="w-4 h-4 mr-2" />
              {saved ? "Salvo!" : "Salvar Ficha"}
            </Button>
            <Button 
              onClick={() => setShowPlayerList(!showPlayerList)}
              variant="outline"
              className="border-primary/30 hover:bg-primary/10"
            >
              <Users className="w-4 h-4 mr-2" />
              Jogadores Salvos ({savedPlayers.length})
            </Button>
            <Button 
              onClick={handleReset}
              variant="ghost"
              className="text-destructive hover:text-destructive/90"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Nova Ficha
            </Button>
          </div>

          {/* Player list dropdown */}
          {showPlayerList && (
            <div className="w-full max-w-md bg-card border border-border rounded-lg p-4 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="flex items-center gap-2 mb-4">
                <Search className="w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Buscar jogador..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-background/50 border-primary/30"
                />
              </div>
              
              {filteredPlayers.length === 0 ? (
                <p className="text-center text-muted-foreground py-4">
                  {savedPlayers.length === 0 
                    ? "Nenhuma ficha salva ainda"
                    : "Nenhum jogador encontrado"}
                </p>
              ) : (
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {filteredPlayers.map(playerName => (
                    <div
                      key={playerName}
                      onClick={() => handleLoadPlayer(playerName)}
                      className="flex items-center justify-between p-3 bg-background/30 rounded-lg border border-border hover:border-primary/30 hover:bg-background/50 cursor-pointer transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <User className="w-4 h-4 text-primary" />
                        <span className="text-foreground">{playerName}</span>
                        {character.jogador === playerName && (
                          <span className="px-2 py-0.5 text-xs bg-primary/20 text-primary rounded">
                            Atual
                          </span>
                        )}
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => handleDeletePlayer(playerName, e)}
                        className="opacity-0 group-hover:opacity-100 text-destructive hover:text-destructive/90 hover:bg-destructive/10 transition-opacity"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <Tabs defaultValue="info" className="w-full">
          <TabsList className="w-full flex-wrap h-auto bg-card/50 border border-primary/20 p-2 gap-2">
            <TabsTrigger value="info" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <User className="w-4 h-4 mr-2" />
              Informações
            </TabsTrigger>
            <TabsTrigger value="atributos" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Brain className="w-4 h-4 mr-2" />
              Atributos
            </TabsTrigger>
            <TabsTrigger value="antecedentes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Heart className="w-4 h-4 mr-2" />
              Antecedentes
            </TabsTrigger>
            <TabsTrigger value="culpa" className="data-[state=active]:bg-destructive data-[state=active]:text-destructive-foreground">
              <AlertTriangle className="w-4 h-4 mr-2" />
              A Culpa
            </TabsTrigger>
            <TabsTrigger value="condicoes" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Skull className="w-4 h-4 mr-2" />
              Condições
            </TabsTrigger>
            <TabsTrigger value="equipamento" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Package className="w-4 h-4 mr-2" />
              Equipamento
            </TabsTrigger>
            <TabsTrigger value="regras" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <BookOpen className="w-4 h-4 mr-2" />
              Referências
            </TabsTrigger>
          </TabsList>

          {/* Informações Básicas */}
          <TabsContent value="info" className="mt-6">
            <Card className="bg-card/80 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <User className="w-5 h-5" />
                  Informações do Investigador
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="nome">Nome do Investigador</Label>
                    <Input 
                      id="nome"
                      value={character.nome}
                      onChange={(e) => updateField("nome", e.target.value)}
                      placeholder="Ex: Dr. Henry Armitage"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jogador">Nome do Jogador</Label>
                    <Input 
                      id="jogador"
                      value={character.jogador}
                      onChange={(e) => updateField("jogador", e.target.value)}
                      placeholder="Seu nome"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ocupacao">Ocupação</Label>
                    <Input 
                      id="ocupacao"
                      value={character.ocupacao}
                      onChange={(e) => updateField("ocupacao", e.target.value)}
                      placeholder="Ex: Médica, Detetive, Professor"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="idade">Idade</Label>
                    <Input 
                      id="idade"
                      value={character.idade}
                      onChange={(e) => updateField("idade", e.target.value)}
                      placeholder="Ex: 35"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sexo">Sexo</Label>
                    <Input 
                      id="sexo"
                      value={character.sexo}
                      onChange={(e) => updateField("sexo", e.target.value)}
                      placeholder="Ex: Masculino, Feminino"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="residencia">Residência</Label>
                    <Input 
                      id="residencia"
                      value={character.residencia}
                      onChange={(e) => updateField("residencia", e.target.value)}
                      placeholder="Ex: Boston, Massachusetts"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="naturalidade">Naturalidade</Label>
                    <Input 
                      id="naturalidade"
                      value={character.naturalidade}
                      onChange={(e) => updateField("naturalidade", e.target.value)}
                      placeholder="Ex: Arkham, Massachusetts"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Atributos */}
          <TabsContent value="atributos" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card/80 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Brain className="w-5 h-5" />
                    Atributos Principais
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: "forca", label: "Força (FOR)", icon: "💪" },
                    { key: "constituicao", label: "Constituição (CON)", icon: "❤️" },
                    { key: "tamanho", label: "Tamanho (TAM)", icon: "📏" },
                    { key: "destreza", label: "Destreza (DES)", icon: "🎯" },
                    { key: "aparencia", label: "Aparência (APA)", icon: "✨" },
                    { key: "inteligencia", label: "Inteligência (INT)", icon: "🧠" },
                    { key: "poder", label: "Poder (POD)", icon: "⚡" },
                    { key: "educacao", label: "Educação (EDU)", icon: "📚" },
                  ].map((attr) => (
                    <div key={attr.key} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Label className="text-sm">{attr.label}</Label>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">
                            Metade: {Math.floor(character[attr.key as keyof CharacterData] as number / 2)}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            1/5: {Math.floor(character[attr.key as keyof CharacterData] as number / 5)}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Input 
                          type="number"
                          value={character[attr.key as keyof CharacterData]}
                          onChange={(e) => updateField(attr.key as keyof CharacterData, parseInt(e.target.value) || 0)}
                          className="w-20 bg-background/50 border-primary/30 text-center"
                          min={0}
                          max={99}
                        />
                        <Progress 
                          value={character[attr.key as keyof CharacterData] as number} 
                          className="flex-1 h-2"
                        />
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-card/80 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Shield className="w-5 h-5" />
                    Pontos Derivados
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Pontos de Vida */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-red-500" />
                      Pontos de Vida
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        type="number"
                        value={character.pontosVida}
                        onChange={(e) => updateField("pontosVida", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <span className="text-muted-foreground">/</span>
                      <Input 
                        type="number"
                        value={character.pontosVidaMax}
                        onChange={(e) => updateField("pontosVidaMax", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <Progress 
                        value={(character.pontosVida / character.pontosVidaMax) * 100} 
                        className="flex-1 h-3 bg-red-950"
                      />
                    </div>
                  </div>

                  {/* Sanidade */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Brain className="w-4 h-4 text-purple-500" />
                      Sanidade
                      <span className="text-xs text-destructive ml-auto">
                        O hotel se alimenta disso...
                      </span>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        type="number"
                        value={character.sanidade}
                        onChange={(e) => updateField("sanidade", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <span className="text-muted-foreground">/</span>
                      <Input 
                        type="number"
                        value={character.sanidadeMax}
                        onChange={(e) => updateField("sanidadeMax", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <Progress 
                        value={(character.sanidade / character.sanidadeMax) * 100} 
                        className="flex-1 h-3 bg-purple-950"
                      />
                    </div>
                    {character.sanidade < 20 && (
                      <p className="text-xs text-destructive animate-pulse">
                        Aviso: Sanidade crítica! O hotel está próximo de absorvê-lo...
                      </p>
                    )}
                  </div>

                  {/* Sorte */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <span>🍀</span>
                      Sorte
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        type="number"
                        value={character.sorte}
                        onChange={(e) => updateField("sorte", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <Progress 
                        value={character.sorte} 
                        className="flex-1 h-3"
                      />
                    </div>
                  </div>

                  {/* Pontos de Magia */}
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <span>✨</span>
                      Pontos de Magia
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input 
                        type="number"
                        value={character.pontosMagia}
                        onChange={(e) => updateField("pontosMagia", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <span className="text-muted-foreground">/</span>
                      <Input 
                        type="number"
                        value={character.pontosMagiaMax}
                        onChange={(e) => updateField("pontosMagiaMax", parseInt(e.target.value) || 0)}
                        className="w-20 bg-background/50 border-primary/30 text-center"
                      />
                      <Progress 
                        value={(character.pontosMagia / character.pontosMagiaMax) * 100} 
                        className="flex-1 h-3 bg-blue-950"
                      />
                    </div>
                  </div>

                  <Separator className="bg-primary/20" />

                  {/* Valores Calculados */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="p-3 bg-background/30 rounded-lg border border-primary/10">
                      <span className="text-muted-foreground">Movimento:</span>
                      <span className="ml-2 font-bold text-primary">{calcularMovimento()}</span>
                    </div>
                    <div className="p-3 bg-background/30 rounded-lg border border-primary/10">
                      <span className="text-muted-foreground">Dano Bônus:</span>
                      <span className="ml-2 font-bold text-primary">
                        {character.forca + character.tamanho < 65 ? "-2" : 
                         character.forca + character.tamanho < 85 ? "-1" :
                         character.forca + character.tamanho < 125 ? "0" :
                         character.forca + character.tamanho < 165 ? "+1d4" : "+1d6"}
                      </span>
                    </div>
                    <div className="p-3 bg-background/30 rounded-lg border border-primary/10">
                      <span className="text-muted-foreground">Corpo:</span>
                      <span className="ml-2 font-bold text-primary">
                        {character.forca + character.tamanho < 65 ? "-2" : 
                         character.forca + character.tamanho < 85 ? "-1" :
                         character.forca + character.tamanho < 125 ? "0" :
                         character.forca + character.tamanho < 165 ? "1" : "2"}
                      </span>
                    </div>
                    <div className="p-3 bg-background/30 rounded-lg border border-primary/10">
                      <span className="text-muted-foreground">Limiar Lesão:</span>
                      <span className="ml-2 font-bold text-primary">{Math.floor(character.pontosVidaMax / 2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Antecedentes */}
          <TabsContent value="antecedentes" className="mt-6">
            <Card className="bg-card/80 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Heart className="w-5 h-5" />
                  Antecedentes do Investigador
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="descricaoPessoal">Descrição Pessoal</Label>
                    <Textarea 
                      id="descricaoPessoal"
                      value={character.descricaoPessoal}
                      onChange={(e) => updateField("descricaoPessoal", e.target.value)}
                      placeholder="Aparência física, maneirismos, modo de se vestir..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="ideologiaCrenca">Ideologia / Crenças</Label>
                    <Textarea 
                      id="ideologiaCrenca"
                      value={character.ideologiaCrenca}
                      onChange={(e) => updateField("ideologiaCrenca", e.target.value)}
                      placeholder="No que seu personagem acredita? Religião, filosofia, política..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pessoasSignificativas">Pessoas Significativas</Label>
                    <Textarea 
                      id="pessoasSignificativas"
                      value={character.pessoasSignificativas}
                      onChange={(e) => updateField("pessoasSignificativas", e.target.value)}
                      placeholder="Quem é importante para seu personagem? Família, amigos, mentores..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="locaisImportantes">Locais Importantes</Label>
                    <Textarea 
                      id="locaisImportantes"
                      value={character.locaisImportantes}
                      onChange={(e) => updateField("locaisImportantes", e.target.value)}
                      placeholder="Lugares com significado especial: casa da infância, local de trabalho..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pertencesQueridos">Pertences Queridos</Label>
                    <Textarea 
                      id="pertencesQueridos"
                      value={character.pertencesQueridos}
                      onChange={(e) => updateField("pertencesQueridos", e.target.value)}
                      placeholder="Objetos com valor sentimental: relógio do avô, carta antiga..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="caracteristicas">Características</Label>
                    <Textarea 
                      id="caracteristicas"
                      value={character.caracteristicas}
                      onChange={(e) => updateField("caracteristicas", e.target.value)}
                      placeholder="Traços de personalidade marcantes, hábitos, vícios..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* A Culpa - Mecânica Especial */}
          <TabsContent value="culpa" className="mt-6">
            <Card className="bg-card/80 border-destructive/30 shadow-[0_0_30px_rgba(220,38,38,0.1)]">
              <CardHeader className="border-b border-destructive/20">
                <CardTitle className="flex items-center gap-2 text-destructive">
                  <AlertTriangle className="w-5 h-5" />
                  A Culpa - Mecânica Obrigatória
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <h4 className="font-serif text-lg text-destructive mb-2">O Padrão dos Personagens</h4>
                  <p className="text-sm text-muted-foreground mb-4">
                    Todo investigador que entra no Hotel Overlook cometeu uma <strong>falha crítica ou erro grave</strong> no passado 
                    que resultou em uma tragédia extrema (como uma morte, uma prisão perpétua ou uma falência). 
                    <strong> O hotel utiliza essa culpa para torturá-lo</strong>, exigindo testes constantes de Sanidade.
                  </p>
                  <p className="text-xs text-destructive italic">
                    Aqueles cujos pontos de Sanidade chegam a zero deixam de ser humanos e se tornam parte do hotel...
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="culpaAntecedente" className="text-destructive">
                    Descreva a Culpa do seu Personagem
                  </Label>
                  <Textarea 
                    id="culpaAntecedente"
                    value={character.culpaAntecedente}
                    onChange={(e) => updateField("culpaAntecedente", e.target.value)}
                    placeholder="Exemplo: Uma médica brilhante, porém arrogante. Ao investigar uma série de assassinatos, acusou um inocente baseando-se apenas em sua excessiva autoconfiança. O homem morreu na prisão e, tempos depois, os crimes reais recomeçaram, destruindo sua estabilidade emocional, carreira e Sanidade..."
                    className="bg-background/50 border-destructive/30 min-h-[200px] focus:border-destructive"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h5 className="font-semibold text-primary mb-2">Exemplos de Culpa:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Causar a morte de um inocente por negligência</li>
                      <li>• Trair alguém que confiava em você</li>
                      <li>• Abandonar família em momento crítico</li>
                      <li>• Erro médico que custou uma vida</li>
                      <li>• Acusar injustamente alguém</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h5 className="font-semibold text-primary mb-2">Como o Hotel Usa:</h5>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Visões e alucinações da vítima</li>
                      <li>• Vozes acusatórias nos corredores</li>
                      <li>• Manifestações físicas do passado</li>
                      <li>• Testes de Sanidade frequentes</li>
                      <li>• Armadilhas psicológicas personalizadas</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Condições */}
          <TabsContent value="condicoes" className="mt-6">
            <Card className="bg-card/80 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <Skull className="w-5 h-5" />
                  Condições e Experiências
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="ferimentosCicatrizes">Ferimentos & Cicatrizes</Label>
                    <Textarea 
                      id="ferimentosCicatrizes"
                      value={character.ferimentosCicatrizes}
                      onChange={(e) => updateField("ferimentosCicatrizes", e.target.value)}
                      placeholder="Marcas físicas permanentes, ferimentos antigos..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fobiasManias">Fobias & Manias</Label>
                    <Textarea 
                      id="fobiasManias"
                      value={character.fobiasManias}
                      onChange={(e) => updateField("fobiasManias", e.target.value)}
                      placeholder="Medos irracionais, comportamentos compulsivos..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="tomosArcanosFeticoArtefatos">
                      <BookOpen className="w-4 h-4 inline mr-2" />
                      Tomos Arcanos, Feitiços & Artefatos
                    </Label>
                    <Textarea 
                      id="tomosArcanosFeticoArtefatos"
                      value={character.tomosArcanosFeticoArtefatos}
                      onChange={(e) => updateField("tomosArcanosFeticoArtefatos", e.target.value)}
                      placeholder="Livros proibidos, magias aprendidas, objetos místicos..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="encontrosEntidades">
                      <Ghost className="w-4 h-4 inline mr-2" />
                      Encontros com Entidades Estranhas
                    </Label>
                    <Textarea 
                      id="encontrosEntidades"
                      value={character.encontrosEntidades}
                      onChange={(e) => updateField("encontrosEntidades", e.target.value)}
                      placeholder="Criaturas do Mythos encontradas, experiências sobrenaturais..."
                      className="bg-background/50 border-primary/30 min-h-[100px]"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Equipamento */}
          <TabsContent value="equipamento" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="bg-card/80 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Coins className="w-5 h-5" />
                    Dinheiro e Recursos
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="nivelGastos">Nível de Gastos</Label>
                    <Input 
                      id="nivelGastos"
                      value={character.nivelGastos}
                      onChange={(e) => updateField("nivelGastos", e.target.value)}
                      placeholder="Ex: $10/dia"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dinheiro">Dinheiro em Mãos</Label>
                    <Input 
                      id="dinheiro"
                      value={character.dinheiro}
                      onChange={(e) => updateField("dinheiro", e.target.value)}
                      placeholder="Ex: $50"
                      className="bg-background/50 border-primary/30"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="patrimonio">Patrimônio</Label>
                    <Textarea 
                      id="patrimonio"
                      value={character.patrimonio}
                      onChange={(e) => updateField("patrimonio", e.target.value)}
                      placeholder="Propriedades, investimentos, heranças..."
                      className="bg-background/50 border-primary/30 min-h-[80px]"
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/80 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-primary">
                    <Package className="w-5 h-5" />
                    Equipamento e Pertences
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Textarea 
                    id="equipamentoPertences"
                    value={character.equipamentoPertences}
                    onChange={(e) => updateField("equipamentoPertences", e.target.value)}
                    placeholder="Liste aqui os itens que seu personagem carrega:
- Lanterna
- Revólver .38
- Kit de primeiros socorros
- Caderno de anotações
- ..."
                    className="bg-background/50 border-primary/30 min-h-[250px]"
                  />
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Referências Rápidas */}
          <TabsContent value="regras" className="mt-6">
            <Card className="bg-card/80 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-primary">
                  <BookOpen className="w-5 h-5" />
                  Referências Rápidas - Sistema
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Testes */}
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h4 className="font-serif text-lg text-primary mb-3">Testes de Atributo e Perícias</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between p-2 bg-destructive/20 rounded">
                        <span>Desastre</span>
                        <span className="font-mono">100 / 96+</span>
                      </div>
                      <div className="flex justify-between p-2 bg-red-900/20 rounded">
                        <span>Falha</span>
                        <span className="font-mono">{"> Perícia"}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-yellow-900/20 rounded">
                        <span>Regular</span>
                        <span className="font-mono">{"≤ Perícia"}</span>
                      </div>
                      <div className="flex justify-between p-2 bg-green-900/20 rounded">
                        <span>Sólido</span>
                        <span className="font-mono">½ Perícia</span>
                      </div>
                      <div className="flex justify-between p-2 bg-blue-900/20 rounded">
                        <span>Extremo</span>
                        <span className="font-mono">1/5 Perícia</span>
                      </div>
                      <div className="flex justify-between p-2 bg-purple-900/20 rounded">
                        <span>Crítico</span>
                        <span className="font-mono">01</span>
                      </div>
                    </div>
                  </div>

                  {/* Forçando Testes */}
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h4 className="font-serif text-lg text-primary mb-3">Forçando Testes</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Deve justificar a re-jogada narrativamente</li>
                      <li>• <strong className="text-destructive">NÃO</strong> é possível forçar testes de combate</li>
                      <li>• <strong className="text-destructive">NÃO</strong> é possível forçar testes de sanidade</li>
                      <li>• Falhar ao forçar resulta em consequências graves</li>
                    </ul>
                  </div>

                  {/* Ferimentos e Cura */}
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h4 className="font-serif text-lg text-primary mb-3">Ferimentos e Cura</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• <strong>Primeiros Socorros:</strong> cura 1 PV</li>
                      <li>• <strong>Medicina:</strong> cura +1d3 PVs adicionais</li>
                      <li>• <strong>Lesão Grave:</strong> perda de ≥½ do máximo de PVs em um ataque</li>
                      <li>• <strong>0 PV sem Lesão Grave:</strong> Inconsciente</li>
                      <li>• <strong>0 PV com Lesão Grave:</strong> Morrendo</li>
                    </ul>
                  </div>

                  {/* Taxa de Cura */}
                  <div className="p-4 bg-background/30 rounded-lg border border-primary/10">
                    <h4 className="font-serif text-lg text-primary mb-3">Taxa de Cura Natural</h4>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• <strong>Sem Lesão Grave:</strong> recupera 1 PV por dia</li>
                      <li>• <strong>Com Lesão Grave:</strong> jogada de cura semanal</li>
                      <li>• <strong>Morrendo:</strong> Primeiros Socorros = estabilizado temporariamente</li>
                      <li>• Após estabilizar: requer Medicina para recuperação</li>
                    </ul>
                  </div>
                </div>

                <Separator className="bg-primary/20" />

                {/* Sanidade no Hotel */}
                <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                  <h4 className="font-serif text-lg text-destructive mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Sanidade no Hotel Overlook
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <ul className="text-muted-foreground space-y-2">
                      <li>• O hotel exige testes de Sanidade constantes</li>
                      <li>• Visões baseadas na sua <strong>Culpa</strong> pessoal</li>
                      <li>• Sanidade 0 = absorvido pelo hotel</li>
                    </ul>
                    <ul className="text-muted-foreground space-y-2">
                      <li>• Personagens absorvidos viram manifestações</li>
                      <li>• A fuga é possível, mas com marcas permanentes</li>
                      <li>• O hotel nunca esquece quem escapou...</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
    </div>
  )
}
