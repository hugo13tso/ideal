import { Metadata } from 'next'
import Link from 'next/link'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { services } from '@/data/services'
import { generatePageMetadata } from '@/lib/metadata'

export const metadata: Metadata = generatePageMetadata(
  'Nossos Serviços',
  'Serviços completos de gestão predial para condomínios residenciais em São Paulo: segurança, limpeza, portaria, zeladoria, manutenção e mais.',
  '/servicos',
  ['serviços para condomínios', 'gestão predial', 'segurança limpeza portaria zeladoria manutenção']
)

export default function ServicosPage() {
  return (
    <>
      <PageHero title="Nossos Serviços" subtitle="Soluções completas de gestão predial para condomínios residenciais em São Paulo." bgImage="https://images.pexels.com/photos/2577003/pexels-photo-2577003.jpeg?w=1920&h=600&fit=crop" breadcrumb={[{ label: 'Serviços' }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Portfólio Completo</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Serviços especializados para<br /><span className="text-accent">cada necessidade do seu condomínio</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <Reveal key={s.slug} delay={i * 100}>
                <Link href={`/servicos/${s.slug}`} className="group block bg-dark-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(96,165,250,0.1)]">
                  <div className="relative h-56 overflow-hidden">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover img-grayscale" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-800/80 to-transparent" />
                    <div className="absolute top-4 left-4 text-3xl bg-dark-900/50 backdrop-blur-sm rounded-xl p-3">{s.icon}</div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed mb-4">{s.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent group-hover:gap-2.5 transition-all">Ver detalhes →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
