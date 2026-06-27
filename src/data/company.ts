import { TimelineItem, Differential } from '@/types'

export const company = {
  name: 'Ideal',
  tagline: 'líder em serviços gerais',
  fullDescription: 'Há mais de 20 anos, a Ideal é referência em prestação de serviços gerais para condomínios residenciais em São Paulo. Combinamos tradição, inovação e compromisso com a excelência para entregar soluções completas que transformam a gestão predial.',
  shortDescription: 'Referência em prestação de serviços gerais para condomínios residenciais em São Paulo.',
  address: 'Av. Paulista, 1000 — Sala 101, Bela Vista, São Paulo — SP, 01310-100',
  phone: '(11) 3000-0000',
  whatsapp: '(11) 99000-0000',
  email: 'contato@idealservicos.com.br',
  hours: 'Segunda a sexta: 08h às 18h | Sábado: 08h às 12h',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1976!2d-46.6551!3d-23.5632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzQ3LjUiUyA0NsKwMzknMTguNCJX!5e0!3m2!1spt-BR!2sbr!4v1710000000000',
  stats: {
    condominios: 250,
    colaboradores: 15000,
    anosExperiencia: 20,
    satisfacao: 98,
  },
  mission: 'Entregar serviços de excelência para condomínios residenciais, com foco em qualidade, segurança e atendimento humanizado, superando as expectativas dos nossos clientes.',
  vision: 'Ser a empresa líder e referência em serviços gerais para condomínios no Brasil, reconhecida pela inovação, compromisso e resultados.',
  values: 'Excelência, Integridade, Compromisso, Inovação, Respeito e Trabalho em Equipe.',
  timeline: [
    { year: '2003', title: 'Fundação', desc: 'Início das atividades com foco em limpeza e zeladoria para condomínios residenciais em São Paulo.' },
    { year: '2008', title: 'Expansão de Serviços', desc: 'Ampliação do portfólio com portaria, segurança e manutenção predial.' },
    { year: '2013', title: '100º Condomínio', desc: 'Alcançamos a marca de 100 condomínios atendidos com excelência.' },
    { year: '2018', title: 'Certificações', desc: 'Obtenção de certificações de qualidade e prêmios de gestão predial.' },
    { year: '2023', title: '250+ Condomínios', desc: 'Consolidação como referência com mais de 250 condomínios atendidos.' },
  ] as TimelineItem[],
  differentials: [
    { icon: '🛡️', title: 'Segurança Garantida', desc: 'Equipe treinada e certificada para garantir a segurança do seu condomínio.' },
    { icon: '⚡', title: 'Agilidade', desc: 'Atendimento rápido e eficiente para resolver qualquer necessidade.' },
    { icon: '✅', title: 'Profissionais Qualificados', desc: 'Colaboradores treinados, capacitados e motivados para entregar o melhor.' },
    { icon: '💎', title: 'Excelência', desc: 'Compromisso constante com a qualidade e satisfação dos clientes.' },
  ] as Differential[],
}
