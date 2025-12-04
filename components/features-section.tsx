"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, FileText, DollarSign, Headphones } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function FeaturesSection() {
  useScrollReveal()

  const features = [
    {
      icon: Sparkles,
      title: "Onboarding guiado paso a paso",
      description:
        "Sistema intuitivo que te lleva de la mano desde el primer día. No necesitas conocimientos técnicos ni experiencia previa en sostenibilidad.",
    },
    {
      icon: FileText,
      title: "Reportes automáticos listos para licitaciones",
      description:
        "Genera documentos profesionales en PDF y dashboards interactivos que cumplen con los requisitos de licitaciones públicas y certificaciones.",
    },
    {
      icon: DollarSign,
      title: "Planes accesibles para PYMES",
      description:
        "Precios pensados para microempresas y PYMES de la región, desde $4.990/mes. Sin costos ocultos ni contratos largos.",
    },
    {
      icon: Headphones,
      title: "Acompañamiento y educación continua",
      description:
        "Soporte personalizado con contenido educativo sobre eficiencia energética, gestión de residuos y mejores prácticas sostenibles.",
    },
  ]

  return (
    <section id="beneficios" className="py-20 lg:py-32 bg-white/50 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <Badge className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20">Enfoque</Badge>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Atributos clave del producto{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              conectados a tu segmento
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Profundizamos en la experiencia del usuario, diferenciación competitiva y las necesidades reales del
            segmento de PYMES de Temuco.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="scroll-reveal-scale group p-8 border-2 bg-white/80 backdrop-blur-sm hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="w-7 h-7 text-primary transition-transform group-hover:scale-110" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
