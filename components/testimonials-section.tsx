"use client"

import { Card } from "@/components/ui/card"
import { Quote } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function TestimonialsSection() {
  useScrollReveal()

  const testimonials = [
    {
      quote:
        "Antes no sabía por dónde empezar con el tema ambiental. CarbonPYME me dio claridad y ahora puedo mostrar datos reales a mis clientes.",
      name: "Carolina Muñoz",
      role: "Dueña de cafetería en Temuco",
      problem: "Falta de conocimiento técnico y tiempo limitado",
    },
    {
      quote:
        "Los reportes automáticos me ahorraron horas de trabajo. Ahora puedo postular a licitaciones públicas con la documentación lista.",
      name: "Roberto Sanchez",
      role: "Gerente de empresa de servicios",
      benefit: "Reportes profesionales sin consultorías caras",
    },
    {
      quote:
        "El precio es accesible y el soporte es excelente. Finalmente una solución pensada para PYMES como la mía.",
      name: "María José Lagos",
      role: "Administradora de comercio minorista",
      benefit: "Solución económica con acompañamiento real",
    },
  ]

  return (
    <section id="pruebas" className="py-20 lg:py-32 bg-gradient-to-b from-white/50 to-primary/5 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Lo que dicen{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              las PYMES de Temuco
            </span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Testimonios recopilados durante nuestra investigación con emprendedores y dueños de PYMES locales.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="scroll-reveal-scale p-8 bg-white/80 backdrop-blur-sm border-2 hover:border-primary/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl group"
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4 group-hover:text-primary/40 group-hover:scale-110 transition-all" />
              <blockquote className="text-foreground leading-relaxed mb-6 italic">"{testimonial.quote}"</blockquote>
              <div className="border-t pt-4">
                <div className="font-bold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                {testimonial.problem && (
                  <div className="text-xs text-primary/70 mt-2">Problema: {testimonial.problem}</div>
                )}
                {testimonial.benefit && (
                  <div className="text-xs text-secondary/70 mt-2">Beneficio: {testimonial.benefit}</div>
                )}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
