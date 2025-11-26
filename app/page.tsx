"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { CardStack } from "@/components/card-stack"
import { Scale, TrendingUp, Shield, FileText, Users, Award, ArrowRight, CheckCircle } from "lucide-react"

export default function HomePage() {
  const [scrollY, setScrollY] = useState(0)
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    document.querySelectorAll(".observe-entry").forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen overflow-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <FloatingBarChart delay={0} position="top-20 left-10" />
        <FloatingLineChart delay={2} position="top-40 right-20" />
        <FloatingDonutChart delay={4} position="bottom-40 left-1/4" />
        <FloatingBarChart delay={1} position="bottom-20 right-1/3" />
        <FloatingPieChart delay={3} position="top-1/2 left-1/2" />
        <FloatingLineChart delay={5} position="top-60 right-10" />
        <FloatingDonutChart delay={2.5} position="bottom-60 left-20" />
      </div>

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border animate-slide-down">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center animate-rotate-slow">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-2xl font-serif font-bold text-foreground">LexFinance</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#servicios" className="text-muted-foreground hover:text-foreground transition-colors">
                Servicios
              </a>
              <a href="#expertise" className="text-muted-foreground hover:text-foreground transition-colors">
                Expertise
              </a>
              <a href="#contacto" className="text-muted-foreground hover:text-foreground transition-colors">
                Contacto
              </a>
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform">
              <span className="hidden sm:inline">Agendar Consulta</span>
              <span className="sm:hidden">Agendar</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen lg:h-screen flex items-center justify-center pt-24 pb-12 lg:pt-20 lg:pb-0"
      >
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6 lg:space-y-8">
            <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm px-4 py-2 rounded-full border border-accent/30 animate-bounce-subtle">
              <Award className="w-4 h-4 text-accent-foreground animate-spin-slow" />
              <span className="text-xs sm:text-sm text-accent-foreground">+15 años de experiencia en el sector</span>
            </div>

            <h1
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-serif font-bold text-foreground leading-tight animate-scale-in"
              style={{ animationDelay: "0.2s" }}
            >
              Asesoría que <span className="text-primary animate-text-glow">impulsa</span> tu crecimiento
            </h1>

            <p
              className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up px-2"
              style={{ animationDelay: "0.4s" }}
            >
              Soluciones estratégicas en finanzas y derecho para empresas que buscan excelencia y seguridad en cada
              decisión.
            </p>

            <div
              className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                size="lg"
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 hover:scale-110 transition-transform animate-pulse-subtle w-full sm:w-auto"
              >
                Comenzar Ahora
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-transparent hover:scale-105 transition-transform w-full sm:w-auto"
              >
                Ver Casos de Éxito
              </Button>
            </div>

            <div
              className="hidden sm:grid grid-cols-3 gap-4 md:gap-8 pt-8 md:pt-12 max-w-3xl mx-auto animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <div className="text-center observe-entry opacity-0">
                <div className="text-2xl md:text-4xl font-bold text-primary mb-1 md:mb-2 animate-count-up">500+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Clientes Atendidos</div>
              </div>
              <div className="text-center observe-entry opacity-0">
                <div className="text-2xl md:text-4xl font-bold text-primary mb-1 md:mb-2 animate-count-up">98%</div>
                <div className="text-xs md:text-sm text-muted-foreground">Satisfacción</div>
              </div>
              <div className="text-center observe-entry opacity-0">
                <div className="text-2xl md:text-4xl font-bold text-primary mb-1 md:mb-2 animate-count-up">$2B+</div>
                <div className="text-xs md:text-sm text-muted-foreground">Gestionado</div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-5 z-0">
          <CombinedChartElement />
        </div>

        <div className="absolute top-20 right-20 pointer-events-none opacity-10 hidden lg:block">
          <div className="w-24 h-24 border-4 border-primary rounded-full animate-spin-very-slow" />
        </div>
        <div className="absolute bottom-20 left-20 pointer-events-none opacity-10 hidden lg:block">
          <div
            className="w-32 h-32 border-4 border-secondary animate-pulse-slow"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
        </div>
      </section>

      {/* Services Section - Updated with CardStack component and better mobile title */}
      <section id="servicios" className="py-16 sm:py-20 md:py-32 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-5">
          <div className="absolute top-40 left-10 w-64 h-64 border-8 border-primary rounded-full animate-float" />
          <div
            className="absolute bottom-20 right-20 w-80 h-80 bg-secondary/20 animate-rotate-very-slow"
            style={{ clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)" }}
          />
        </div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12 md:mb-20 observe-entry opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-foreground mb-4 sm:mb-6 animate-slide-up leading-tight">
              Servicios Especializados
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Soluciones integrales diseñadas para proteger y hacer crecer tu patrimonio empresarial.
            </p>
          </div>

          <CardStack>
            <ServiceCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Asesoría Financiera"
              description="Estrategias de inversión, planificación fiscal y optimización de recursos para maximizar rentabilidad."
            />
            <ServiceCard
              icon={<Scale className="w-8 h-8" />}
              title="Derecho Corporativo"
              description="Estructuración legal, contratos comerciales y protección jurídica integral para tu empresa."
            />
            <ServiceCard
              icon={<Shield className="w-8 h-8" />}
              title="Compliance"
              description="Cumplimiento normativo, gestión de riesgos y auditorías para garantizar tu tranquilidad."
            />
            <ServiceCard
              icon={<FileText className="w-8 h-8" />}
              title="Due Diligence"
              description="Análisis exhaustivo de operaciones, fusiones y adquisiciones con máximo detalle."
            />
            <ServiceCard
              icon={<Users className="w-8 h-8" />}
              title="Consultoría Estratégica"
              description="Planes de crecimiento, reestructuración y optimización de procesos empresariales."
            />
            <ServiceCard
              icon={<Award className="w-8 h-8" />}
              title="Litigios Especializados"
              description="Representación legal en disputas comerciales, financieras y corporativas complejas."
            />
          </CardStack>
        </div>
      </section>

      {/* Expertise Section */}
      <section id="expertise" className="py-32 relative">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
            <div className="space-y-8 observe-entry opacity-0">
              <h2 className="text-5xl font-serif font-bold text-foreground leading-tight animate-slide-right">
                Experiencia que marca la diferencia
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nuestro equipo multidisciplinario combina expertise técnico con visión estratégica para ofrecer
                soluciones que trascienden lo convencional.
              </p>

              <div className="space-y-4">
                <ExpertiseItem text="Certificaciones internacionales en finanzas y derecho" />
                <ExpertiseItem text="Tecnología de vanguardia para análisis predictivo" />
                <ExpertiseItem text="Red global de contactos institucionales" />
                <ExpertiseItem text="Respuesta ágil con equipos dedicados 24/7" />
              </div>

              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-transform"
              >
                Conocer al Equipo
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>

            <div className="relative perspective observe-entry opacity-0">
              <div className="preserve-3d animate-float-tilt">
                <Card className="p-8 bg-card border-border shadow-2xl hover:shadow-3xl transition-shadow duration-500 animate-card-entrance">
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 animate-rotate-slow">
                        <TrendingUp className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg text-card-foreground mb-2">ROI Promedio</h3>
                        <div className="text-4xl font-bold text-primary animate-pulse-subtle">+127%</div>
                        <p className="text-sm text-muted-foreground mt-2">En estrategias de inversión implementadas</p>
                      </div>
                    </div>

                    <div className="border-t border-border pt-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
                          <div className="text-2xl font-bold text-card-foreground">$850M</div>
                          <div className="text-sm text-muted-foreground">Capital protegido</div>
                        </div>
                        <div className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
                          <div className="text-2xl font-bold text-card-foreground">200+</div>
                          <div className="text-sm text-muted-foreground">Casos ganados</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contacto" className="py-32 bg-secondary text-secondary-foreground relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 observe-entry opacity-0">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-balance animate-scale-in">
              ¿Listo para transformar tu estrategia?
            </h2>
            <p
              className="text-base sm:text-lg md:text-xl opacity-90 leading-relaxed text-balance animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Agenda una consulta sin compromiso y descubre cómo podemos optimizar tus decisiones financieras y
              jurídicas.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Scale className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-xl font-serif font-bold">LexFinance</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Excelencia en asesoría técnica financiera y jurídica desde 2008.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Servicios</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Asesoría Financiera
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Derecho Corporativo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Compliance
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Sobre Nosotros
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Equipo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Carreras
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Privacidad
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Términos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 LexFinance. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function ServiceCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="p-6 sm:p-8 h-full">
      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
        {icon}
      </div>
      <h3 className="text-xl sm:text-2xl font-semibold text-card-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  )
}

function ExpertiseItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-3 animate-fade-in-left">
      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
        <CheckCircle className="w-4 h-4 text-primary" />
      </div>
      <span className="text-foreground">{text}</span>
    </div>
  )
}

