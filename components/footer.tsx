export function Footer() {
  return (
    <footer className="px-6 py-12 border-t border-border">
      <div className="max-w-4xl mx-auto">
        {/* Decorative divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/30" />
          <svg className="w-8 h-8 text-primary/50" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="50" cy="50" r="20" />
            <circle cx="50" cy="50" r="35" strokeDasharray="4 4" />
            <path d="M50 15 L50 85 M15 50 L85 50" strokeOpacity="0.5" />
          </svg>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/30" />
        </div>

        {/* About section */}
        <div className="text-center mb-8">
          <h3 className="font-serif text-xl text-foreground mb-3">Sobre o Jogo</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Baseado no sistema de Chamado de Cthulhu, esta aventura se passa no Hotel Overlook — 
            uma entidade maligna que se alimenta da culpa e dos segredos de seus hóspedes. 
            Os investigadores devem confrontar seus passados sombrios enquanto lutam pela 
            sobrevivência psicológica e física contra forças além da compreensão humana.
          </p>
        </div>

        {/* Warning quote */}
        <div className="text-center mb-8 py-4 border-y border-border/50">
          <p className="text-sm italic text-muted-foreground">
            &quot;O hotel sempre soube. Ele esperou. E agora, você está aqui.&quot;
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 mb-8">
          <a 
            href="#" 
            className="text-sm text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase"
          >
            Regras do Sistema
          </a>
          <span className="text-border">|</span>
          <a 
            href="#" 
            className="text-sm text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase"
          >
            O Hotel Overlook
          </a>
          <span className="text-border">|</span>
          <a 
            href="#" 
            className="text-sm text-muted-foreground hover:text-primary transition-colors tracking-wider uppercase"
          >
            Chamado de Cthulhu
          </a>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            <span className="tracking-widest">HOTEL OVERLOOK - 1870</span>
            <span className="mx-3">|</span>
            <span className="opacity-70">Sua sanidade é sua responsabilidade</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
