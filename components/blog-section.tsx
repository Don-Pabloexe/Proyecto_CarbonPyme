"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function BlogSection() {
  useScrollReveal()

  const articles = [
    {
      badge: "Eficiencia energética",
      badgeColor: "bg-yellow-100 text-yellow-700",
      title: "5 acciones simples para bajar tu consumo de energía en un 15%",
      excerpt:
        "Descubre cómo tu PYME puede reducir significativamente el consumo eléctrico con cambios simples: iluminación LED, ajuste de horarios de equipos, mantención preventiva y más. Acciones concretas con resultados medibles.",
      image: "/energy-efficient-led-lights-in-modern-office.jpg",
    },
    {
      badge: "Huella de carbono",
      badgeColor: "bg-primary/10 text-primary",
      title: "Huella de carbono para PYMES: una guía rápida para Temuco",
      excerpt:
        "Entiende qué es la huella de carbono, cómo se mide y por qué cada vez más clientes y bancos la exigen. Una guía práctica para PYMES de La Araucanía que quieren adelantarse a las normativas y destacarse en el mercado.",
      image: "/carbon-footprint-calculator-for-business-sustainab.jpg",
    },
  ]

  return (
    <section id="blog" className="py-20 lg:py-32 bg-white/50 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Blog corporativo
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Contenido de inbound marketing diseñado para PYMES de Temuco: guías prácticas, casos de éxito y consejos de
            sostenibilidad.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {articles.map((article, index) => (
            <Card
              key={index}
              className="scroll-reveal-scale overflow-hidden border-2 card-hover bg-white group"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="aspect-video overflow-hidden bg-muted relative">
                <img
                  src={article.image || "/placeholder.svg"}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="p-6 lg:p-8">
                <Badge className={`mb-4 ${article.badgeColor} transition-transform group-hover:scale-110`}>
                  {article.badge}
                </Badge>
                <h3 className="text-2xl font-bold text-foreground mb-3 leading-tight text-balance group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{article.excerpt}</p>
                <Button
                  variant="ghost"
                  className="group/btn text-primary hover:text-primary/90 p-0 h-auto hover:bg-transparent"
                >
                  Leer más (mockup para el proyecto)
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover/btn:translate-x-2" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
