# Havstornet — seatower.schiffer.se

Brf Havstornets hemsida i Rydebäck. Ersätter WordPress-sidan på One.com
(november 2026).

- **Redigera:** se [`REDIGERA.md`](REDIGERA.md) (för människor) och
  [`CLAUDE.md`](CLAUDE.md) (för Claude).
- **Förhandsvisning:** https://seatower.agiletransition.se
- **Live (efter flytten):** https://seatower.schiffer.se

## Teknik

Vite + React 18 + TypeScript + Tailwind 3, react-router med riktiga adresser
(`/bilder`, inte `/#/bilder`). Ingen server-konfiguration behövs:
`scripts/routes.mjs` kopierar `index.html` till varje adress i
`src/routes.ts` efter bygget, inklusive de gamla WordPress-adresserna
(`/om`, `/filmer`, `/adress-kontakt`, `/nyhetsarkiv`, `/seatower`) som
pekar om till sina nya sidor. Gamla `/#/`-länkar skrivs om i `src/main.tsx`.

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # → dist/
npm run bilder     # krymp nya bilder + gör miniatyrer
```

## Deploy

Push till `main` → `.github/workflows/deploy.yml` bygger och rsyncar `dist/`
till `deploy@89.167.90.112:~/hosting/sites/client-seatower/dist/`, som en
`nginx:alpine`-container serverar bakom Nginx Proxy Manager.
Secrets: `SERVER_HOST`, `SERVER_USER`, `SERVER_SSH_KEY`.

## Innehållets ursprung

- Galleriet: 201 bilder från iWeb-sidan (2009–2013) och 32 från
  WordPress-sidan (2010–2025), med Lasses bildtexter.
- Nyheter och byggdagboken: WordPress-sidan, hämtade via dess REST-API
  2026-11-29.
- Inflyttning juli 2010, inte juni som WordPress-sidan sa: byggdagboken
  2010-07-09 skriver att inflyttningen börjar efter helgen.
