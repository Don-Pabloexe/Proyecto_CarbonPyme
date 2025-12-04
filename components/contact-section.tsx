"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MapPin, HelpCircle, Loader2, CheckCircle2 } from "lucide-react"
import { useScrollReveal } from "@/components/use-scroll-reveal"

export function ContactSection() {
  useScrollReveal()

  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle")

  const faqs = [
    {
      question: "¿Necesito conocimientos técnicos?",
      answer:
        "No, CarbonPYME está diseñado para ser usado por cualquier persona sin conocimientos técnicos. Nuestro onboarding guiado te lleva paso a paso.",
    },
    {
      question: "¿Puedo partir con un plan básico y luego subir?",
      answer:
        "Absolutamente. Puedes comenzar con el plan Básico y cambiar a Pro o Premium cuando lo necesites. Sin contratos largos ni penalidades.",
    },
    {
      question: "¿Sirve para licitaciones públicas?",
      answer:
        "Sí. Nuestros reportes incluyen todos los datos necesarios para licitaciones que requieren información sobre huella de carbono y sostenibilidad.",
    },
  ]

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === "sending") return

    setStatus("sending")

    // Simula llamada a API
    setTimeout(() => {
      setStatus("sent")

      // Volver al estado inicial después de un tiempo
      setTimeout(() => {
        setStatus("idle")
      }, 2600)
    }, 1400)
  }

  const showOverlay = status !== "idle"

  return (
    <section id="contacto" className="py-20 lg:py-32 relative z-10">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-reveal">
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-4 text-balance">
            Contacto y geolocalización
          </h2>
          <p className="text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed text-pretty">
            ¿Listo para dar el primer paso hacia la sostenibilidad? Cuéntanos sobre tu PYME.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* CARD DEL FORMULARIO */}
          <Card className="scroll-reveal-left p-6 lg:p-8 border-2 bg-white/80 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 relative overflow-hidden">
            <h3 className="text-2xl font-bold text-foreground mb-6">Agenda tu diagnóstico gratuito</h3>

            {/* Overlay de animación de envío */}
            <div
              className={`absolute inset-0 z-20 flex items-center justify-center transition-all duration-500 ${
                showOverlay
                  ? "opacity-100 pointer-events-auto"
                  : "opacity-0 pointer-events-none translate-y-4"
              }`}
            >
              {/* Fondo semi-transparente + blur */}
              <div className="absolute inset-0 bg-white/80 backdrop-blur-md" />

              {/* Contenido del overlay */}
              <div className="relative z-30 flex flex-col items-center justify-center gap-4 px-6 text-center">
                {status === "sending" && (
                  <>
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
                      <Loader2 className="w-8 h-8 text-primary animate-spin" />
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-foreground">Enviando tu mensaje…</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Simulando el envío de tu solicitud de diagnóstico.
                      </p>
                    </div>
                  </>
                )}

                {status === "sent" && (
                  <>
                    <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center animate-bounce">
                      <CheckCircle2 className="w-9 h-9 text-emerald-600" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-lg font-semibold text-emerald-700">
                        ¡Mensaje enviado correctamente!
                      </p>
                      <p className="text-sm text-emerald-700/80">
                        Gracias por completar el formulario.  
                        Este envío es una simulación para el proyecto académico.
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <Label htmlFor="name" className="text-sm font-medium text-foreground mb-2 block">
                  Nombre y apellido
                </Label>
                <Input id="name" placeholder="Juan Pérez" className="border-2 focus:border-primary transition-all" />
              </div>

              <div>
                <Label htmlFor="company" className="text-sm font-medium text-foreground mb-2 block">
                  Nombre de la PYME
                </Label>
                <Input
                  id="company"
                  placeholder="Mi Empresa Ltda."
                  className="border-2 focus:border-primary transition-all"
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-sm font-medium text-foreground mb-2 block">
                  Correo electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="juan@miempresa.cl"
                  className="border-2 focus:border-primary transition-all"
                />
              </div>

              <div>
                <Label htmlFor="sector" className="text-sm font-medium text-foreground mb-2 block">
                  Sector
                </Label>
                <Select>
                  <SelectTrigger id="sector" className="border-2 focus:border-primary transition-all">
                    <SelectValue placeholder="Selecciona tu sector" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="gastronomia">Gastronomía</SelectItem>
                    <SelectItem value="comercio">Comercio minorista</SelectItem>
                    <SelectItem value="servicios">Servicios profesionales</SelectItem>
                    <SelectItem value="turismo">Turismo</SelectItem>
                    <SelectItem value="otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="message" className="text-sm font-medium text-foreground mb-2 block">
                  ¿Qué te gustaría mejorar?
                </Label>
                <Textarea
                  id="message"
                  placeholder="Cuéntanos sobre tus necesidades de sostenibilidad..."
                  rows={4}
                  className="border-2 focus:border-primary resize-none transition-all"
                />
              </div>

              <div className="space-y-2">
                <Button
                  type="submit"
                  disabled={status === "sending"}
                  className="w-full bg-primary hover:bg-primary/90 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {status === "sending" ? "Enviando…" : status === "sent" ? "Mensaje enviado" : "Enviar (mockup)"}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  Para efectos del curso, este formulario no envía datos reales.
                </p>
              </div>
            </form>
          </Card>

          {/* COLUMNA DERECHA */}
          <div className="space-y-6 lg:space-y-8">
            <Card className="scroll-reveal-right p-6 lg:p-8 border-2 card-hover bg-white/80 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 hover:rotate-6">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Geolocalización</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Este proyecto se centra en PYMES de la{" "}
                    <span className="font-semibold text-foreground">Región de La Araucanía</span>, especialmente en
                    Temuco y comunas cercanas.
                  </p>
                  <p className="text-sm text-muted-foreground">
                    En la versión de producción, aquí se integraría un mapa interactivo (Google Maps) mostrando las
                    zonas de cobertura y PYMES participantes.
                  </p>
                </div>
              </div>
            </Card>

            <Card
              className="scroll-reveal-right p-6 lg:p-8 border-2 card-hover bg-white/80 backdrop-blur-sm"
              style={{ transitionDelay: "100ms" }}
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform hover:scale-110 hover:rotate-6">
                  <HelpCircle className="w-6 h-6 text-blue-500" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-foreground">Preguntas frecuentes</h3>
                </div>
              </div>

              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <div key={index} className="group">
                    <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {faq.question}
                    </h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
