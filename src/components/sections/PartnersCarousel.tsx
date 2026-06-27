'use client'

import { Reveal } from '@/components/animations/Reveal'

const partners = [
  { name: 'Ed. Aurora', location: 'Jardins, SP' },
  { name: 'Condomínio Vista Verde', location: 'Moema, SP' },
  { name: 'Torre Comercial SP', location: 'Paulista, SP' },
  { name: 'Residencial Parque', location: 'Pinheiros, SP' },
  { name: 'Edifício Horizonte', location: 'Vila Olímpia, SP' },
  { name: 'Conjunto Residencial Sol', location: 'Consolação, SP' },
  { name: 'Ed. Corporativo Elite', location: 'Faria Lima, SP' },
  { name: 'Condomínio Green Park', location: 'Itaim Bibi, SP' },
  { name: 'Torre Norte', location: 'Berrini, SP' },
  { name: 'Ed. Premium Suites', location: 'Brooklin, SP' },
  { name: 'Residencial Alto Padrão', location: 'Alto de Pinheiros, SP' },
  { name: 'Centro Empresarial', location: 'Av. Brasil, SP' },
]

export function PartnersCarousel() {
  const doubled = [...partners, ...partners]
  return (
    <section className="py-24 lg:py-32 bg-dark-800/30 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 mb-12">
        <Reveal className="text-center">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Nossos Parceiros</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-light">Condomínios que <span className="text-accent">confiam na Ideal</span></h2>
        </Reveal>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-dark-900 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-dark-900 to-transparent z-10" />
        <div className="flex gap-5 animate-[scroll_40s_linear_infinite]">
          {doubled.map((partner, i) => (
            <div key={i} className="flex-shrink-0 w-64 bg-dark-800/50 border border-white/5 rounded-xl p-6 hover:border-accent/30 transition-all duration-300 group">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <svg className="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 21h18M5 21V7l8-4v18M13 21V3l6 4v14" /><path d="M9 9h.01M9 13h.01M9 17h.01M17 9h.01M17 13h.01M17 17h.01" /></svg>
              </div>
              <h3 className="font-semibold text-sm mb-1 group-hover:text-accent transition-colors">{partner.name}</h3>
              <p className="text-xs text-white/30">{partner.location}</p>
            </div>
          ))}
        </div>
      </div>
      <style jsx>{`@keyframes scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
    </section>
  )
}
