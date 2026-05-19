# Laura Nobre — Site Institucional

Site institucional + landing de captação de leads para **Laura Nobre**, designer especializada em design de posts para redes sociais, identidade visual e apresentações.

## Stack

| Tecnologia | Uso |
|---|---|
| Next.js 16+ (App Router) | Framework |
| TypeScript strict | Linguagem |
| TailwindCSS v4 | Estilização |
| shadcn/ui (Base UI) | Componentes |
| Framer Motion | Animações |
| React Hook Form + Zod | Formulários |
| lucide-react | Ícones |
| next/font (Manrope) | Tipografia |

## Requisitos

- Node.js 18+
- npm 9+

## Setup local

```bash
# 1. Clone e instale as dependências
npm install

# 2. Crie o arquivo de variáveis de ambiente
cp .env.example .env.local
# Preencha os valores no .env.local (ver tabela abaixo)

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse `http://localhost:3000` — você será redirecionado para `/pt`.

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Sim | URL pública do site (ex: `https://lauranobre.design`) |
| `NEXT_PUBLIC_GA4_ID` | Não* | ID do Google Analytics 4 (ex: `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_META_PIXEL_ID` | Não* | ID do Pixel do Meta Ads |
| `META_CAPI_ACCESS_TOKEN` | Não* | Token de acesso da Meta Conversions API (server-side) |
| `META_TEST_EVENT_CODE` | Não | Código de teste da CAPI (opcional, para testes) |
| `N8N_WEBHOOK_URL` | Não* | URL do webhook N8N para receber leads e criar tasks no ClickUp |

*Não obrigatórias para rodar localmente, mas necessárias em produção para as integrações funcionarem.

### ClickUp
O ClickUp é configurado **via N8N**: o webhook N8N recebe o payload do lead (incluindo UTMs) e cria a tarefa no ClickUp internamente. Configure o fluxo no seu N8N com as credenciais da API do ClickUp e o `list_id` desejado.

## Deploy na Vercel

1. Push para o repositório GitHub
2. Importe o repositório em [vercel.com](https://vercel.com)
3. Configure todas as variáveis de ambiente nas configurações do projeto
4. A Vercel detecta automaticamente Next.js e faz o deploy

## Onde editar conteúdo

| O que editar | Onde |
|---|---|
| Textos PT-BR | `src/i18n/pt.ts` |
| Textos EN | `src/i18n/en.ts` |
| Textos ES | `src/i18n/es.ts` |
| Projetos do portfólio | `src/data/portfolio.ts` |
| Imagens do portfólio | `public/portfolio/projeto-01.jpg` etc. |
| Foto pessoal | `public/about/laura-nobre.jpg` |
| Paleta de cores | `src/app/globals.css` — variáveis CSS em `:root` e `.dark` |
| CNPJ | Substituir `__CNPJ__` em `src/i18n/pt.ts` e nas páginas legais |

## Estrutura de rotas

| URL | Descrição |
|---|---|
| `/pt` (ou `/en`, `/es`) | Home — 8 seções |
| `/pt/portfolio/[slug]` | Página individual de projeto |
| `/pt/contato` | Formulário de captação de lead |
| `/pt/obrigado` | Confirmação pós-envio |
| `/pt/privacidade` | Política de Privacidade LGPD |
| `/pt/termos` | Termos de Uso |
| `/pt/bio` | Página de links (estilo Linktree) |
| `/api/lead` | Recebe o form, dispara N8N + Meta CAPI |
| `/api/meta-event` | Endpoint isolado para Meta CAPI |

## Pendências antes de ir ao ar

- [ ] Substituir `__CNPJ__` pelo CNPJ correto em todos os documentos legais
- [ ] Adicionar imagens reais do portfólio em `public/portfolio/`
- [ ] Adicionar foto pessoal em `public/about/laura-nobre.jpg`
- [ ] Adicionar imagem OG em `public/og-image.jpg`
- [ ] Configurar `NEXT_PUBLIC_SITE_URL` com domínio final
- [ ] Configurar integrações (GA4, Meta Pixel, N8N) com credenciais reais
