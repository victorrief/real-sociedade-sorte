import { NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"
import { cookies } from "next/headers"

export async function GET() {
  try {
    console.log("[v0] Fetching participants")

    // Check admin authentication
    const cookieStore = await cookies()
    const adminSession = cookieStore.get("admin_session")

    if (!adminSession || adminSession.value !== "authenticated") {
      console.log("[v0] Unauthorized access attempt")
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 })
    }

    const supabaseUrl = process.env.SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_ANON_KEY

    if (!supabaseUrl || !supabaseKey) {
      console.error("[v0] Supabase credentials not found")
      throw new Error("Supabase credentials not found")
    }

    const supabase = createClient(supabaseUrl, supabaseKey)

    const { data, error } = await supabase.from("participants").select("*").order("created_at", { ascending: false })

    if (error) {
      console.error("[v0] Error fetching participants:", error)
      throw error
    }

    console.log("[v0] Participants fetched successfully:", data?.length || 0)
    return NextResponse.json({ participants: data || [] })
  } catch (error) {
    console.error("[v0] Error in participants API:", error)
    return NextResponse.json({ error: "Erro ao buscar participantes" }, { status: 500 })
  }
}
