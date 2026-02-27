# Advogado Ericelmo Cabral - Escritório de Alta Performance

Este projeto é uma aplicação React (Vite) pronta para ser hospedada na Vercel.

## Como Hospedar na Vercel

1.  **Crie um repositório GitHub** e envie este código.
2.  **Acesse a Vercel** (vercel.com) e importe o projeto.
3.  **Configurações de Build**:
    *   Framework Preset: `Vite`
    *   Build Command: `vite build`
    *   Output Directory: `dist`
4.  **Variáveis de Ambiente**:
    *   Adicione a variável `GEMINI_API_KEY` nas configurações do projeto na Vercel. Esta chave é necessária para a funcionalidade de geração de ícones e recibos com IA.

## Desenvolvimento Local

Para rodar localmente:

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

**Nota:** A funcionalidade de geração de ícones (`/api/generate-icon`) requer que você rode o servidor localmente com suporte a funções serverless (ex: `vercel dev`) ou configure um servidor proxy, pois agora ela reside em `api/generate-icon.ts` para compatibilidade com Vercel. O comando `npm run dev` apenas inicia o frontend Vite.

Para testar a API localmente, instale a Vercel CLI e rode:
```bash
vercel dev
```

## Estrutura do Projeto

*   `/src`: Código fonte do frontend (React).
*   `/api`: Funções Serverless para backend (Vercel Functions).
*   `/public`: Arquivos estáticos.
