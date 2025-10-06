import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { validateCPF } from "@/lib/cpf-validator"

export async function POST(request: Request) {
  try {
    console.log("[v0] Registration request received")
    const { name, cpf, instagram } = await request.json()

    // Validate inputs
    if (!name || !cpf || !instagram) {
      console.log("[v0] Missing required fields")
      return NextResponse.json({ error: "Todos os campos são obrigatórios" }, { status: 400 })
    }

    // Validate CPF
    if (!validateCPF(cpf)) {
      console.log("[v0] Invalid CPF")
      return NextResponse.json({ error: "CPF inválido" }, { status: 400 })
    }

    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error("[v0] Supabase credentials not found")
      throw new Error("Supabase credentials not found")
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Clean CPF (remove formatting)
    const cleanCpf = cpf.replace(/[^\d]/g, "")
    console.log("[v0] Attempting to insert participant with CPF:", cleanCpf)

    // Insert participant
    const { data, error } = await supabase
      .from("participants")
      .insert([
        {
          name: name.trim(),
          cpf: cleanCpf,
          instagram: instagram.trim(),
        },
      ])
      .select()

    if (error) {
      console.error("[v0] Supabase error:", error.message, "Code:", error.code)

      if (error.code === "23505") {
        return NextResponse.json({ error: "Este CPF já está cadastrado no sorteio!" }, { status: 409 })
      }

      return NextResponse.json({ error: "Erro ao cadastrar. Tente novamente." }, { status: 500 })
    }

    console.log("[v0] Registration successful:", data)
    return NextResponse.json({
      success: true,
      message: "Inscrição realizada com sucesso!",
    })
  } catch (error) {
    console.error("[v0] Registration error:", error)
    return NextResponse.json({ error: "Erro ao processar inscrição. Tente novamente." }, { status: 500 })
  }
}
