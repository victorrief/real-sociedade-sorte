import { RaffleForm } from "@/components/raffle-form"
import { Trophy, Users, Award, Star } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Suspense } from "react"

export default function Home() {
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
              <h1 className="text-xl font-bold text-[#005CA9]">Real Sociedade</h1>
              <p className="text-xs text-muted-foreground">Loja Oficial</p>
            </div>
          </div>
          <Link href="/admin" className="text-sm text-muted-foreground hover:text-[#005CA9] transition-colors">
            Admin
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-[#005CA9] to-[#003d73] rounded-full flex items-center justify-center shadow-2xl">
              <Image
                src="/real-sociedade-club-crest-shield-blue-white.jpg"
                alt="Real Sociedade Crest"
                width={80}
                height={80}
                className="rounded-full"
              />
            </div>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-[#005CA9] mb-4">Real Sociedade</h2>

          <p className="text-xl md:text-2xl text-gray-600 mb-8 font-medium">Orgulho de Barueri, Tradição no Futebol</p>

          <p className="text-lg text-gray-700 max-w-2xl mx-auto mb-12 leading-relaxed">
            Participe do nosso sorteio exclusivo e concorra a camisetas oficiais. Qualidade premium para verdadeiros
            torcedores.
          </p>
        </div>
      </section>

      {/* Raffle Form Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <Suspense fallback={<div className="text-center">Carregando...</div>}>
            <RaffleForm />
          </Suspense>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#005CA9] rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#005CA9] mb-2">500+</div>
              <div className="text-sm text-muted-foreground">Membros</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#005CA9] rounded-full flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#005CA9] mb-2">15</div>
              <div className="text-sm text-muted-foreground">Títulos</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#005CA9] rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#005CA9] mb-2">1000+</div>
              <div className="text-sm text-muted-foreground">Vendas</div>
            </div>

            <div className="text-center">
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#005CA9] rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-[#005CA9] mb-2">4.9</div>
              <div className="text-sm text-muted-foreground">Avaliação</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-[#005CA9] text-white">
        <div className="container mx-auto text-center">
          <p className="text-sm">© 2025 Real Sociedade - Loja Oficial. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}
