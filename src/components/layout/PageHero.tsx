import Link from 'next/link'
import { Reveal } from '@/components/animations/Reveal'

interface PageHeroProps {
  title: string
  subtitle: string
  bgImage: string
  breadcrumb?: { label: string; href?: string }[]
}

export function PageHero({ title, subtitle, bgImage, breadcrumb = [] }: PageHeroProps) {
  return (
    <section className="relative min-h-[50vh] flex items-center overflow-hidden pt-24">
      <div className="absolute inset-0 z-0">
        <img src={bgImage} alt={title} className="w-full h-full object-cover opacity-30" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900/60 via-dark-900/80 to-dark-900 z-10" />
      <div className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-8 py-20">
        <Reveal>
          {breadcrumb.length > 0 && (
            <nav className="flex items-center gap-2 text-xs text-white/40 mb-6">
              <Link href="/" className="hover:text-accent transition-colors">Início</Link>
              {breadcrumb.map((item, i) => (
                <span key={i} className="flex items-center gap-2">
                  <span>/</span>
                  {item.href ? (
                    <Link href={item.href} className="hover:text-accent transition-colors">{item.label}</Link>
                  ) : (
                    <span className="text-white/70">{item.label}</span>
                  )}
                </span>
              ))}
            </nav>
          )}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light mb-4">{title}</h1>
          <p className="text-lg text-white/50 max-w-xl">{subtitle}</p>
        </Reveal>
      </div>
    </section>
  )
}
