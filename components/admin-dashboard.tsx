"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { logoutAdmin } from "@/lib/admin-auth"
import { useRouter } from "next/navigation"
import { Trophy, Users, Shuffle, LogOut, Calendar, Instagram, CreditCard, History, Sparkles } from "lucide-react"
import { formatCPF } from "@/lib/cpf-validator"

interface Participant {
  id: string
  name: string
  cpf: string
  instagram: string
  created_at: string
}

interface Winner {
  id: string
  name: string
  cpf: string
  instagram: string
}

interface Raffle {
  id: string
  raffle_date: string
  winners: Winner[]
  total_participants: number
}

export function AdminDashboard() {
  const [participants, setParticipants] = useState<Participant[]>([])
  const [raffles, setRaffles] = useState<Raffle[]>([])
  const [winners, setWinners] = useState<Winner[]>([])
  const [loading, setLoading] = useState(true)
  const [raffling, setRaffling] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)
  const router = useRouter()

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      // Load participants
      const participantsRes = await fetch("/api/admin/participants")
      if (!participantsRes.ok) throw new Error("Failed to fetch participants")
      const participantsData = await participantsRes.json()

      // Load raffles history
      const rafflesRes = await fetch("/api/admin/raffles")
      if (!rafflesRes.ok) throw new Error("Failed to fetch raffles")
      const rafflesData = await rafflesRes.json()

      setParticipants(participantsData.participants || [])
      setRaffles(rafflesData.raffles || [])
    } catch (error) {
      console.error("[v0] Error loading data:", error)
      setMessage({ type: "error", text: "Erro ao carregar dados" })
    } finally {
      setLoading(false)
    }
  }

  const performRaffle = async () => {
    if (participants.length < 5) {
      setMessage({
        type: "error",
        text: `Não há participantes suficientes. Mínimo: 5, Atual: ${participants.length}`,
      })
      return
    }

    setRaffling(true)
    setMessage(null)

    try {
      const response = await fetch("/api/admin/raffle", {
        method: "POST",
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Erro ao realizar sorteio")
      }

      setWinners(data.winners)
      setMessage({
        type: "success",
        text: "Sorteio realizado com sucesso! Vencedores selecionados.",
      })

      // Reload data
      await loadData()
    } catch (error) {
      console.error("[v0] Error performing raffle:", error)
      setMessage({
        type: "error",
        text: error instanceof Error ? error.message : "Erro ao realizar sorteio",
      })
    } finally {
      setRaffling(false)
    }
  }

  const handleLogout = async () => {
    await logoutAdmin()
    router.push("/admin")
    router.refresh()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#005CA9] mx-auto mb-4" />
          <p className="text-muted-foreground">Carregando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-blue-50">
      {/* Header */}
      <header className="border-b bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#005CA9] rounded-full flex items-center justify-center">
              <Trophy className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-[#005CA9]">Painel Administrativo</h1>
              <p className="text-xs text-muted-foreground">Real Sociedade - Sorteios</p>
            </div>
          </div>
          <Button onClick={handleLogout} variant="outline" className="gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Sair
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Participantes</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#005CA9]">{participants.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Inscritos no sorteio</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Sorteios Realizados</CardTitle>
              <History className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#005CA9]">{raffles.length}</div>
              <p className="text-xs text-muted-foreground mt-1">Total de sorteios</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Vencedores</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-[#005CA9]">{raffles.length * 5}</div>
              <p className="text-xs text-muted-foreground mt-1">Total de ganhadores</p>
            </CardContent>
          </Card>
        </div>

        {/* Raffle Action */}
        <Card className="border-2 border-[#005CA9]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl">
              <Sparkles className="w-6 h-6 text-[#005CA9]" />
              Realizar Sorteio
            </CardTitle>
            <CardDescription>Sortear 5 vencedores para as camisetas oficiais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {message && (
              <Alert
                variant={message.type === "error" ? "destructive" : "default"}
                className={message.type === "success" ? "bg-green-50 border-green-500 text-green-900" : ""}
              >
                <AlertDescription>{message.text}</AlertDescription>
              </Alert>
            )}

            <Button
              onClick={performRaffle}
              disabled={raffling || participants.length < 5}
              className="w-full h-14 text-lg font-bold bg-[#005CA9] hover:bg-[#004a8a] text-white gap-2"
            >
              <Shuffle className="w-5 h-5" />
              {raffling ? "Sorteando..." : "Sortear Vencedores"}
            </Button>

            {participants.length < 5 && (
              <p className="text-sm text-muted-foreground text-center">
                Mínimo de 5 participantes necessário para realizar o sorteio
              </p>
            )}

            {winners.length > 0 && (
              <div className="mt-6 space-y-4">
                <Separator />
                <h3 className="text-xl font-bold text-[#005CA9] flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Vencedores do Último Sorteio
                </h3>
                <div className="grid gap-3">
                  {winners.map((winner, index) => (
                    <Card key={winner.id} className="bg-gradient-to-r from-yellow-50 to-white border-yellow-300">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge className="bg-[#005CA9]">{index + 1}º Lugar</Badge>
                              <span className="font-bold text-lg">{winner.name}</span>
                            </div>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                              <span className="flex items-center gap-1">
                                <CreditCard className="w-3 h-3" />
                                {formatCPF(winner.cpf)}
                              </span>
                              <span className="flex items-center gap-1">
                                <Instagram className="w-3 h-3" />@{winner.instagram}
                              </span>
                            </div>
                          </div>
                          <Trophy className="w-8 h-8 text-yellow-500" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Participants List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Lista de Participantes
            </CardTitle>
            <CardDescription>Todos os inscritos no sorteio</CardDescription>
          </CardHeader>
          <CardContent>
            {participants.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">Nenhum participante cadastrado ainda</p>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {participants.map((participant) => (
                  <div
                    key={participant.id}
                    className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="space-y-1">
                      <p className="font-semibold">{participant.name}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <CreditCard className="w-3 h-3" />
                          {formatCPF(participant.cpf)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Instagram className="w-3 h-3" />@{participant.instagram}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {new Date(participant.created_at).toLocaleDateString("pt-BR")}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Raffles History */}
        {raffles.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <History className="w-5 h-5" />
                Histórico de Sorteios
              </CardTitle>
              <CardDescription>Últimos sorteios realizados</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {raffles.map((raffle) => (
                  <Card key={raffle.id} className="bg-muted/30">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          {new Date(raffle.raffle_date).toLocaleString("pt-BR")}
                        </div>
                        <Badge variant="outline">{raffle.total_participants} participantes</Badge>
                      </div>
                      <div className="space-y-2">
                        <p className="text-sm font-semibold">Vencedores:</p>
                        <div className="grid gap-2">
                          {raffle.winners.map((winner: Winner, index: number) => (
                            <div key={winner.id} className="text-sm flex items-center gap-2 pl-2">
                              <Badge variant="secondary" className="w-6 h-6 flex items-center justify-center p-0">
                                {index + 1}
                              </Badge>
                              <span>{winner.name}</span>
                              <span className="text-muted-foreground">@{winner.instagram}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
