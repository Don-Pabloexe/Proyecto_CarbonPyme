"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, Sparkles, Zap } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function PricingSection() {
  useScrollReveal()

  const plans = [
    {
      name: "Básico",
      price: "$4.990",
      period: "mes",
      description: "Para microempresas que quieren dar su primer paso en sostenibilidad.",
      features: [
        "Diagnóstico inicial de huella de carbono",
        "Reporte simple en PDF",
        "Soporte por email",
        "Actualización mensual de datos",
      ],
      highlighted: false,
    },
    {
      name: "Pro",
      price: "$12.000",
      period: "mes",
      description: "Ideal para PYMES con 5–50 trabajadores que necesitan seguimiento continuo.",
      badge: "Más elegido",
      features: [
        "Todo lo del plan Básico",
        "Dashboard interactivo en tiempo real",
        "Recomendaciones priorizadas",
        "Exportación de datos para licitaciones",
        "Comparación histórica mensual",
        "Soporte prioritario",
      ],
      highlighted: true,
      icon: Sparkles,
    },
    {
      name: "Premium",
      price: "$39.000",
      period: "mes",
      description: "Para empresas que requieren acompañamiento avanzado y certificaciones.",
      features: [
        "Todo lo del plan Pro",
        "Acompañamiento en certificaciones",
        "Sesiones de revisión trimestral",
        "Análisis de proveedores",
        "Soporte telefónico prioritario",
        "Integraciones personalizadas",
      ],
      highlighted: false,
    },
  ]

  return (
    <section id="planes" className="py-20 lg:py-32 relative z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

      <div className="container mx-auto px-4 lg:px-8 relative">
        <div className="text-center mb-16 scroll-reveal">
          <Badge className="mb-4 px-4 py-2 bg-primary/10 text-primary border-primary/20">
            <Zap className="w-4 h-4 mr-2 inline" />
            Precios transparentes
          </Badge>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Planes{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">CarbonPYME</span>
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            Prototipo con <span className="font-semibold text-foreground">3 niveles de servicio</span> diseñados para
            diferentes necesidades y tamaños de PYMES en La Araucanía.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-8 items-center">
          {plans.map((plan, index) => {
            const Icon = plan.icon
            return (
              <Card
                key={index}
                className={`scroll-reveal-scale relative overflow-hidden ${
                  plan.highlighted
                    ? // Plan destacado con animaciones y efectos especiales
                      "md:scale-110 md:shadow-2xl border-0 bg-gradient-to-br from-primary via-primary/95 to-secondary text-white z-20 animate-float"
                    : // Planes normales
                      "border-2 card-hover bg-white/80 backdrop-blur-sm hover:border-primary/30"
                } transition-all duration-700`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Efecto shimmer solo en plan destacado */}
                {plan.highlighted && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl animate-pulse-slow" />
                    <div
                      className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-3xl animate-pulse-slow"
                      style={{ animationDelay: "2s" }}
                    />
                  </>
                )}

                <div className={`p-6 lg:p-8 relative z-10 ${plan.highlighted ? "py-10 lg:py-12" : ""}`}>
                  {/* Badge superior con animaciones */}
                  {plan.badge && (
                    <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-white text-primary px-5 py-2 shadow-2xl font-bold text-sm border-2 border-primary/20 animate-bounce">
                      <Sparkles className="w-4 h-4 mr-2 inline animate-spin" style={{ animationDuration: "3s" }} />
                      {plan.badge}
                    </Badge>
                  )}

                  {/* Icono especial para plan destacado */}
                  {plan.highlighted && Icon && (
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white animate-pulse" />
                      </div>
                    </div>
                  )}

                  <div className={`mb-6 ${plan.highlighted ? "text-center" : ""}`}>
                    <h3
                      className={`text-2xl font-bold mb-2 ${plan.highlighted ? "text-white text-3xl" : "text-foreground"}`}
                    >
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-2 mb-3 justify-center">
                      <span className={`text-5xl font-bold ${plan.highlighted ? "text-white" : "text-foreground"}`}>
                        {plan.price}
                      </span>
                      <span className={plan.highlighted ? "text-white/80" : "text-muted-foreground"}>
                        / {plan.period}
                      </span>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${plan.highlighted ? "text-white/90" : "text-muted-foreground"}`}
                    >
                      {plan.description}
                    </p>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start gap-3 group">
                        <Check
                          className={`w-5 h-5 flex-shrink-0 mt-0.5 transition-transform group-hover:scale-125 ${
                            plan.highlighted ? "text-white" : "text-primary"
                          }`}
                        />
                        <span className={`text-sm ${plan.highlighted ? "text-white/95" : "text-foreground"}`}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-white text-primary hover:bg-white/90 hover:shadow-2xl font-bold text-base py-6 shadow-xl"
                        : "bg-primary/10 hover:bg-primary text-primary hover:text-white border-2 border-primary/30 hover:border-primary font-semibold"
                    } transition-all duration-300 hover:-translate-y-1 hover:scale-105`}
                  >
                    {plan.highlighted ? "¡Comenzar ahora! (mockup)" : "Simular contratación (mockup)"}
                  </Button>
                </div>
              </Card>
            )
          })}
        </div>

        <div className="text-center scroll-reveal">
          <p className="text-sm text-muted-foreground italic">
            *Valores referenciales para la demo del proyecto académico. No corresponden a precios comerciales reales.
          </p>
        </div>
      </div>
    </section>
  )
}
