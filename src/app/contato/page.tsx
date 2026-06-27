'use client'

import { PageHero } from '@/components/layout/PageHero'
import { Reveal } from '@/components/animations/Reveal'
import { company } from '@/data/company'

export default function ContatoPage() {
  return (
    <>
      <PageHero title="Fale Conosco" subtitle="Estamos prontos para atender você. Entre em contato e solicite uma proposta personalizada." bgImage="https://images.pexels.com/photos/1496318/pexels-photo-1496318.jpeg?w=1920&h=600&fit=crop" breadcrumb={[{ label: 'Contato' }]} />

      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Reveal>
              <h2 className="text-3xl md:text-4xl font-light mb-8">Envie sua <span className="text-accent">mensagem</span></h2>
              <form onSubmit={(e) => e.preventDefault()} className="bg-dark-800/50 p-8 border border-white/5 rounded-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-medium text-white/50 mb-2">Nome completo</label>
                    <input type="text" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="Seu nome" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-white/50 mb-2">Telefone</label>
                    <input type="tel" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="(11) 99999-9999" />
                  </div>
                </div>
                <div className="mb-5">
                  <label className="block text-xs font-medium text-white/50 mb-2">E-mail</label>
                  <input type="email" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="seu@email.com" />
                </div>
                <div className="mb-5">
                  <label className="block text-xs font-medium text-white/50 mb-2">Condomínio / Empresa</label>
                  <input type="text" className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all" placeholder="Nome do condomínio ou empresa" />
                </div>
                <div className="mb-5">
                  <label className="block text-xs font-medium text-white/50 mb-2">Serviço de interesse</label>
                  <select className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all appearance-none">
                    <option value="">Selecione...</option>
                    <option>Segurança</option>
                    <option>Limpeza</option>
                    <option>Portaria</option>
                    <option>Zeladoria</option>
                    <option>Manutenção Predial</option>
                    <option>Administrativo</option>
                    <option>Mensageiro</option>
                    <option>Serviços Completos</option>
                  </select>
                </div>
                <div className="mb-5">
                  <label className="block text-xs font-medium text-white/50 mb-2">Mensagem</label>
                  <textarea className="w-full px-4 py-3 text-sm text-white bg-dark-700/50 border border-white/10 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all min-h-[120px] resize-y" placeholder="Descreva sua necessidade..." />
                </div>
                <button type="submit" className="btn-pill-primary w-full justify-center">Enviar Mensagem</button>
              </form>
            </Reveal>
            <Reveal direction="right">
              <h3 className="text-xl font-semibold mb-6">Informações de <span className="text-accent">Contato</span></h3>
              <div className="space-y-5 mb-8">
                {[
                  { icon: '📍', label: 'Endereço', text: company.address },
                  { icon: '📞', label: 'Telefone', text: company.phone },
                  { icon: '💬', label: 'WhatsApp', text: company.whatsapp },
                  { icon: '✉️', label: 'E-mail', text: company.email },
                  { icon: '🕐', label: 'Horário', text: company.hours },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-accent text-lg">{item.icon}</span>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-1">{item.label}</div>
                      <div className="text-sm text-white/70">{item.text}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl overflow-hidden border border-white/5">
                <iframe src={company.mapEmbed} width="100%" height="250" style={{ border: 0 }} allowFullScreen loading="lazy" title="Mapa Ideal" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-dark-800/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-purple-500/5 to-accent/5" />
        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="font-serif text-3xl md:text-4xl font-light mb-4">Prefere <span className="text-accent italic">ligar?</span></h2>
            <p className="text-white/40 max-w-xl mx-auto mb-8">Ligue para {company.phone} e fale diretamente com nossa equipe comercial.</p>
            <a href="tel:+551130000000" className="btn-pill-primary">Ligar Agora</a>
          </Reveal>
        </div>
      </section>
    </>
  )
}
