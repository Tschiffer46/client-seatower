# Havstornet — instruktioner för Claude

Brf Havstornets hemsida i Rydebäck. Redigeras av två bröder, Lasse (webmaster
sedan 2009) och Thomas, oftast genom att be dig. De är inte utvecklare: svara
på svenska, utan jargong, och säg vad som syns på sidan, inte vad koden gör.
`REDIGERA.md` är deras manual — håll den sann om du ändrar arbetsflödet.

## Var innehållet bor

**Allt innehåll står i `src/content/*.ts`.** En innehållsändring (text,
nyhet, bild, film, länk) ska bara röra filerna där och bildfilerna i
`public/assets/`. Rör inte sidkomponenterna i `src/pages/` för att ändra en
text. Tabellen i `REDIGERA.md` visar vilken fil som är vilken sida.

- Nyheter: nyaste överst i `nyheter`. Datum `ÅÅÅÅ-MM-DD`. `byggdagbok` är
  historik från 2009–2010; ändra inte i den utan att bli ombedd.
- Bilder i galleriet: lägg filen i `public/assets/gallery/`, kör
  `python3 scripts/bilder.py` (krymper till 1600 px, gör miniatyr i
  `thumbs/`, skriver ut raden till `bilder.ts`), lägg in raden med en
  bildtext. Kör skriptet även när någon laddat upp bilder direkt på GitHub.
  Galleriet grupperar på `datum`.
- Nyhetsbilder: krymp till max 1000 px (Pillow) innan de läggs i
  `public/assets/nyheter/`. Bilder från mobilen är 3–5 MB.
- HEIC (iPhone): konvertera till JPG; webbläsare utom Safari visar inte HEIC.
- Startsidans bild: `public/assets/hero.jpg`, ca 2000 px bred, liggande.

## Adresser

`src/routes.ts` listar alla sidor och de gamla WordPress-adresserna som
pekas om. En ny sida måste in i `ROUTES`, annars ger omladdning 404 — servern
är en ren nginx utan egen konfiguration, och `scripts/routes.mjs` lägger en
kopia av `index.html` i varje adress efter bygget.

## Innan du är klar

1. `npm ci` (första gången) och `npm run build` — måste gå igenom.
2. Titta på sidan: `npx vite preview` och en skärmdump i mobil- och
   datorbredd. Kontrollera att inget sticker ut i sidled.
3. Committa på en egen gren och öppna en pull request. Beskriv på svenska vad
   som ändrats *på sidan*. Den som bad om ändringen mergar; `main` deployar
   automatiskt till Hetzner via `.github/workflows/deploy.yml`.

## Gör inte

- Lägg inte till e-postadresser på havstornet.se eller seatower.se — de
  domänerna har ingen e-post (bara parkerade hos Loopia). Kontakt går via
  Google-formuläret i `sajt.ts`.
- Lägg inte ut namn, lägenhetsnummer eller bilder på grannar utan att den som
  ber om det har sagt att det är okej.
- Hitta inte på fakta om föreningen. Fråga hellre.
