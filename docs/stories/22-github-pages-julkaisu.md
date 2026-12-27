# Story 22 · GitHub Pages -julkaisu

## Tavoite

Ella's K-Pop Kitty World avautuu Android Chromessa GitHub Pages -linkistä. Pelaaja voi lisätä pelin aloitusnäyttöön ja jatkaa leikkiä ilman verkkoyhteyttä, kun ensimmäinen lataus verkossa on valmistunut. Tavoiteosoite on `https://tomituomainen.github.io/ellas-kpop-kitty-world/`.

## Riippuvuudet ja julkaisupäätös

- [Story 05](05-pwa.md) toimittaa paikallisen PWA:n. [Story 20](20-lahjan-ja-keikan-musiikki.md) ja [Story 21](21-syntymapaivakortin-konfettisade.md) määrittelevät julkaistavan lahjan ja keikan musiikkitoiminnot.
- Repon ylläpitäjä tarkistaa, että GitHub-tilaus tukee Pagesia repon nykyisellä näkyvyydellä. Henkilökohtaisen repon Pages-sivusto on julkisesti avattavissa, vaikka repo olisi yksityinen. Käyttäjä hyväksyy julkisen sivuston ja julkaistavan version ennen ensimmäistä julkaisua. Mahdollinen tilaus- tai näkyvyysmuutos vaatii käyttäjän erillisen päätöksen. [GitHub Pagesin julkaisulähde ja näkyvyys](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- Käyttäjä vahvistaa ennen julkaisua, että pelin tervehdys ja muu henkilökohtainen sisältö sopivat julkiseen jakeluun. Tarkista viiden Suno-kappaleen jakeluoikeudet kappalekohtaisesti ja kirjaa päätös [materiaaliluetteloon](../materials.md). Jos kohdeversioon jää hyväksymätöntä sisältöä, julkaisu odottaa käyttäjän päätöstä hyväksytystä versiosta. Paikallinen Android-asennus on käytettävissä [USB-ohjeella](../install.md#ensilataus-androidilla).

## Hyväksymiskriteerit

1. GitHub Actions käynnistyy automaattisesti `main`-haaran pushista ja kokoaa kyseisen commitin. Työnkulun voi käynnistää myös käsin koontitarkistusta tai palautusta varten. Käytä projektin tukemaa Node LTS:ää, `npm ci`:tä, lintiä, tilatestejä ja tuotantokoostetta. Epäonnistunut tarkistus estää julkaisun. Pagesiin siirtyy vain `dist/`:n sisältö, jonka juuressa on `index.html`. Ajo kertoo julkaistun commitin ja sivuston URL:n. [GitHub Pagesin työnkulkuohje](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
2. HTTPS-sivu avautuu repon alihakemistosta ilman kirjautumista. Nykyiset suhteelliset polut toimivat myös paikallisessa koosteessa. Manifestin aloitusosoite ja sovelluksen rajaus, kuvakkeet, palvelutyöntekijä, kellon Web Worker sekä hyväksytyt ääni- ja kuvatiedostot latautuvat alihakemistosta. Ydinskenaarioissa ei ole puuttuvia tiedostoja, odottamattomia konsolivirheitä tai pakollisia ulkoisia ajonaikaisia pyyntöjä.
3. Ensilatauksen jälkeen asetuksissa näkyy **Valmis offline-leikkiin**. Peli avautuu Androidin aloitusnäytöltä lentotilassa, ja neljä huonetta, pelitilan tallennus, syntymäpäiväyllätys ja keikan ääni toimivat. Paikallisen esikatselun tallenne kuuluu omaan selainalkuperäänsä. Pagesissa tehty tallenne säilyy, kun peli päivitetään samassa osoitteessa.
4. Asennusohje kertoo, miten pelaaja avaa julkaisuosoitteen, asentaa pelin, kokeilee sitä lentotilassa ja ottaa uuden version käyttöön. Ylläpito-ohje kertoo, mistä julkaistu commit löytyy ja miten edellinen hyväksytty kooste julkaistaan tarvittaessa uudelleen. [Projektin julkaisukriteerit A09 ja A11–A14](../acceptance-criteria.md)

## Toteutusjärjestys

1. **Agentti ennen julkaisulupaa.** Valmistele automaattinen `main`-haaran julkaisutyönkulku ja testaa tuotantokooste paikallisesti polussa `/ellas-kpop-kitty-world/`. Tarkista julkaistavan koosteen tiedostoluettelo ja dokumentoi avoimet materiaalipäätökset.
2. **Käyttäjä ennen ensimmäistä julkaisua.** Hyväksy sivuston julkisuus ja julkaistava sisältö. Kun Pages on käytettävissä tilauksella, repon ylläpitäjä valitsee **Settings → Pages → Build and deployment → Source → GitHub Actions**, ellei lähdettä ole jo asetettu.
3. **Agentti hyväksynnän jälkeen.** Hyväksytty `main`-haaran push käynnistää julkaisun. Tarkista työnkulun tulos ja julkaisuosoite. Kirjaa julkaistu commit, työnkulkuajo, URL ja tarkistustulokset [edistymisraporttiin](../progress.md).

## Testit

| Ympäristö | Tarkistus |
| --- | --- |
| Paikallinen tuotantokooste | Aja `npm.cmd run check`. Tarjoa sama kooste lisäksi repon alihakemistosta. Tarkista manifesti, palvelutyöntekijän rajaus, kellon Web Worker, mediapolut (myös `kesäloma-mid.mp3`, jos mukana) ja offline-uudelleenlataus. |
| GitHub Actions ja julkaistu HTTPS-sivu | Tarkista ajo, commit ja artefakti. Avaa URL puhtaassa selainprofiilissa työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa. Tarkista neljä huonetta, kosketusohjaus, lahja, keikka ja offline-uudelleenlataus. Tarkista uuden koosteen käyttöönotto samassa osoitteessa ja aiemmin tallennetun pelitilan säilyminen. |
| Fyysinen Android-laite | Asenna Chrome-valikosta, odota offline-valmiutta, sulje peli ja avaa se lentotilassa aloitusnäytöltä. Tarkista kosketus, suunnanvaihto, ääni ja tallenteen säilyminen. Kirjaa laite ja selain sekä hyväksyntä erillään emulaatiosta. |
