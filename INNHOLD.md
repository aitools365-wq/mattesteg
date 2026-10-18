# Innhold og kartlegging

Forfatter: GeirR. Oppdatert 18. oktober 2026.

Dette er et første utvalg ferdigheter, ikke full læreplandekning eller standardiserte nivåprøver. Trinnet beskriver et faglig utgangspunkt; eleven kan velge fritt og hente inn grunnlag fra andre trinn. Oppgavene er egenutviklede med utgangspunkt i Udirs kompetansemål. Faglig kvalitetssikring av lærer og utprøving med elever gjenstår.

| Utgangspunkt | Temaer i appen | Eksempler på videre dekning som mangler |
| --- | --- | --- |
| 1.–2. | Mengder, tallinje, plassverdi, tiervenner, pluss, minus | Former, tid, penger, utforsking og større tallområder |
| 3. | Multiplikasjon som like grupper, meter og centimeter | Koordinatsystem, flere måleenheter og strategier |
| 4. | Divisjon og omkrets av rektangler | Måling kontra deling, romfigurer, mønstre og algoritmer |
| 5. | Brøk av en mengde, addisjon med lik nevner | Brøk på tallinje, ulike nevnere, uformelle likninger og tid |
| 6. | Addisjon/subtraksjon av desimaltall, rektangelareal | Symmetri, sirkler, volum, flere desimalstrategier |
| 7. | Negative tall, gjennomsnitt og median | Brøk/desimal/prosent-sammenhenger, ulikheter, budsjett og diagrammer |
| 8. | Lineære likninger, kvadrater og kvadratrøtter | Primtallsfaktorisering, uttrykk, funksjoner og sammensatte enheter |
| 9. | Pytagoras i rettvinklede trekanter, enkel sannsynlighet | Formlikhet, volum, spredningsmål og kritisk statistikk |
| 10. | Lineære modeller og stigningstall, ett trinn med prosentvis endring | Likningssett, polynomer, gjentatt vekst, lån og modellkritikk |

Omkrets på 4. trinn er vårt konkrete innsteg til geometri; læreplanen på dette trinnet vektlegger blant annet figuregenskaper. Systematisk areal- og omkretsarbeid er også knyttet til 6. trinn. Enkel sannsynlighet forekommer allerede på 5. trinn og videreføres her som et innsteg på 9. trinn. Plasseringen av temaer er vår pedagogiske gruppering og ikke en gjengivelse av en obligatorisk semesterplan.

## Kartleggingsregel

For hvert trinn prøves fire temaer, tre ganger hver. Fra 3. trinn brukes de to temaene på trinnet og inntil to forkunnskaper fra temaenes avhengigheter. Hvis én direkte forkunnskap også er et av de aktuelle temaene, hentes en tidligere forkunnskap. Rekkefølgen følger oppgavebankens progresjon. Utvalget dekker bare noen av forkunnskapene.

Tre riktige førstesvar uten ekstra støtte gir «prøvde oppgaver løst selvstendig» i rapporten. Ellers foreslås mer øving på temaet. Første usikre tema i prøvens rekkefølge foreslås som startpunkt. Rapporten anslår et øvingstema, aldri elevens samlede klassetrinn. Tidligere øvingspoeng inngår ikke i selve testresultatet. Etterpå prioriterer startsiden temaer fra siste rapport frem til seks nye selvstendige øvingssvar er registrert i hvert av disse temaene; dette er fortsatt bare en enkel veiviser.

## Kilder

Kontrollert mot Udir 18. oktober 2026:

- [Læreplan MAT01-05](https://www.udir.no/lk20/mat01-05)
- [3. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv22)
- [4. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv18)
- [5. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv19)
- [6. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv21)
- [7. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv17)
- [8. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv16)
- [9. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv15)
- [10. trinn](https://www.udir.no/lk20/mat01-05/kompetansemaal-og-vurdering/kv14)

## Verifisering

`node ci.cjs` kontrollerer 22 000 oppgaver med fast tilfeldig seed, yttergrenser i generatorene, norske svarformater, avhengigheter og kartleggingsutfall for alle trinn. Nettlesertest dekker en hel blandet kartlegging, desimalsvar, svar med hint, «vet ikke», anbefaling fra et påvist kunnskapshull, pause/fortsett, rapport etter omlasting og visuell brøkhjelp. Dette verifiserer programflyt og matematisk konsistens, ikke pedagogisk effekt.
