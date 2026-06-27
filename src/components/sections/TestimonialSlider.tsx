'use client'

import { useState, useEffect, useCallback } from 'react'
import { Reveal } from '@/components/animations/Reveal'

const testimonials = [
  { name: 'Maria Clara', role: 'Síndica — Ed. Aurora', text: 'A Ideal transformou a gestão do nosso condomínio. O atendimento é impecável e a equipe é extremamente profissional.', rating: 5 },
  { name: 'Roberto Santos', role: 'Administrador — Vista Verde', text: 'Contratamos limpeza e portaria. A qualidade superou nossas expectativas. Recomendo fortemente.', rating: 5 },
  { name: 'Ana Paula Ferreira', role: 'Gerente — Torre Comercial SP', text: 'A manutenção predial da Ideal é exemplar. Sempre com rapidez e eficiência. Nosso prédio nunca esteve tão bem cuidado.', rating: 5 },
  { name: 'Carlos Eduardo', role: 'Síndico — Residencial Parque', text: 'Com a Ideal, reduzimos custos mantendo a qualidade. Parceria de longa数据 data e muito satisfeitos.', rating: 5 },
]

export function TestimonialSlider() {
  const [current, setCurrent] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const next = useCallback(() => setCurrent((p) => (p + 1) % testimonials.length), [])
  const prev = useCallback(() => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length), [])

  useEffect(() => {
    if (!isAutoPlaying) return
    const interval = setInterval(next, 5000)
    return () => clearInterval(interval)
  }, [isAutoPlaying, next])

  return (
    <section className="py-24 lg:py-32 bg-dark-800/30">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <Reveal className="text-center mb-16">
          <span className="text-accent text-xs font-semibold uppercase tracking-[0.2em]">Depoimentos</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-light">O que nossos clientes <span className="text-accent">dizem</span></h2>
        </Reveal>
        <Reveal>
          <div className="relative max-w-3xl mx-auto" onMouseEnter={() => setIsAutoPlaying(false)} onMouseLeave={() => setIsAutoPlaying(true)}>
            <div className="bg-dark-800/50 border border-white/5 rounded-2xl p-8 md:p-12 text-center">
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" /></svg>
                ))}
              </div>
              <p className="text-lg md:text-xl text-white/70 italic leading-relaxed mb-8">&ldquo;{testimonials[current].text}&rdquo;</p>
              <div>
                <p className="font-semibold text-white">{testimonials[current].name}</p>
                <p className="text-sm text-white/40">{testimonials[current].role}</p>
              </div>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-accent/50 transition-all" aria-label="Anterior">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 19l-7-7 7-7" /></svg>
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'bg-accent w-6' : 'bg-white/20 hover:bg-white/40 w-2'}`} aria-label={`Depoimento ${i + 1}`} />
                ))}
              </div>
              <button onClick={next} className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-accent/50 transition-all" aria-label="Próximo">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
