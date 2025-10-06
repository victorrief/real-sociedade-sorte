import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  try {
    console.log("[v0] Raffle request received")

    // Check admin authentication
    const cookieStore = await cookies()
    const adminSession = cookieStore.get("admin_session")

    if (!adminSession || adminSession.value !== "authenticated") {
      console.log("[v0] Unauthorized raffle attempt")
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error("[v0] Supabase credentials not found")
      throw new Error("Supabase credentials not found")
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    // Get all participants
    const { data: participants, error: participantsError } = await supabase.from("participants").select("*")

    if (participantsError) {
      console.error("[v0] Error fetching participants:", participantsError)
      throw participantsError
    }

    console.log("[v0] Total participants:", participants?.length || 0)

    if (!participants || participants.length < 5) {
      return NextResponse.json(
        { error: `Não há participantes suficientes. Mínimo: 5, Atual: ${participants?.length || 0}` },
        { status: 400 },
      )
    }

    // Shuffle and select 5 winners
    const shuffled = [...participants].sort(() => Math.random() - 0.5)
    const selectedWinners = shuffled.slice(0, 5).map((p) => ({
      id: p.id,
      name: p.name,
      cpf: p.cpf,
      instagram: p.instagram,
    }))

    console.log("[v0] Winners selected:", selectedWinners.length)

    // Save raffle to database
    const { data: raffle, error: raffleError } = await supabase
      .from("raffles")
      .insert([
        {
          winners: selectedWinners,
          total_participants: participants.length,
        },
      ])
      .select()
      .single()

    if (raffleError) {
      console.error("[v0] Error saving raffle:", raffleError)
      throw raffleError
    }

    console.log("[v0] Raffle completed successfully")
    return NextResponse.json({
      success: true,
      winners: selectedWinners,
      raffle,
    })
  } catch (error) {
    console.error("[v0] Error performing raffle:", error)
    return NextResponse.json({ error: "Erro ao realizar sorteio" }, { status: 500 })
  }
}
