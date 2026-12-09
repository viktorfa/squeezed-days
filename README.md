# Inneklemte dager

Kildekoden til [inneklemtedager.no](https://www.inneklemtedager.no/): finn arbeidsdagene som ligger klemt mellom helger og helligdager, og se hvor lite ferie som skal til for lange fridager.

## Funksjoner

- Inneklemte dager for hvilket som helst år (påsken regnes ut, ikke slått opp i en tabell)
- Velg hvor mange arbeidsdager (1–5) mellom to fridager som regnes som inneklemt
- Egne fridager: julaften, nyttårsaften, onsdag før påske
- Turnus: tegn din egen turnus (1–6 uker), så regnes inneklemte dager ut fra den
- Langhelger, ukenummer og helårskalender
- Norsk og engelsk, og innstillingene lagres på enheten

## Utvikling

Krever Node 18 eller nyere.

```bash
npm install
npm run dev      # utviklingsserver
npm test         # tester for datologikken
npm run build    # bygger til build/, som firebase.json serverer
```

Datologikken ligger i `src/lib/` og har ingen avhengigheter; komponentene ligger i `src/components/`.
