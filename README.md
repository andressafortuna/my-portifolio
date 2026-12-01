## Portfólio | Andressa Fortuna 👩‍💻

Portfólio pessoal, agora em **Angular**, com visual novo (preto, verde `#CFE6A9` e rosa `#EF3567`).

🌐 https://andressa-dev.vercel.app/

## 🚀 Tecnologias

- **Angular 22** — standalone components, signals e prerender estático (SSG)
- **Tailwind CSS 4** — estilização via tokens de cor (CSS variables)
- **Bricolage Grotesque + JetBrains Mono** — fontes self-hosted (`@fontsource-variable`)
- **i18n próprio e leve** — PT-BR e EN, rotas `/pt` e `/en`, textos em `src/app/i18n/locales.ts`
- **Tema claro/escuro** — respeita o sistema e guarda a escolha em `localStorage`
- **Vercel** — deploy

## 📦 Como rodar localmente

```bash
npm install
npm start        # http://localhost:4200
```

Build de produção (gera HTML estático para `/pt` e `/en`):

```bash
npm run build    # saída em dist/andressa-portfolio/browser
```

## 🗂️ Estrutura

```
src/app/
├─ i18n/        textos PT/EN e serviço de idioma (title, meta, hreflang)
├─ theme/       serviço de tema claro/escuro
├─ data/        stack por categoria e links (e-mail, LinkedIn, GitHub)
├─ layout/      header (scroll-spy + menu mobile) e footer
├─ sections/    hero, marquee, about, experience, contact
├─ shared/      diretiva appReveal (animação de entrada ao rolar)
└─ pages/       home
```

## ✏️ Onde editar

- **Textos:** `src/app/i18n/locales.ts`
- **Tecnologias e links:** `src/app/data/stack.ts`
- **Cores:** variáveis no topo de `src/styles.css`
- **Nova página (ex.: Projetos):** adicionar as rotas em `src/app/app.routes.ts`

## ☁️ Deploy na Vercel

O `vercel.json` já aponta para `dist/andressa-portfolio/browser` e redireciona `/` para `/pt`.
Se o projeto na Vercel estava como Vite, troque o **Framework Preset** para *Angular* (ou deixe *Other*) em Settings → Build & Development.

## 🤝 Contato

📧 andressafortuna1@gmail.com
💼 [LinkedIn](https://www.linkedin.com/in/andressafortuna/)
