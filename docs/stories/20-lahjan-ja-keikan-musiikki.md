# Story 20 · Lahjan ja keikan musiikki

## Tavoite

Ella kuulee oman syntymäpäiväkappaleensa avatessaan lahjan. Keikkasalissa soi neljän kappaleen valikoima, jota voi kuunnella myös muissa huoneissa.

## Hyväksymiskriteerit

- Lahjan napautus ja lähitoiminto avaavat juhlan ja käynnistävät `synttari-mid.mp3`-kappaleen. Juhlaääni saa etusijan käynnissä olevaan keikkamusiikkiin. [Story 21](21-syntymapaivakortin-konfettisade.md) poisti alkuperäisen **Juhli uudestaan** -painikkeen. Kappale alkaa alusta, kun lahjan avaa uudelleen.
- Keikka valitsee kappaleen satunnaisesti tiedostoista `halloween-mid.mp3`, `kesäloma-mid.mp3`, `kultaa-mid.mp3` ja `meow-mid.mp3`. Kappaleen päätyttyä soi toinen, kun keikka on käynnissä. Sama keikkakappale ei soi kahdesti peräkkäin.
- Keikkamusiikki jatkuu huoneenvaihdossa. **Lopeta keikka** pysäyttää sen. Mykistys ja välilehden piilottaminen keskeyttävät toiston, joka voi jatkua samasta kohdasta. Musiikki käyttää pelin äänenvoimakkuusasetusta.
- Viisi tiedostoa sisältyvät paikalliseen tuotantokoosteeseen ja toistuvat offline-valmiuden jälkeen. Julkaisu käsitellään erillisessä storyssa.

## Riippuvuudet

[Story 04](04-juhla.md), [Story 14](14-keikkasalin-vapaa-leikki.md) ja käyttäjän toimittamat viisi MP3-tiedostoa.

## Testit

Tarkista selaimessa lahja, uudelleentoisto, kappaleenvaihto, huoneenvaihto, mykistys ja keikan lopetus. Katkaise verkkoyhteys offline-valmiuden jälkeen ja varmista musiikin toisto sekä MP3-tavuvälipyyntö välimuistista.
