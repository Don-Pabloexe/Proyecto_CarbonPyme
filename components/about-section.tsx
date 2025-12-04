"use client"

import { Card } from "@/components/ui/card"
import { GraduationCap, Target } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function AboutSection() {
  useScrollReveal()

  return (
    <section id="quienes-somos" className="py-20 lg:py-32 bg-gradient-to-b from-white to-green-50/30 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Quiénes somos
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Un proyecto académico con impacto real, diseñado por y para la comunidad de La Araucanía.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          <Card className="scroll-reveal-scale p-8 lg:p-10 border-2 card-hover bg-white">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 hover:rotate-6">
                <GraduationCap className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Origen del proyecto</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  CarbonPYME es un proyecto desarrollado por estudiantes de{" "}
                  <span className="font-semibold text-foreground">Ingeniería de la Universidad Católica de Temuco</span>
                  , como parte de nuestro trabajo de titulación y compromiso con el desarrollo sustentable de la región.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Este proyecto está basado en{" "}
                  <span className="font-semibold text-foreground">
                    entrevistas y encuestas reales a más de 40 PYMES de Temuco
                  </span>
                  , identificando sus principales desafíos en sostenibilidad: costos elevados, falta de tiempo y
                  complejidad técnica.
                </p>
              </div>
            </div>
          </Card>

          <Card
            className="scroll-reveal-scale p-8 lg:p-10 border-2 card-hover bg-gradient-to-br from-primary/5 to-white relative overflow-hidden"
            style={{ transitionDelay: "100ms" }}
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl" />
            <div className="flex items-start gap-4 relative">
              <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 hover:rotate-6 shadow-lg">
                <Target className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-4">Nuestro propósito</h3>
                <blockquote className="border-l-4 border-primary pl-6 italic text-lg text-foreground/90 leading-relaxed mb-6 relative">
                  <span className="absolute -left-2 -top-2 text-4xl text-primary/20">"</span>
                  Acompañar a las PYMES de Temuco y La Araucanía en su transición hacia una economía más sostenible,
                  haciéndola accesible, simple y rentable para todos.
                  <span className="absolute -bottom-6 -right-2 text-4xl text-primary/20">"</span>
                </blockquote>
                <p className="text-muted-foreground leading-relaxed mt-6">
                  Creemos que la sostenibilidad no es solo para grandes empresas. Cada PYME puede contribuir al cuidado
                  del medio ambiente mientras mejora su competitividad y reduce costos.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
