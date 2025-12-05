"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Instagram, Music, PlayCircle } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"
import Link from "next/link";

export function SocialSection() {
  useScrollReveal()

  return (
    <section id="redes" className="py-20 lg:py-32 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 scroll-reveal">
          <Badge className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20">Redes sociales</Badge>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Conecta la experiencia web con{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              tus contenidos en RRSS
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Desde aquí puedes acceder a nuestros 4 tipos de contenido: <strong>Producto</strong>,{" "}
            <strong>Empresa</strong>, <strong>Educación</strong> y <strong>Libre</strong>.
          </p>
        </div>

        <Card className="scroll-reveal-scale p-8 lg:p-12 bg-gradient-to-br from-white via-primary/5 to-white border-2 border-primary/10 shadow-xl">
          <div className="flex flex-col gap-4">
            {/* Instagram */}
            <Button
              asChild
              size="lg"
              className="group bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Link
                href="https://www.instagram.com/carbonpyme/" // 👈 tu URL aquí
                target="_blank"
                rel="noopener noreferrer"
              >
                <Instagram className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
                Ver videos en Instagram
              </Link>
            </Button>

            {/* TikTok */}
            <Button
              asChild
              size="lg"
              className="group bg-gradient-to-r from-gray-900 to-gray-700 hover:from-black hover:to-gray-800 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <Link
                href="https://www.tiktok.com/@carbonpyme" // 👈 tu URL aquí
                target="_blank"
                rel="noopener noreferrer"
              >
                <Music className="w-5 h-5 mr-2 group-hover:scale-125 transition-transform" />
                Ver videos en TikTok
              </Link>
            </Button>

            {/* Playlist (ruta interna) */}
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group border-2 border-primary hover:bg-primary hover:text-white transition-all duration-300 bg-transparent"
            >
              <Link href="/playlist"> {/* 👈 ruta interna de tu proyecto */}
                <PlayCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
                Playlist del proyecto
              </Link>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  )
}
