import { Metadata } from 'next'
import { siteConfig } from './constants'

export function generateHomeMetadata(): Metadata {
  return {
    title: `${siteConfig.name} — ${siteConfig.tagline} | Serviços para Condomínios em SP`,
    description: 'Ideal é referência em prestação de serviços gerais para condomínios residenciais em São Paulo. Segurança, limpeza, portaria, zeladoria, manutenção e mais.',
    keywords: [
      'serviços gerais para condomínios',
      'terceirização de portaria',
      'terceirização de limpeza para condomínios',
      'segurança para condomínios residenciais',
      'zeladoria predial',
      'manutenção predial em condomínio',
      'empresa de serviços para condomínios em São Paulo',
      'prestação de serviços condominiais',
    ],
    openGraph: {
      title: `${siteConfig.name} — ${siteConfig.tagline}`,
      description: 'Referência em prestação de serviços gerais para condomínios residenciais em São Paulo.',
      url: siteConfig.url,
      siteName: siteConfig.name,
      locale: 'pt_BR',
      type: 'website',
    },
  }
}

export function generatePageMetadata(
  title: string,
  description: string,
  path: string,
  keywords: string[] = []
): Metadata {
  return {
    title: `${title} | ${siteConfig.name}`,
    description,
    keywords,
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}${path}`,
      siteName: siteConfig.name,
      locale: 'pt_BR',
      type: 'website',
    },
  }
}
