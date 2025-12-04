"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    title: "Qué hacemos",
    imageSrc: "/CarbonReport.png",
    content:
      "CarbonPYME calcula la huella de carbono de tu PYME usando datos simples: consumos de luz, agua, combustibles y residuos. Sin complicaciones técnicas.",
    note: "Ejemplo de imagen: captura del dashboard con la huella total del mes.",
  },
  {
    title: "Por qué lo hacemos",
    imageSrc: "/CarbonDashboard.png",
    content:
      "Clientes, bancos y licitaciones públicas cada vez exigen más información ambiental. Con CarbonPYME, estarás preparado para estas oportunidades.",
    note: "Ejemplo de imagen: gráfico que muestra cómo la huella baja después de implementar acciones.",
  },
  {
    title: "Cómo lo hacemos",
    imageSrc: "/ConsumoDatos.png",
    content:
      "Flujo simple en 3 pasos: 1) Ingresar tus datos mensuales, 2) Ver tus métricas en tiempo real, 3) Recibir recomendaciones priorizadas para mejorar.",
    note: "Ejemplo de imagen: flujo simple de 3 pasos ilustrado.",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  const goToPrevious = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    setIsAutoPlaying(false)
  }

  const goToNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
    setIsAutoPlaying(false)
  }

  const slide = slides[currentSlide]

  return (
    <div className="relative">
      <Card className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-8 lg:p-10 shadow-2xl border-0 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/20 rounded-full blur-3xl" />

        <div className="relative z-10 space-y-6">
          {/* IMAGE AREA */}
          <div className="rounded-2xl overflow-hidden border border-gray-600/50 bg-gradient-to-br from-gray-700 to-gray-800">
            <Image
              src={slide.imageSrc}
              alt={slide.title}
              width={960}
              height={540}
              className="w-full h-auto object-cover"
              priority={currentSlide === 0}
            />
          </div>

          {/* TEXT CONTENT */}
          <div className="space-y-4 transition-all duration-500">
            <h3 className="text-2xl font-bold text-white">
              {slide.title}
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {slide.content}
            </p>
            <p className="text-gray-400 text-sm italic">
              {slide.note}
            </p>
          </div>
        </div>

        {/* NAV ARROWS */}
        <div className="absolute top-1/2 left-4 right-4 flex justify-between items-center -translate-y-1/2 pointer-events-none">
          <Button
            size="icon"
            variant="ghost"
            onClick={goToPrevious}
            className="pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 transition-all hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={goToNext}
            className="pointer-events-auto bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 transition-all hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </div>
      </Card>

      {/* DOTS */}
      <div className="flex justify-center gap-3 mt-6">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "w-8 h-3 bg-primary"
                : "w-3 h-3 bg-gray-300 hover:bg-primary/50 hover:scale-125"
            }`}
            aria-label={`Ir al slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
