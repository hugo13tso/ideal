import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { services } from '@/data/services'
import { generatePageMetadata } from '@/lib/metadata'
import { CTASection } from '@/components/sections/CTASection'

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) return {}
  return generatePageMetadata(
    service.title,
    service.pageDescription,
    `/servicos/${service.slug}`,
    [service.title.toLowerCase(), 'serviços para condomínios', 'gestão predial']
  )
}

export default function ServicoPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug)
  if (!service) notFound()

  return (
    <>
      <PageHero title={service.title} subtitle={service.desc} bgImage={service.img} breadcrumb={[{ label: 'Serviços', href: '/servicos' }, { label: service.title }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <Reveal>
              <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">{service.icon} {service.title}</span>
              <h2 className="mt-4 mb-6 text-3xl md:text-4xl font-light">Solução completa em <span className="text-accent">{service.title.toLowerCase()}</span></h2>
              <p className="text-white/50 leading-relaxed mb-8">{service.pageDescription}</p>
              <h3 className="text-lg font-semibold mb-4">Benefícios</h3>
              <ul className="space-y-3 mb-8">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-white/50">
                    <span className="text-accent mt-0.5">✓</span>
                    {b}
                  </li>
                ))}
              </ul>
              <Link href="/contato" className="btn-pill-primary">Solicitar Proposta</Link>
            </Reveal>
            <Reveal direction="right">
              <div className="relative rounded-2xl overflow-hidden">
                <img src={service.img} alt={service.title} className="w-full h-auto rounded-2xl" />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/50 to-transparent" />
              </div>
              <div className="mt-8 p-6 bg-dark-800/50 border border-white/5 rounded-2xl">
                <h4 className="font-semibold mb-3">Aplicações</h4>
                <ul className="space-y-2">
                  {service.applications.map((a, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/40">
                      <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  )
}
