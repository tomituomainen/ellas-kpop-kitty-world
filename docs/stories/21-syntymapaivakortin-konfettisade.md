# Story 21 · Syntymäpäiväkortin konfettisade

## Tavoite

Ellan syntymäpäiväkortissa sataa konfettia koko sen ajan, kun kortti on auki.

## Hyväksymiskriteerit

- Kortin voi sulkea painikkeella **Jatka leikkiä** tai ruksista. Kortista poistuu **Juhli uudestaan** -painike.
- Lahjan avaaminen toisella kerralla käynnistää syntymäpäiväkappaleen alusta.
- Konfetti sataa toistuvasti kortin yläreunasta alareunaan kortin ollessa auki myös vähennetyn liikkeen tilassa. Sade alkaa kortin avautuessa ja loppuu korttia suljettaessa. Tämä korvaa kortin aiemmat konfettipainikkeet.

## Riippuvuudet ja testit

[Story 20](20-lahjan-ja-keikan-musiikki.md). Tarkista kortin painikkeet, konfetin sijainti kahdessa animaation kohdassa, animaation toistuminen ja vähennetyn liikkeen tila työpöydällä sekä Android-emulaatiossa. Tarkista myös kappaleen aloitus, kun lahja avataan uudelleen.
