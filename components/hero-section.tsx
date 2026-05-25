"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <header className="relative min-h-[80vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-card/20 via-background to-background" />
      
      {/* Decorative corner ornaments */}
      <div className="absolute top-8 left-8 w-16 h-16 border-t-2 border-l-2 border-primary/30" />
      <div className="absolute top-8 right-8 w-16 h-16 border-t-2 border-r-2 border-primary/30" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-b-2 border-l-2 border-primary/30" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-b-2 border-r-2 border-primary/30" />

      {/* Hotel Logo */}
      <div 
        className={`mb-6 transition-all duration-1000 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
      >
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-2 border-primary/30 shadow-2xl shadow-primary/20">
          <Image
            src="/overlook-logo.jpg"
            alt="Hotel Overlook 1870"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Hotel badge */}
      <div 
        className={`mb-6 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4'}`}
      >
        <span className="inline-block px-6 py-2 text-sm tracking-[0.3em] uppercase border border-primary/40 text-primary">
          Sistema Chamado de Cthulhu
        </span>
      </div>

      {/* Main title */}
      <h1 
        className={`font-serif text-5xl md:text-7xl lg:text-8xl text-center text-foreground tracking-tight transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <span className="block text-primary">Hotel Overlook</span>
        <span className="block text-3xl md:text-5xl lg:text-6xl mt-2 text-muted-foreground">1870</span>
      </h1>

      {/* Subtitle */}
      <div 
        className={`mt-6 flex items-center gap-4 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        <div className="h-px w-12 bg-primary/50" />
        <p className="text-lg md:text-xl tracking-[0.2em] uppercase text-muted-foreground">
          Enigmas & Horror Cósmico
        </p>
        <div className="h-px w-12 bg-primary/50" />
      </div>

      {/* Description */}
      <p 
        className={`mt-8 max-w-2xl text-center text-lg md:text-xl leading-relaxed text-muted-foreground transition-all duration-1000 delay-600 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      >
        O Hotel Overlook aguarda. Uma entidade maligna que se alimenta de culpa 
        e segredos sombrios. Você carrega o peso de seus erros passados — 
        e o hotel sabe. Desvende os enigmas antes que sua sanidade se esvaia.
      </p>

      {/* Warning text */}
      <p 
        className={`mt-4 text-sm tracking-wider text-destructive/80 transition-all duration-1000 delay-700 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        &quot;Aqueles cuja Sanidade chega a zero tornam-se parte do hotel...&quot;
      </p>

      {/* Decorative element - Eldritch symbol */}
      <div 
        className={`mt-10 transition-all duration-1000 delay-800 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}
      >
        <svg 
          className="w-16 h-16 text-primary/50" 
          viewBox="0 0 100 100" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1"
        >
          <circle cx="50" cy="50" r="45" strokeDasharray="4 4" />
          <circle cx="50" cy="50" r="35" />
          <circle cx="50" cy="50" r="25" strokeDasharray="2 2" />
          <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M82 18 L18 82" strokeOpacity="0.5" />
          <circle cx="50" cy="50" r="8" fill="currentColor" fillOpacity="0.3" />
        </svg>
      </div>

      {/* Scroll indicator */}
      <div 
        className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
      >
        <span className="text-xs tracking-widest uppercase text-muted-foreground">Adentre os mistérios</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent animate-pulse" />
      </div>
    </header>
  )
}
