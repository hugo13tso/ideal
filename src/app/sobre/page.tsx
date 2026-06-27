import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { company } from '@/data/company'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata(
  'Sobre a Ideal',
  'Mais de 20 anos construindo confiança e excelência no atendimento a condomínios residenciais em São Paulo.',
  '/sobre',
  ['sobre a ideal', 'história da empresa', 'missão valores visão', 'empresa de serviços para condomínios']
)

export default function SobrePage() {
  return (
    <>
      <PageHero title="Sobre a Ideal" subtitle="Mais de 20 anos construindo confiança e excelência no atendimento a condomínios residenciais em São Paulo." bgImage="https://images.pexels.com/photos/1496318/pexels-photo-1496318.jpeg?w=1920&h=600&fit=crop" breadcrumb={[{ label: 'Sobre a Empresa' }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Nossa História</span>
              <h2 className="mt-4 mb-6 text-3xl md:text-4xl font-light">Tradição e inovação em serviços condominiais</h2>
              <p className="text-white/50 leading-relaxed mb-6">{company.fullDescription}</p>
              <p className="text-white/50 leading-relaxed mb-6">Ao longo de mais de duas décadas, crescemos nos tornando referência no mercado de serviços gerais para condomínios em São Paulo, atendendo centenas de conjuntos residenciais com um padrão elevado de qualidade.</p>
              <p className="text-white/50 leading-relaxed">Nosso time é formado por profissionais qualificados, treinados e motivados para entregar o melhor em cada serviço, desde a limpeza diária até a gestão administrativa completa.</p>
            </Reveal>
            <Reveal direction="right">
              <div className="relative rounded-2xl overflow-hidden">
                <img src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=600&h=500&fit=crop" alt="Equipe Ideal" className="w-full h-auto rounded-2xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { icon: '🎯', title: 'Missão', desc: company.mission },
              { icon: '🔭', title: 'Visão', desc: company.vision },
              { icon: '💎', title: 'Valores', desc: company.values },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="p-8 bg-dark-800/50 border border-white/5 rounded-2xl text-center hover:border-accent/30 transition-all duration-500">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                  <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Linha do Tempo</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Nossa <span className="text-accent">trajetória</span></h2>
          </Reveal>
          <Reveal className="relative pl-12 max-w-2xl mx-auto">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-white/10 to-transparent" />
            {company.timeline.map((item, i) => (
              <div key={i} className="relative pb-12 last:pb-0">
                <div className="absolute -left-12 top-1 w-3 h-3 bg-accent rounded-full border-[3px] border-dark-900 shadow-[0_0_10px_rgba(96,165,250,0.5)]" />
                <div className="font-serif text-2xl font-bold text-accent mb-2">{item.year}</div>
                <h4 className="text-lg font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Por que escolher a Ideal?</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Diferenciais <span className="text-accent">competitivos</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {company.differentials.map((d, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="p-6 bg-dark-800/50 border border-white/5 rounded-2xl hover:border-accent/30 transition-all duration-500">
                  <div className="text-2xl mb-4">{d.icon}</div>
                  <h4 className="font-semibold mb-2">{d.title}</h4>
                  <p className="text-sm text-white/40 leading-relaxed">{d.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-purple-500/5 to-accent/5" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">Quer conhecer a Ideal <span className="text-accent italic">de perto?</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mb-8">Fale conosco e descubra como podemos transformar a gestão do seu condomínio.</p>
            <Link href="/contato" className="btn-pill-primary">Fale com a Gente</Link>
          </Reveal>
        </div>
      </section>
    </>
  )
}
