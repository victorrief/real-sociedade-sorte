"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { validateCPF, formatCPF } from "@/lib/cpf-validator"
import { Trophy, Instagram, User, CreditCard } from "lucide-react"

export function RaffleForm() {
  const [name, setName] = useState("")
  const [cpf, setCpf] = useState("")
  const [instagram, setInstagram] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null)

  const handleCpfChange = (value: string) => {
    const cleaned = value.replace(/[^\d]/g, "")
    if (cleaned.length <= 11) {
      setCpf(formatCPF(cleaned))
    }
  }

  const handleInstagramChange = (value: string) => {
    // Remove @ if user types it
    const cleaned = value.replace("@", "")
    setInstagram(cleaned)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setMessage(null)

    // Validate CPF
    if (!validateCPF(cpf)) {
      setMessage({ type: "error", text: "CPF inválido. Por favor, verifique o número digitado." })
      return
    }

    // Validate Instagram
    if (!instagram.trim()) {
      setMessage({ type: "error", text: "Por favor, informe seu Instagram." })
      return
    }

    setLoading(true)

    try {
      console.log("[v0] Submitting registration form")

      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          cpf: cpf,
          instagram: instagram.trim(),
        }),
      })

      const data = await response.json()
      console.log("[v0] Registration response:", response.status, data)

      if (!response.ok) {
        setMessage({
          type: "error",
          text: data.error || "Erro ao processar inscrição. Tente novamente.",
        })
      } else {
        setMessage({
          type: "success",
          text: data.message || "Inscrição realizada com sucesso! Boa sorte no sorteio!",
        })
        setName("")
        setCpf("")
        setInstagram("")
      }
    } catch (error) {
      console.error("[v0] Form submission error:", error)
      setMessage({ type: "error", text: "Erro ao processar inscrição. Tente novamente." })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-lg mx-auto border-2 border-[#005CA9] shadow-xl">
      <CardHeader className="text-center bg-gradient-to-br from-[#005CA9] to-[#003d73] text-white rounded-t-lg">
        <div className="flex justify-center mb-4">
          <div className="bg-white p-4 rounded-full">
            <Trophy className="w-12 h-12 text-[#005CA9]" />
          </div>
        </div>
        <CardTitle className="text-3xl font-bold">Sorteio de Camisetas</CardTitle>
        <CardDescription className="text-blue-100 text-lg">
          Concorra a 5 camisetas oficiais do Real Sociedade
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-base font-semibold flex items-center gap-2">
              <User className="w-4 h-4" />
              Nome Completo
            </Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Digite seu nome completo"
              required
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cpf" className="text-base font-semibold flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              CPF
            </Label>
            <Input
              id="cpf"
              type="text"
              value={cpf}
              onChange={(e) => handleCpfChange(e.target.value)}
              placeholder="000.000.000-00"
              required
              className="h-12 text-base"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="instagram" className="text-base font-semibold flex items-center gap-2">
              <Instagram className="w-4 h-4" />
              Instagram
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-base">@</span>
              <Input
                id="instagram"
                type="text"
                value={instagram}
                onChange={(e) => handleInstagramChange(e.target.value)}
                placeholder="seu_usuario"
                required
                className="h-12 text-base pl-8"
              />
            </div>
          </div>

          {message && (
            <Alert
              variant={message.type === "error" ? "destructive" : "default"}
              className={message.type === "success" ? "bg-green-50 border-green-500 text-green-900" : ""}
            >
              <AlertDescription className="text-base">{message.text}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-lg font-bold bg-[#005CA9] hover:bg-[#004a8a] text-white"
          >
            {loading ? "Cadastrando..." : "Participar do Sorteio"}
          </Button>
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          Apenas 1 inscrição por CPF. O sorteio será realizado pela administração.
        </p>
      </CardContent>
    </Card>
  )
}
