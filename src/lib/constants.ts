import { NavLink } from '@/types'

export const siteConfig = {
  name: 'Ideal',
  tagline: 'líder em serviços gerais',
  description: 'Referência em prestação de serviços gerais para condomínios residenciais em São Paulo.',
  url: 'https://idealservicos.com.br',
  navLinks: [
    { label: 'Início', href: '/' },
    { label: 'Sobre a Empresa', href: '/sobre' },
    {
      label: 'Serviços',
      href: '/servicos',
      children: [
        { label: 'Segurança', href: '/servicos/seguranca' },
        { label: 'Limpeza', href: '/servicos/limpeza' },
        { label: 'Portaria', href: '/servicos/portaria' },
        { label: 'Zeladoria', href: '/servicos/zeladoria' },
        { label: 'Manutenção Predial', href: '/servicos/manutencao' },
        { label: 'Administrativo', href: '/servicos/administrativo' },
        { label: 'Mensageiro', href: '/servicos/mensageiro' },
      ],
    },
    { label: 'Parceiros', href: '/parceiros' },
    { label: 'Trabalhe Conosco', href: '/trabalhe-conosco' },
    { label: 'Contato', href: '/contato' },
  ] as NavLink[],
  social: {
    instagram: 'https://www.instagram.com/idealservicos',
    linkedin: 'https://www.linkedin.com/company/idealservicos',
  },
}
