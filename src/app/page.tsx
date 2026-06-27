import Link from 'next/link'
import { Reveal } from '@/components/animations/Reveal'
import { Counter } from '@/components/ui/Counter'
import { company } from '@/data/company'
import { services } from '@/data/services'
import { TestimonialSlider } from '@/components/sections/TestimonialSlider'
import { FAQAccordion } from '@/components/sections/FAQAccordion'
import { CTASection } from '@/components/sections/CTASection'

const heroSlides = [
  { img: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?w=1920&h=1080&fit=crop', alt: 'Condomínio residencial moderno' },
  { img: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=1920&h=1080&fit=crop', alt: 'Equipe operacional Ideal' },
  { img: 'https://images.pexels.com/photos/1496318/pexels-photo-1496318.jpeg?w=1920&h=1080&fit=crop', alt: 'Portaria profissional' },
  { img: 'https://images.pexels.com/photos/2577003/pexels-photo-2577003.jpeg?w=1920&h=1080&fit=crop', alt: 'Manutenção predial' },
]

const industries = [
  { title: 'Condomínios Residenciais', desc: 'Soluções completas para condomínios de alto padrão.', img: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?w=800&h=600&fit=crop' },
  { title: 'Edifícios Comerciais', desc: 'Gestão integrada para espaços corporativos.', img: 'https://images.pexels.com/photos/1496318/pexels-photo-1496318.jpeg?w=800&h=600&fit=crop' },
  { title: 'Instituições de Saúde', desc: 'Serviços especializados para hospitais e clínicas.', img: 'https://images.pexels.com/photos/263404/pexels-photo-263404.jpeg?w=800&h=600&fit=crop' },
  { title: 'Educação', desc: 'Ambientes seguros e limpos para instituições de ensino.', img: 'https://images.pexels.com/photos/289740/pexels-photo-289740.jpeg?w=800&h=600&fit=crop' },
]

const stories = [
  { tag: 'Sustentabilidade', title: 'Projeto de construção sem fósseis impulsionando sustentabilidade', desc: 'O projeto Zero Emission demonstra os benefícios de práticas sustentáveis.', img: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=600&h=400&fit=crop' },
  { tag: 'Segurança', title: 'Criando espaços seguros juntos: abordagem da Ideal', desc: 'A estratégia de ESG transforma a segurança no trabalho.', img: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?w=600&h=400&fit=crop' },
  { tag: 'Inovação', title: 'Nova base para operações de gestão predial baseada em dados', desc: 'A Ideal elevou o papel dos dados na entrega de novos objetivos.', img: 'https://images.pexels.com/photos/3184293/pexels-photo-3184293.jpeg?w=600&h=400&fit=crop' },
]

const insights = [
  { type: 'Relatório', title: 'Previsão de Gestão de Instalações: A lacuna de desempenho', img: 'https://images.pexels.com/photos/1036936/pexels-photo-1036936.jpeg?w=600&h=400&fit=crop' },
  { type: 'Blog', title: 'A (R)evolução do Trabalho: Reimaginando a presença', img: 'https://images.pexels.com/photos/1496318/pexels-photo-1496318.jpeg?w=600&h=400&fit=crop' },
  { type: 'Insight', title: 'Locais de Trabalho em Evolução: Encontre seu espaço', img: 'https://images.pexels.com/photos/2577003/pexels-photo-2577003.jpeg?w=600&h=400&fit=crop' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={heroSlides[0].img} alt={heroSlides[0].alt} className="w-full h-full object-cover opacity-40" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-dark-900/40 via-dark-900/60 to-dark-900 z-10" />
        <div className="absolute inset-0 z-[5]">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-float" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
        </div>
        <div className="relative z-20 max-w-[1400px] mx-auto px-6 lg:px-8 pt-32 pb-20">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-full text-xs font-semibold text-accent uppercase tracking-[0.15em] mb-8 animate-fadeInUp">
              ★ Líder em serviços gerais
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-[1.05] mb-6 animate-fadeInUp animation-delay-200" style={{ opacity: 0 }}>
              Fazemos espaço para pessoas e negócios <em className="font-serif italic text-accent">florescerem</em>
            </h1>
            <p className="text-lg md:text-xl text-white/50 max-w-xl mb-10 leading-relaxed animate-fadeInUp animation-delay-300" style={{ opacity: 0 }}>
              {company.fullDescription}
            </p>
            <div className="flex gap-4 flex-wrap animate-fadeInUp animation-delay-400" style={{ opacity: 0 }}>
              <Link href="/contato" className="btn-pill-outline group">
                Solicitar Proposta
                <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14m-7-7l7 7-7 7" /></svg>
              </Link>
              <Link href="/sobre" className="btn-pill bg-transparent border border-white/15 text-white/70 hover:text-white hover:border-white/30">
                Conheça a Ideal
              </Link>
            </div>
          </div>
          <div className="flex gap-12 mt-20 pt-8 border-t border-white/10 animate-fadeInUp animation-delay-500" style={{ opacity: 0 }}>
            <div>
              <div className="font-serif text-4xl font-bold text-white"><Counter value={company.stats.condominios} suffix="+" /></div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">Condomínios</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-white"><Counter value={15} suffix=" mil+" /></div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">Colaboradores</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-white"><Counter value={company.stats.anosExperiencia} suffix="+" /></div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">Anos</div>
            </div>
            <div>
              <div className="font-serif text-4xl font-bold text-white"><Counter value={company.stats.satisfacao} suffix="%" /></div>
              <div className="text-xs text-white/40 mt-1 uppercase tracking-wider">Satisfação</div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/30 text-xs uppercase tracking-widest animate-bounce">
          Scroll
          <div className="w-px h-8 bg-gradient-to-b from-accent to-transparent" />
        </div>
      </section>

      {/* Services */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Nossas Soluções</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Serviços construídos ao redor das<br /><span className="text-accent">necessidades do cliente</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.slice(0, 6).map((s, i) => (
              <Reveal key={s.slug} delay={i * 100}>
                <Link href={`/servicos/${s.slug}`} className="group block bg-dark-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(96,165,250,0.1)]">
                  <div className="relative h-48 overflow-hidden">
                    <img src={s.img} alt={s.title} className="w-full h-full object-cover img-grayscale" />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-800/80 to-transparent" />
                  </div>
                  <div className="p-6">
                    <div className="text-2xl mb-3">{s.icon}</div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">{s.title}</h3>
                    <p className="text-sm text-white/40 leading-relaxed mb-4">{s.desc}</p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent group-hover:gap-2.5 transition-all">Saiba mais →</span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="text-center mt-12">
            <Link href="/servicos" className="btn-pill bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-accent/50 hover:bg-accent/10">
              Ver todos os serviços
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Indústrias</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Impulsionando desempenho em<br /><span className="text-accent">indústrias complexas</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {industries.map((ind, i) => (
              <Reveal key={i} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer">
                  <img src={ind.img} alt={ind.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/40 to-transparent group-hover:from-dark-900/95 transition-all duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold mb-1">{ind.title}</h3>
                    <p className="text-sm text-white/40 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">{ind.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stories */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Histórias de Clientes</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Histórias reais, <span className="text-accent">impacto real</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {stories.map((story, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group bg-dark-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500">
                  <div className="relative h-48 overflow-hidden">
                    <img src={story.img} alt={story.title} className="w-full h-full object-cover img-grayscale" />
                  </div>
                  <div className="p-5">
                    <span className="inline-block px-3 py-1 bg-accent/10 text-accent text-[10px] font-semibold uppercase tracking-wider rounded-full mb-3">{story.tag}</span>
                    <h3 className="text-sm font-semibold leading-snug mb-2">{story.title}</h3>
                    <p className="text-xs text-white/30 leading-relaxed">{story.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insights */}
      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Insights Estratégicos</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Últimas <span className="text-accent">notícias</span></h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {insights.map((ins, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group bg-dark-800/50 border border-white/5 rounded-2xl overflow-hidden hover:border-accent/30 transition-all duration-500 cursor-pointer">
                  <div className="relative h-44 overflow-hidden">
                    <img src={ins.img} alt={ins.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] font-semibold text-accent uppercase tracking-wider">{ins.type}</span>
                    <h3 className="text-sm font-semibold mt-2 leading-snug group-hover:text-accent transition-colors">{ins.title}</h3>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* FAQ */}
      <FAQAccordion />

      {/* CTA */}
      <CTASection />
    </>
  )
}
