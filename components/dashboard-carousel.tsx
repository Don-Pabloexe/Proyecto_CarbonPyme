"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  TrendingDown,
  Zap,
  Droplet,
  Trash2,
  Lightbulb,
  ChevronLeft,
  ChevronRight,
  BarChart3,
  FileText,
} from "lucide-react"

export function DashboardCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Dashboard Principal",
      description: "Vista general de tu huella de carbono",
      image: "/dashboard-main.jpg",
    },
    {
      title: "Análisis Detallado",
      description: "Desglose por categorías de emisión",
      image: "/dashboard-analysis.jpg",
    },
    {
      title: "Reportes Exportables",
      description: "Documentos listos para licitaciones",
      image: "/dashboard-reports.jpg",
    },
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative group">
      {/* Main Dashboard Card */}
      <Card className="p-6 lg:p-8 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border-0 shadow-2xl hover:shadow-primary/10 transition-all duration-500 relative overflow-hidden">
        {/* Animated glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="relative z-10">
          {/* Header with badge */}
          <div className="flex items-center justify-between mb-6">
            <Badge className="bg-primary/20 text-primary border-primary/30 px-3 py-1">En tiempo real</Badge>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10"
                onClick={prevSlide}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/10"
                onClick={nextSlide}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Carousel Images Section */}
          <div className="mb-6 relative h-48 bg-gradient-to-br from-gray-800 to-gray-700 rounded-xl overflow-hidden">
            {slides.map((slide, index) => (
              <div
                key={index}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentSlide ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"
                }`}
              >
                <img
                  src={
                    slide.image ||
                    `/placeholder.svg?height=400&width=600&query=${encodeURIComponent(slide.description)}`
                  }
                  alt={slide.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h4 className="text-white font-bold text-lg mb-1">{slide.title}</h4>
                  <p className="text-gray-300 text-sm">{slide.description}</p>
                </div>
              </div>
            ))}

            {/* Carousel indicators */}
            <div className="absolute bottom-4 right-4 flex gap-2 z-10">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? "bg-white w-6" : "bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-400 mb-2">Tu huella de carbono</h3>
            <div className="flex items-end gap-3">
              <div className="text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                3,42
              </div>
              <div className="text-2xl font-medium text-gray-400 mb-1">tCO₂e</div>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <div className="flex items-center gap-1 px-3 py-1 bg-secondary/20 rounded-full">
                <TrendingDown className="w-4 h-4 text-secondary" />
                <span className="text-secondary font-semibold text-sm">12% menos</span>
              </div>
              <span className="text-gray-500 text-sm">vs mes anterior</span>
            </div>
          </div>

          {/* Chart Bars */}
          <div className="space-y-4 mb-6">
            {[
              {
                icon: Zap,
                label: "Electricidad",
                value: 45,
                color: "from-yellow-400 to-yellow-500",
                iconColor: "text-yellow-400",
              },
              {
                icon: Zap,
                label: "Combustibles",
                value: 30,
                color: "from-orange-400 to-orange-500",
                iconColor: "text-orange-400",
              },
              {
                icon: Droplet,
                label: "Agua",
                value: 15,
                color: "from-blue-400 to-blue-500",
                iconColor: "text-blue-400",
              },
              {
                icon: Trash2,
                label: "Residuos",
                value: 10,
                color: "from-green-400 to-green-500",
                iconColor: "text-green-400",
              },
            ].map((item, index) => (
              <div key={index} className="group/bar">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <item.icon className={`w-4 h-4 ${item.iconColor}`} />
                    <span className="text-sm text-gray-300 group-hover/bar:text-white transition-colors">
                      {item.label}
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-white">{item.value}%</span>
                </div>
                <div className="h-2 bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className={`h-full bg-gradient-to-r ${item.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recommendation Card */}
          <div className="bg-gradient-to-br from-primary/20 via-primary/10 to-accent/10 border border-primary/30 rounded-xl p-4 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300 group/rec">
            <div className="flex gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center group-hover/rec:scale-110 transition-transform">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
                  Recomendación personalizada
                  <Badge className="bg-secondary/20 text-secondary text-xs px-2 py-0.5">Nueva</Badge>
                </h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  Ajusta horarios de equipos e iluminación LED para reducir tu consumo eléctrico en torno a un{" "}
                  <span className="font-bold text-secondary">15%</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mt-6">
            <button className="flex items-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 group/action border border-white/10 hover:border-white/20">
              <BarChart3 className="w-4 h-4 text-primary group-hover/action:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover/action:text-white transition-colors font-medium">
                Ver análisis
              </span>
            </button>
            <button className="flex items-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 rounded-lg transition-all duration-300 group/action border border-white/10 hover:border-white/20">
              <FileText className="w-4 h-4 text-secondary group-hover/action:scale-110 transition-transform" />
              <span className="text-sm text-gray-300 group-hover/action:text-white transition-colors font-medium">
                Exportar PDF
              </span>
            </button>
          </div>
        </div>
      </Card>

      {/* Floating elements for depth */}
      <div className="absolute -z-10 top-4 right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse-slow" />
      <div
        className="absolute -z-10 bottom-4 left-4 w-40 h-40 bg-secondary/20 rounded-full blur-3xl animate-pulse-slow"
        style={{ animationDelay: "2s" }}
      />
    </div>
  )
}
