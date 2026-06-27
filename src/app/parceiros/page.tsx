import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { partners } from '@/data/partners'
import { generatePageMetadata } from '@/lib/metadata'
import { PartnersCarousel } from '@/components/sections/PartnersCarousel'

export const metadata: Metadata = generatePageMetadata(
  'Parceiros',
  'Construímos relacionamentos sólidos com condomínios, plataformas de recrutamento e instituições de apoio social.',
  '/parceiros',
  ['parceiros ideal', 'condomínios parceiros', 'recrutamento', 'CRAS']
)

export default function ParceirosPage() {
  return (
    <>
      <PageHero title="Nossos Parceiros" subtitle="Construímos relacionamentos sólidos com condomínios, plataformas de recrutamento e instituições de apoio social." bgImage="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=1920&h=600&fit=crop" breadcrumb={[{ label: 'Parceiros' }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Condomínios Parceiros</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Condomínios que confiam na <span className="text-accent">Ideal</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mt-4">Orgulhosamente atendemos dezenas de condomínios residenciais de alto padrão em São Paulo e região metropolitana.</p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {partners.condominios.map((nome, i) => (
              <Reveal key={i} delay={i * 50}>
                <div className="flex items-center justify-center p-6 bg-dark-800/50 border border-white/5 rounded-2xl min-h-[100px] hover:border-accent/30 transition-all duration-500">
                  <span className="font-serif text-base font-semibold text-white/60 text-center">{nome}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PartnersCarousel />

      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Recrutamento e Oportunidades</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Plataformas de <span className="text-accent">Recrutamento</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mt-4">Encontre vagas em condomínios parceiros ou candidate-se diretamente nas principais plataformas de emprego do Brasil.</p>
          </Reveal>
          <div className="flex items-center justify-center gap-8 flex-wrap mb-12">
            {partners.recruitment.map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="opacity-40 hover:opacity-100 transition-opacity duration-300">
                <img src={p.logo} alt={p.name} className="h-10 w-auto" />
              </a>
            ))}
          </div>
          <Reveal className="max-w-2xl mx-auto">
            <div className="p-8 bg-dark-800/50 border border-white/5 rounded-2xl text-center hover:border-accent/30 transition-all duration-500">
              <div className="text-3xl mb-4">🤝</div>
              <h3 className="text-lg font-semibold mb-3">Apoio Social — CRAS</h3>
              <p className="text-sm text-white/40 leading-relaxed">{partners.cras}</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-purple-500/5 to-accent/5" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">Quer ser um parceiro da <span className="text-accent italic">Ideal?</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mb-8">Entre em contato e descubra as vantagens de ter a Ideal cuidando do seu condomínio.</p>
            <Link href="/contato" className="btn-pill-primary">Fale Conosco</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
