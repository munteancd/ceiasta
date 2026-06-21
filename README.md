# 🔍 Ce-i asta?

PWA care identifică **orice din natură** dintr-o poză — insecte, păianjeni, plante,
ciuperci, fructe de pădure, pietre/minerale, animale. Auto-detect: pui poza, aplicația
își dă seama singură ce e și dă info în română (descriere, habitat, siguranță, curiozități)
+ jurnal local. Instalabilă pe telefon, offline-shell.

Unifică aplicațiile BugID + NaturID + RockID într-una singură.

⚠️ **Orientativ.** În special pentru **ciuperci**: sosiile toxice arată identic — nu mânca
pe baza aplicației. Avertizează la specii veninoase / toxice / minerale periculoase.

## Arhitectură
Frontend vanilla JS pe GitHub Pages → Cloudflare Worker `ceiasta-proxy` (ține cheia
Gemini) → Gemini (`gemini-2.5-flash` cu retry + fallback pe `gemini-2.0-flash`).
Un singur prompt universal clasifică subiectul și adaptează secțiunile răspunsului.

## Dezvoltare
```
npm install
npm test           # unit tests (vitest)
cd worker && npx wrangler deploy
```
