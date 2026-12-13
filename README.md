# Portfólio Vitor Almeida

Site profissional de uma página: React 19, TypeScript, Vite e Motion. O build gera HTML estático
(pré-renderizado), então o Google recebe o conteúdo pronto, sem depender de JavaScript.

## Rodando

```bash
npm install
npm run dev       # http://localhost:5190
npm run build     # typecheck, build e pré-renderização em dist/
npm run preview   # serve o build final em http://localhost:5191
```

## O que editar

| O que                                   | Onde                                             |
| --------------------------------------- | ------------------------------------------------ |
| Textos, serviços, projetos, FAQ, links  | `src/site.ts`                                    |
| Endereço final do site (SEO)            | `url` em `src/site.ts`                           |
| Telas do sistema de eventos             | `public/projetos/eventos-*.webp` (1920 x 1200)   |
| Verificação do Google Search Console    | `googleSiteVerification` em `src/site.ts`        |
| Cenas do painel do topo                 | `hero.pains` em `src/site.ts`                    |
| Cores e tipografia                      | `src/styles/base.css`                            |
| Imagem de compartilhamento (WhatsApp)   | `public/og.png` (1200 x 630)                     |

## Publicação

O site oficial fica na **Vercel**, em https://vitoralmeida.dev.br. O `vercel.json` define o comando
de build, a pasta `dist` e os cabeçalhos de cache e segurança.

A **Netlify** ficou só para redirecionar o endereço antigo (`portfoliovitoralmeida.netlify.app`) para o
novo, com redirecionamento permanente (301), configurado no `netlify.toml`.

Depois de publicar:

1. Confirme que `url` em `src/site.ts` é o endereço definitivo. Ele alimenta canonical, sitemap e Open Graph.
2. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie `/sitemap.xml`.
3. O site não informa cidade de propósito. Se um dia quiser aparecer em buscas locais
   ("desenvolvedor de sistemas em <cidade>"), o caminho é um Perfil da Empresa no Google, que funciona
   separado do site.

## SEO já incluído

- HTML pré-renderizado, um `h1`, hierarquia de títulos e texto real em todas as seções
- `title`, `description`, canonical, Open Graph e Twitter Card
- Dados estruturados (JSON-LD): `Person`, `ProfessionalService`, `WebSite` e `FAQPage`
- `sitemap.xml` e `robots.txt` gerados no build
- Fonte auto-hospedada com preload, sem requisição a terceiros
- Animações respeitam `prefers-reduced-motion`

## Estrutura

```
src/
  site.ts            conteúdo e dados de contato
  seo.ts             tags do <head> e dados estruturados
  App.tsx            ordem das seções
  components/        uma pasta plana: cada seção com seu .tsx e .css
  styles/base.css    cores, tipografia, botões
scripts/prerender.mjs  gera o HTML estático, o sitemap e o robots
```
