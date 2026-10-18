# Mattesteg

[![CI](https://github.com/aitools365-wq/mattesteg/actions/workflows/ci.yml/badge.svg)](https://github.com/aitools365-wq/mattesteg/actions/workflows/ci.yml)

Forfatter: **GeirR.**

Første prototype for gratis øving i grunnleggende matematikk. Åpne `dist/index.html` direkte, eller kjør `node preview.cjs` og åpne http://localhost:4173.

22 temaer med et første utvalg ferdigheter fra 1.–10. trinn, seks oppgaver per øvingsøkt, visuell hjelp, hint, opplesning, enklere oppgaver, søkbart forklaringsbibliotek og foresattevisning. Fornavn, figur, fremgang og de fem siste fullførte kartleggingene lagres i localStorage på enheten; én elevprofil foreløpig. Eksisterende profiler og fremgang beholdes. Ingen eksterne biblioteker, fonter eller analyseverktøy.

Riktige førstesvar uten ekstra bilde/hint regnes som selvstendige svar. Feilsvar gjør resten av oppgaven støttet. Nødvendige illustrasjoner i selve oppgaven, for eksempel prikker som skal telles, er ikke ekstra hjelp. Forenklede oppgaver registreres med støtte. «Godt på vei» krever seks selvstendige svar fordelt på to spørsmålsvarianter; dette er en enkel progresjonsindikator, ikke dokumentert mestring. Faglig kvalitetssikring og utprøving med elever gjenstår.

## Teststykker og foreslått startpunkt

Velg «Finn mitt startpunkt» og et utgangspunkt fra 1. til 10. trinn. Hvert teststykke har 12 oppgaver: tre oppgaver i fire temaer. For 1.–2. trinn prøves fire grunnleggende talltemaer. For øvrige trinn prøves to aktuelle temaer og to forkunnskaper. Dette er en avgrenset stikkprøve, ikke en full prøve i klassetrinnets matematikk.

Rapporten skiller mellom selvstendige svar, riktige svar med støtte og oppgaver eleven gikk videre fra med forklaring eller «vet ikke». Det første prøvde temaet med færre enn tre selvstendige svar foreslås som startpunkt. Når alle er selvstendige, foreslås videre utforsking på valgt trinn fremfor å sende eleven tilbake til grunnlaget. Ukjente ferdigheter regnes aldri som bestått. Regelen er en foreløpig heuristikk, ikke en validert nivåplassering; flervalg gir også mulighet for gjetting.

Rapporten er tilgjengelig på startsiden og hos foresatte etter omlasting. Pågående økter kan fortsettes etter navigering så lenge siden er åpen, men lagres ikke over omlasting. Se [innholdsplanen](INNHOLD.md) for temaer, læreplankilder og gjenstående dekning.

Kjør `node checks.cjs` for kontroller av oppgavegeneratoren.

## Publisering på Vercel

Importer GitHub-repositoriet `aitools365-wq/mattesteg` i Vercel og bruk `main` som produksjonsgren. La Root Directory være prosjektroten (ikke `dist`). `vercel.json` setter Framework Preset til Other, hopper over installasjon, kjører `node ci.cjs` som byggkommando og publiserer filene i `dist` bare dersom kontrollene består. Ingen miljøvariabler eller database er nødvendig for denne versjonen.

Appen bruker ikke Sites-innlogging; innloggingskravet i den private Sites-prototypen kommer fra vertstjenesten. Tilgang til Vercel-versjonen styres av Vercel-prosjektets egne innstillinger. Lokal fremgang følger nettadressen og nettleseren, og flyttes ikke automatisk fra Sites til Vercel.

Konfigurasjonsreferanse: https://vercel.com/docs/project-configuration/vercel-json

## CI/CD

GitHub Actions kjører `node ci.cjs` ved push til `main`, ved pull requests mot `main` og ved manuell oppstart. Kontrollen sjekker JavaScript-syntaks, 22 000 reproduserbare matematikkoppgaver (inkludert desimaler og negative tall), kartleggingsreglene for alle ti trinn, Vercel-konfigurasjonen og at startsidefilene finnes. Kjør samme kommando lokalt før push.

Vercels GitHub-integrasjon håndterer forhåndsvisninger og produksjonspublisering når repositoriet er koblet til et Vercel-prosjekt. Vercel kjører kontrollene selv, slik at en feilet kontroll stopper den aktuelle publiseringen også uten beskyttet gren i GitHub. Workflowen trenger ingen hemmeligheter eller Vercel-token. Actions-versjoner er festet til commit-SHA; Dependabot foreslår oppdateringer månedlig.

Anbefalt GitHub-regel for `main`: krev pull request og statuskontrollen **Kontroller Mattesteg** før sammenslåing. Regelen må aktiveres i repositoriets innstillinger; workflowfilen alene hindrer ikke direkte push eller sammenslåing. CI erstatter ikke faglig kvalitetssikring eller testing med elever.

Neste utvikling: flere oppgavetyper (dra/plasser/bygg og fritekstsvar), bredere dekning per trinn, feilanalyse og alternative forklaringer, repetisjon etter tid, flere lokale elevprofiler, faglig kvalitetssikring og senere semesterprøver. Appen er tilgjengelig på https://mattesteg.vercel.app og skal være gratis for elever.
