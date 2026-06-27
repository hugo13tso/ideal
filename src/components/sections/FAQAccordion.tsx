'use client'

import { useState } from 'react'
import { Reveal } from '@/components/animations/Reveal'

const faqs = [
  { q: 'Quais serviços a Ideal oferece?', a: 'A Ideal oferece serviços completos de gestão predial incluindo: segurança, limpeza, portaria, zeladoria, manutenção predial, serviços administrativos e mensageiro. Atendemos condomínios residenciais, comerciais e instituições.' },
  { q: 'Como é feita a contratação dos serviços?', a: 'Após o primeiro contato, realizamos uma visita técnica gratuita para avaliar as necessidades do seu condomínio. Em seguida, apresentamos uma proposta personalizada com escopo, valores e cronograma de implantação.' },
  { q: 'Quais são os prazos de atendimento?', a: 'Para urgências de manutenção, oferecemos atendimento em até 2 horas. Para implantação de serviços contratados, o prazo padrão é de 15 a 30 dias úteis.' },
  { q: 'A Ideal trabalha com condomínios de pequeno porte?', a: 'Sim! Atendemos condomínios de todos os portes, desde residenciais com poucas unidades até grandes complexos comerciais. Nossas soluções são personalizadas para cada necessidade.' },
  { q: 'Quais são as formas de pagamento aceitas?', a: 'Aceitamos pagamento via boleto bancário, transferência PIX, cartão de crédito e débito. Para contratos anuais, oferecemos condições especiais com desconto.' },
  { q: 'Como posso acompanhar a qualidade dos serviços?', a: 'Disponibilizamos um painel online para síndicos e gestores acompanharem em tempo real as atividades. Além disso, realizamos reuniões mensais de avaliação e enviamos relatórios detalhados.' },
]

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Dúvidas</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-light">Perguntas <span className="text-accent">frequentes</span></h2>
        </Reveal>
        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, i) => (
            <Reveal key={i} delay={i * 50}>
              <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${openIndex === i ? 'border-accent/30 bg-dark-800/50' : 'border-white/5 bg-dark-800/30 hover:border-white/10'}`}>
                <button onClick={() => setOpenIndex(openIndex === i ? null : i)} className="w-full flex items-center justify-between p-5 text-left">
                  <span className="font-medium text-white pr-4">{faq.q}</span>
                  <svg className={`w-5 h-5 text-accent flex-shrink-0 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-40' : 'max-h-0'}`}>
                  <p className="px-5 pb-5 text-sm text-white/50 leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
