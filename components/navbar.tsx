"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Image from "next/image";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  const navLinks = [
    { label: "Landing", id: "inicio" },
    { label: "Enfoque", id: "beneficios" },
    { label: "Redes sociales", id: "redes" },
    { label: "Productos y servicios", id: "planes" },
    { label: "Blog", id: "blog" },
    { label: "Conversión", id: "conversion" },
    { label: "Contacto", id: "contacto" },
    { label: "Quiénes somos", id: "quienes-somos" },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 navbar-glass ${scrolled ? "scrolled" : ""}`}>
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo con círculo verde con "C" */}
          <button onClick={() => scrollToSection("inicio")} className="flex items-center gap-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/30 rounded-full blur-lg group-hover:bg-primary/50 transition-all duration-300" />
              <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-br from-primary to-secondary group-hover:scale-110 transition-all duration-300 shadow-lg">
                
                {/* Imagen aquí 👇 */}
                <Image 
                  src="/logo.png"        // <<--- tu imagen
                  alt="Logo CarbonPYME"
                  width={28}
                  height={28}
                  className="rounded-full"
                />

              </div>
            </div>

            <div>
              <div className="font-bold text-lg text-foreground leading-none group-hover:text-primary transition-colors">
                CarbonPYME
              </div>
              <div className="text-[10px] text-muted-foreground font-medium">
                Huella de carbono para PYMES
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="relative px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary rounded-lg transition-all duration-300 group/link overflow-hidden"
              >
                <span className="relative z-10">{link.label}</span>
                <div className="absolute inset-0 bg-primary/5 scale-0 group-hover/link:scale-100 transition-transform duration-300 rounded-lg" />
              </button>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              onClick={() => scrollToSection("redes")}
              className="hidden md:inline-flex border-2 border-primary/30 hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-300"
            >
              Ver RRSS
            </Button>
            <Button
              onClick={() => scrollToSection("contacto")}
              className="group relative bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white shadow-lg hover:shadow-xl hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5 font-semibold overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="hidden sm:inline">Agenda diagnóstico</span>
                <span className="sm:hidden">Agenda</span>
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            </Button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary hover:bg-primary/5 rounded-lg transition-all"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-border/50 animate-fade-in-up">
            <div className="flex flex-col gap-1">
              {navLinks.map((link, index) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="px-4 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-lg transition-all text-left animate-fade-in-up"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
