# Deploy no Vercel (Vite + React)

## 1) Rodar local
```bash
npm ci
npm run dev
```

## 2) Variável de ambiente (IMPORTANTE)
Este projeto usa Gemini via **Serverless Function** em `/api/gemini`.

No Vercel:
- Project → Settings → Environment Variables
- Adicione:
  - `GEMINI_API_KEY` = sua chave

> Não coloque a chave no front-end. Agora ela fica segura no servidor.

## 3) Deploy via CLI
```bash
npm i -g vercel
vercel login
vercel
vercel --prod
```

## 4) Deploy via GitHub
1. Suba esta pasta para um repositório no GitHub
2. No Vercel: Add New → Project → Import Git Repository
3. Garanta que o **Output Directory** é `dist` (Vercel normalmente detecta automaticamente)

Pronto.