// Statistics Chart Components
function FloatingBarChart({ delay, position }: { delay: number; position: string }) {
  return (
    <div
      className={`absolute ${position} animate-float opacity-20`}
      style={{ animationDelay: `${delay}s`, animationDuration: "8s" }}
    >
      <svg width="80" height="60" viewBox="0 0 80 60" className="text-primary">
        <rect
          x="5"
          y="35"
          width="12"
          height="25"
          fill="currentColor"
          className="animate-bar-grow"
          style={{ animationDelay: `${delay}s` }}
        />
        <rect
          x="22"
          y="20"
          width="12"
          height="40"
          fill="currentColor"
          className="animate-bar-grow"
          style={{ animationDelay: `${delay + 0.2}s` }}
        />
        <rect
          x="39"
          y="10"
          width="12"
          height="50"
          fill="currentColor"
          className="animate-bar-grow"
          style={{ animationDelay: `${delay + 0.4}s` }}
        />
        <rect
          x="56"
          y="25"
          width="12"
          height="35"
          fill="currentColor"
          className="animate-bar-grow"
          style={{ animationDelay: `${delay + 0.6}s` }}
        />
      </svg>
    </div>
  )
}

function FloatingLineChart({ delay, position }: { delay: number; position: string }) {
  return (
    <div
      className={`absolute ${position} animate-float opacity-20`}
      style={{ animationDelay: `${delay}s`, animationDuration: "10s" }}
    >
      <svg width="100" height="60" viewBox="0 0 100 60" className="text-primary">
        <polyline
          points="5,50 25,35 45,45 65,20 85,30 95,10"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-line-draw"
          style={{ animationDelay: `${delay}s` }}
        />
        <circle cx="25" cy="35" r="4" fill="currentColor" />
        <circle cx="65" cy="20" r="4" fill="currentColor" />
        <circle cx="95" cy="10" r="4" fill="currentColor" />
      </svg>
    </div>
  )
}

