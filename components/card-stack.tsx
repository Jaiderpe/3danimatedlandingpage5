"use client"

import type React from "react"
import { useEffect, useState, useRef } from "react"

interface CardStackProps {
  children: React.ReactNode[]
}

export function CardStack({ children }: CardStackProps) {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const checkDevice = () => {
      const isMobile = window.innerWidth < 1024
      setIsMobileOrTablet(isMobile)
      console.log("[v0] Device check - isMobileOrTablet:", isMobile, "width:", window.innerWidth)
    }
    checkDevice()
    window.addEventListener("resize", checkDevice)
    return () => window.removeEventListener("resize", checkDevice)
  }, [])

  // Desktop: regular grid layout
  if (!isMobileOrTablet) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {children.map((child, index) => (
          <div
            key={index}
            className="animate-slide-up bg-card rounded-xl border border-border overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {child}
          </div>
        ))}
      </div>
    )
  }

  // Each card has a fixed height and sticks at an incrementing top position
  // Later cards have HIGHER z-index so they appear ON TOP when scrolling up
  const totalCards = children.length

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      style={{
        // Container needs enough height for all cards to stack
        minHeight: `${totalCards * 280 + 400}px`,
      }}
    >
      <div className="max-w-md mx-auto px-4">
        {children.map((child, index) => {
          // Each card sticks 25px lower than the previous
          const stickyTop = 70 + index * 25
          // Later cards (higher index) get higher z-index to appear on top
          const zIndex = 100 + index

          console.log("[v0] Card", index, "stickyTop:", stickyTop, "zIndex:", zIndex)

          return (
            <div
              key={index}
              style={{
                position: "sticky",
                top: `${stickyTop}px`,
                zIndex: zIndex,
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  backgroundColor: "var(--card, #ffffff)",
                  borderRadius: "16px",
                  border: "1px solid var(--border, #e5e5e5)",
                  overflow: "hidden",
                  boxShadow: `0 ${4 + index * 2}px ${12 + index * 4}px rgba(0, 0, 0, ${0.08 + index * 0.02})`,
                  transform: "translateZ(0)", // Force GPU acceleration
                }}
              >
                {child}
              </div>
            </div>
          )
        })}
      </div>

      {/* Spacer at the end to allow full stacking scroll */}
      <div style={{ height: "50vh" }} aria-hidden="true" />
    </div>
  )
}
