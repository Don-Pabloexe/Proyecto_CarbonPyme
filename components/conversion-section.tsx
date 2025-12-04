"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DollarSign, Clock, ImageIcon, FileText, Star, ClipboardList } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function ConversionSection() {
  useScrollReveal()

  const conversionElements = [
    {
      icon: DollarSign,
      title: "Precios",
      description:
        "Precios transparentes y escalonados. Mostramos claramente los 3 niveles con beneficios específicos para que elijas sin sorpresas.",
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      icon: Clock,
      title: "Disponibilidad",
      description:
        "Disponibilidad inmediata. Puedes empezar hoy mismo con el diagnóstico inicial. Agenda una demo o simula la contratación sin compromiso.",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      icon: ImageIcon,
      title: "Imagenes",
      description:
        "Mockups y capturas del dashboard. Visualiza cómo se verán tus métricas y reportes antes de contratar.",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      icon: FileText,
      title: "Descripcion",
      description:
        "Descripciones claras y sin tecnicismos. Cada funcionalidad está explicada en lenguaje simple para dueños de PYMES.",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      icon: Star,
      title: "Reviews",
      description:
        "Testimonios reales de PYMES entrevistadas. Problemas, beneficios y experiencias que validan nuestra propuesta de valor.",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      icon: ClipboardList,
      title: "Productos de especificaciones",
      description:
        "Especificaciones técnicas accesibles. Qué mide, cómo se calcula, qué reportes genera y cómo se integra con tu operación.",
      color: "text-red-600",
      bgColor: "bg-red-50",
    },
  ]

  return (
    <section id="conversion" className="py-20 lg:py-32 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <Badge className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20">Conversión</Badge>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Seis componentes que{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ayudan a tomar la decisión
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Cada elemento está diseñado para reducir fricción y facilitar que las PYMES avancen hacia la sostenibilidad
            con confianza.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {conversionElements.map((element, index) => {
            const Icon = element.icon
            return (
              <Card
                key={index}
                className="scroll-reveal-scale group p-6 lg:p-8 border-2 bg-white/80 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div
                  className={`w-14 h-14 ${element.bgColor} rounded-2xl flex items-center justify-center mb-5 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6`}
                >
                  <Icon className={`w-7 h-7 ${element.color} transition-transform group-hover:scale-110`} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {element.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{element.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