function FloatingDonutChart({ delay, position }: { delay: number; position: string }) {
  return (
    <div
      className={`absolute ${position} animate-float opacity-20`}
      style={{ animationDelay: `${delay}s`, animationDuration: "9s" }}
    >
      <svg width="70" height="70" viewBox="0 0 70 70" className="text-primary">
        <circle cx="35" cy="35" r="25" fill="none" stroke="currentColor" strokeWidth="8" opacity="0.3" />
        <circle
          cx="35"
          cy="35"
          r="25"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          transform="rotate(-90 35 35)"
          className="animate-donut-fill"
          style={{ "--donut-offset": "78", animationDelay: `${delay}s` } as React.CSSProperties}
        />
      </svg>
    </div>
  )
}

function FloatingPieChart({ delay, position }: { delay: number; position: string }) {
  return (
    <div
      className={`absolute ${position} animate-float opacity-20`}
      style={{ animationDelay: `${delay}s`, animationDuration: "11s" }}
    >
      <svg width="60" height="60" viewBox="0 0 60 60" className="text-primary">
        <circle cx="30" cy="30" r="25" fill="currentColor" opacity="0.3" />
        <path d="M30,30 L30,5 A25,25 0 0,1 55,30 Z" fill="currentColor" />
        <path d="M30,30 L55,30 A25,25 0 0,1 30,55 Z" fill="currentColor" opacity="0.6" />
      </svg>
    </div>
  )
}

function CombinedChartElement() {
  return (
    <svg width="400" height="300" viewBox="0 0 400 300" className="text-primary">
      {/* Bar chart base */}
      <rect x="50" y="180" width="40" height="100" fill="currentColor" opacity="0.4" />
      <rect x="110" y="140" width="40" height="140" fill="currentColor" opacity="0.5" />
      <rect x="170" y="100" width="40" height="180" fill="currentColor" opacity="0.6" />
      <rect x="230" y="120" width="40" height="160" fill="currentColor" opacity="0.5" />
      <rect x="290" y="80" width="40" height="200" fill="currentColor" opacity="0.7" />

      {/* Trend line */}
      <polyline
        points="70,160 130,120 190,80 250,100 310,60"
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.8"
      />

      {/* Data points */}
      <circle cx="70" cy="160" r="8" fill="currentColor" />
      <circle cx="130" cy="120" r="8" fill="currentColor" />
      <circle cx="190" cy="80" r="8" fill="currentColor" />
      <circle cx="250" cy="100" r="8" fill="currentColor" />
      <circle cx="310" cy="60" r="8" fill="currentColor" />
    </svg>
  )
}
