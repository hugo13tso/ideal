import type { Metadata } from 'next'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Ideal — líder em serviços gerais | Serviços para Condomínios em SP',
  description: 'Ideal é referência em prestação de serviços gerais para condomínios residenciais em São Paulo. Segurança, limpeza, portaria, zeladoria, manutenção e mais.',
  keywords: ['serviços gerais para condomínios', 'terceirização de portaria', 'segurança para condomínios', 'empresa de serviços para condomínios em São Paulo'],
  openGraph: {
    title: 'Ideal — líder em serviços gerais',
    description: 'Referência em prestação de serviços gerais para condomínios residenciais em São Paulo.',
    url: 'https://idealservicos.com.br',
    siteName: 'Ideal',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
