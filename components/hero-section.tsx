"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useScrollReveal } from "@/components/use-scroll-reveal"
import { HeroCarousel } from "@/components/hero-carousel"

export function HeroSection() {
  useScrollReveal()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="inicio" className="pt-32 pb-20 lg:pt-40 lg:pb-32 relative z-10 overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "3s" }}
      />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div className="scroll-reveal-left space-y-8">
            <Badge
              variant="secondary"
              className="mb-2 px-5 py-2 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer text-sm font-medium"
            >
              <span className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                Sostenibilidad · Digitalización · PYMES
              </span>
            </Badge>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-[1.1] text-balance">
              ¿Tu PYME quiere medir su{" "}
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer">
                huella de carbono
              </span>{" "}
              pero no sabe por dónde partir?
            </h1>

            <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty max-w-xl">
              <span className="font-semibold text-foreground">CarbonPYME</span> es una plataforma diseñada para PYMES de{" "}
              <span className="font-semibold text-foreground">Temuco y La Araucanía</span> que quieren comenzar su
              camino hacia la sostenibilidad, cumplir normativas y{" "}
              <span className="text-primary font-medium">reducir costos</span> sin contratar consultorías caras.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("contacto")}
                className="group bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-2xl hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-1 text-base font-semibold px-8 py-6 rounded-xl"
              >
                <span>Agenda un diagnóstico gratis</span>
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("beneficios")}
                className="border-2 border-foreground/20 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300 text-base font-semibold px-8 py-6 rounded-xl backdrop-blur-sm"
              >
                Ver cómo funciona →
              </Button>
            </div>

            <Badge className="px-4 py-2 bg-primary/5 text-primary border-primary/20 text-xs">
              Prototipo académico · Universidad Católica de Temuco
            </Badge>

            <div className="pt-4 text-sm text-muted-foreground italic">
              Esta sección conecta directamente con el problema del segmento objetivo.
            </div>
          </div>

          {/* Right Content - Carousel */}
          <div className="scroll-reveal-right">
            <HeroCarousel />
          </div>
        </div>
      </div>
    </section>
  )
}
