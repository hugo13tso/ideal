'use client'

import { Metadata } from 'next'
import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { jobs } from '@/data/jobs'

export default function TrabalheConoscoPage() {
  return (
    <>
      <PageHero title="Trabalhe Conosco" subtitle="Faça parte da equipe que transforma a gestão predial em São Paulo." bgImage="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?w=1920&h=600&fit=crop" breadcrumb={[{ label: 'Trabalhe Conosco' }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-16">
            <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Oportunidades</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-light">Vagas <span className="text-accent">disponíveis</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mt-4">Encontre a vaga ideal para você. Trabalhe em condomínios de alto padrão com a melhor equipe de São Paulo.</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {jobs.map((job, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="p-6 bg-dark-800/50 border border-white/5 rounded-2xl hover:border-accent/30 transition-all duration-500 flex flex-col h-full">
                  <h3 className="text-lg font-semibold mb-2">{job.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-white/40 mb-3">
                    <span className="flex items-center gap-1">📍 {job.location}</span>
                    <span className="px-2 py-0.5 bg-accent/10 text-accent rounded-full">{job.type}</span>
                  </div>
                  <p className="text-sm text-white/40 leading-relaxed mb-4 flex-1">{job.summary}</p>
                  <a href={job.url} target="_blank" rel="noopener noreferrer" className="btn-pill-primary text-xs py-2.5 px-5 w-full justify-center">
                    Candidatar-se via {job.platform}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-light mb-4">Plataformas de <span className="text-accent">Recrutamento</span></h2>
            <p className="text-white/40 max-w-xl mx-auto">Candidate-se também diretamente nas principais plataformas de vagas do Brasil.</p>
          </Reveal>
          <div className="flex items-center justify-center gap-8 flex-wrap">
            {[
              { name: 'Catho', url: 'https://www.catho.com.br' },
              { name: 'InfoJobs', url: 'https://www.infojobs.com.br' },
              { name: 'Indeed', url: 'https://www.indeed.com.br' },
              { name: 'Gupy', url: 'https://www.gupy.io' },
            ].map((p, i) => (
              <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-dark-800/50 border border-white/5 rounded-xl hover:border-accent/30 transition-all duration-300 text-white/50 hover:text-white font-semibold">
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-light mb-4">Pré-<span className="text-accent">cadastro</span></h2>
            <p className="text-white/40 max-w-xl mx-auto">Preencha o formulário abaixo e entraremos em contato quando surgir uma vaga compatível com seu perfil.</p>
          </Reveal>
          <Reveal>
            <div className="max-w-2xl mx-auto bg-dark-800/50 p-8 border border-white/5 rounded-2xl">
              <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-medium text-white/50 mb-2">Nome completo</label>
                    <input type="text" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/50 mb-2">Telefone</label>
                    <input type="tel" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="(11) 99999-9999" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/50 mb-2">E-mail</label>
                  <input type="email" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="seu@email.com" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/50 mb-2">Cargo de interesse</label>
                  <select className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all appearance-none">
                    <option value="">Selecione...</option>
                    {jobs.map((j, i) => <option key={i}>{j.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-white/50 mb-2">Mensagem</label>
                  <textarea className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all min-h-[100px] resize-y" placeholder="Conte um pouco sobre sua experiência..." />
                </div>
                <button type="submit" className="btn-pill-primary w-full justify-center">Enviar Pré-cadastro</button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-dark-800/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <Reveal className="max-w-2xl mx-auto text-center">
            <div className="text-3xl mb-4">📄</div>
            <h3 className="text-lg font-semibold mb-3">Envio de Currículo</h3>
            <p className="text-sm text-white/40 leading-relaxed">Envie seu currículo para <span className="text-accent">rh@idealservicos.com.br</span> com o assunto &ldquo;Candidatura — [Nome do Cargo]&rdquo;. Agradecemos seu interesse em fazer parte da Ideal!</p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
