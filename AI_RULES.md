# AI Rules for Ideal Serviços

## Tech Stack
- **Framework**: React 18 with Vite
- **Routing**: React Router DOM v6
- **Styling**: Plain CSS with CSS custom properties (no CSS-in-JS, no Tailwind)
- **Language**: JavaScript (JSX)

## Project Structure
- `src/components/` - Reusable React components (Header, Footer, ServicePage)
- `src/pages/` - Page components (Home, Sobre, Servicos, etc.)
- `src/index.css` - All CSS styles with design tokens
- `src/main.jsx` - React entry point
- `src/App.jsx` - Router configuration

## Design System
- Colors: Blue primary (#0a1628), Accent (#2563eb), White surface
- Typography: Playfair Display (serif) for headings/brand, Inter (sans-serif) for body
- Spacing: 4px grid system
- All styles use CSS custom properties defined in :root

## Code Conventions
- Use functional components with hooks
- Use React Router `Link` component for internal navigation (never use `<a>` for internal links)
- Use `useLocation()` for active link detection
- Use IntersectionObserver for scroll reveal animations
- Keep components modular and reusable

## Important Notes
- This is a multi-page site simulated with React Router
- All images use Unsplash URLs as placeholders
- Forms are visual-only (no backend)
- SEO metadata is in each page component using Helmet or manual head tags
