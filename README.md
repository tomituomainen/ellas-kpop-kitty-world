# Ella's K-Pop Kitty World

Suomenkielinen kosketusohjattava nukkekotipeli Ellan 9-vuotissyntymäpäiväksi. Leiki kissakahvilassa, tee herkkuja keittiössä, järjestä popkeikka tai tutki Ellan kotia. Voit leikkiä omaan tahtiin.

## Käynnistä

```powershell
npm.cmd ci
npm.cmd run dev
```

Avaa http://localhost:5173. VS Codessa voit käynnistää pelin Chromessa myös F5:llä. Tuotantoversio kootaan komennolla `npm.cmd run build` hakemistoon `dist/`. Esikatsele sitä komennolla `npm.cmd run preview` osoitteessa http://localhost:4173. Näin voit kokeilla myös offline-toimintaa.

- [Asennus, testaus ja Android-ohje](docs/install.md)
- [Edistyminen ja julkaisutarkistus](docs/progress.md)
- [Toteutussuunnitelma](docs/implementation-plan.md)
- [Materiaalit](docs/materials.md)

## Julkaise GitHub Pagesiin

Jokainen `main`-haaran push julkaisee tuotantokoosteen GitHub Pagesiin tarkistusten läpäistyä. Ensimmäisellä kerralla varmista repossa **Settings → Pages → Build and deployment → Source → GitHub Actions**.

1. Aja muutokset paikallisesti `npm.cmd run check` ja varmista, että julkaistava sisältö ja materiaalien jakeluoikeudet on hyväksytty. Katso [materiaalien jakeluoikeudet](docs/materials.md#github-pages--jakeluoikeudet).
2. Työnkulku käynnistyy `main`-haaraan tehdystä commitista. Se ajaa lintin, tilatestit ja tuotantokoosteen; onnistunut ajo julkaisee koosteen.
3. Palautusta varten avaa GitHub-repossa **Actions → GitHub Pages → Run workflow**, valitse `main`, anna `revision`-kenttään aiemman hyväksytyn commitin koko tunniste ja valitse `publish`.
4. Tarkista ajon **Summary**-näkymästä **Julkaise**-työn onnistuminen, commit ja sivuston osoite.

Tarkat julkaisu-, palautus- ja Androidin offline-ohjeet ovat [asennusohjeessa](docs/install.md#github-pages--julkaisu).

## Leiki

Pidä tyhjää kohtaa hiirellä tai sormella painettuna, niin Ella liikkuu sitä kohti niin kauan kuin painallus jatkuu. Pystysuunta vaihtaa etu- ja taaemman tason, jos kulkukohta on vapaa. Tason voi vaihtaa myös vetämällä Ellan sallitulle kohdalle; kahvilan pöytä ja kodin sänky estävät siirtymisen omilla kohdillaan. Keikkasalissa ylätaso kulkee lavan kohdalla. Vasen, oikea, ylös ja alas -nuolinäppäimet toimivat tietokoneella. Huone vaihtuu, kun pidät painallusta reunaa kohti, kunnes Ella kulkee reitin yli. Voit myös vetää Ellan reunalle tai käyttää reittinuolta. Napauta esineitä ja toimintokohteita tavalliseen tapaan tai käytä lähietäisyydeltä löytyvää ✓-merkkiä, Enteriä tai välilyöntiä.

Vedä esine hahmolle, huonekalulle tai vapaaseen kohtaan. Voit myös napauttaa ensin esinettä ja sitten kohdetta. Korostus ja ✓ näyttävät sopivat pudotuskohteet heti valinnan tai vedon alussa. Tyhjän kohdan napautus peruu aktiivisen valinnan. Napauta kissaa silittääksesi. Ellan mukana kulkeva esine siirtyy huoneesta toiseen hänen mukanaan. **Puhelin** löytyy kellon vierestä jokaisessa huoneessa. Valitse **Soita kaverille** -näkymästä ystävä tai kissa. Ystävät tulevat kutsusta tai asiakkaiksi auki olevaan kahvilaan. Osa vieraista kulkee hiljaa edestakaisin lattialla. Valitse huoneessa oleva vieras ja napauta **Heippa** tai vedä vieras reunanuolelle. Hän poistuu huoneiden ulkopuolelle ja on taas kutsuttavissa puhelimella.

Yläpalkissa päivä ja pelin kellonaika näkyvät muodossa **Päivä 2 12:00**. Huonerivillä näkyy aamun, päivän, illan tai yön vaihe. Yksi näkyvissä pelattu minuutti vie kelloa kaksi tuntia eteenpäin. Aamu alkaa kello 06:00. Aamu, päivä, ilta ja yö kestävät kukin kolme minuuttia. Kaikki leikit ovat käytettävissä ympäri vuorokauden. Voit jatkaa selaimeen tallentuneesta kohdasta, kun palaat peliin.

Kissakahvilan voi avata vasemman laidan ulko-ovesta. Asiakkaat tulevat vapaisiin, puhtaisiin tuoleihin. Seuraavaa asiakasta yritetään tuoda minuutin välein. Tarjoa minuutin sisällä kahvia asiakkaan mukiin tai leivonnainen hänen lautaselleen. Asiakas lähtee minuutti saapumisestaan tai viimeisestä annoksesta. Puhelimella kutsuttu vieras voi jäädä leikkimään. Voit myös tarjota valmiin annoksen suoraan asiakkaalle. Pyyhi murut vitriinin liinalla, jotta seuraava asiakas voi istua samalle paikalle. Kahvia kaataessa pöydän eteen voi syntyä lammikko, jonka voi pyyhkiä liinalla tai mopilla. Valitse vieras ja napauta ovea tai vedä vieras ovelle, jos haluat hyvästellä hänet. Vieraat lähtevät myös, kun suljet kahvilan tai Ella käy nukkumaan.

Napauta vitriinin **Täydennä vitriini** -toimintoa, kun tarvitset lisää herkkuja tai astioita. Astianpesukoneeseen voi laittaa puhtaat tai likaiset mukit, lasit, lautaset ja ruokakupit, myös täytettyinä. Astia katoaa huoneesta heti. **Laita päälle** pesee koko kuorman ja tyhjentää astiat. **Tyhjennä kone** palauttaa pestyjä astioita vitriinin vapaisiin paikkoihin; loput odottavat koneessa. Vedä kissanruokapussi ruokakuppiin. Vedä kissa WC-ovelle tai käytä ✓-merkkiä. Ellan WC-merkki löytyy taaemmalta tasolta vasemman oven kohdalta.

Napauta keittiössä laitetta. Vedä ohjeen ainekset ja astia laitteeseen. Käynnistä valmistus napauttamalla valmistuspainiketta. Resepti-ikkuna kertoo neljän sekunnin ajan, löytyykö valmis annos työtasolta vai lattialta, ja sulkeutuu sitten. Tarjoa herkku Ellalle, vie se kahvilaan tai anna tähtikeksi kissalle. Hyllyltä saa lisää tavaroita painikkeella **Täydennä tarvikkeet**. Altaalla voi pestä kädet ja astiat sekä täyttää tyhjän lasin vedellä.

Keikkasalissa napauta lavan **Aloita keikka** -toimintoa tai vedä ensin ystävä lavalle. Keikan ohjaimet avautuvat pelialueelle. Niillä voit tanssia, pomppia ja kokeilla konfettia, savua ja kohoavia lieskoja. Lisää vettä saa baaritiskiltä. Seinän **Valot**-katkaisimesta voi vaihtaa viiden värin välillä. Vedä mikrofoni kissalle ja napauta kissaa, jos haluat sen laulavan uudelleen. Napauta vaaterekkiä ja valitse **Pue** tai **Palauta** vaihtaaksesi Ellan asuja ja asusteita.

Keikkamusiikki voi jatkua muissa huoneissa. Voit mykistää sen yläpalkista tai lopettaa keikan keikkasalissa.

Ellan kotona voi kokeilla huoneen kuvia napauttamalla. Lahjan avaaminen käynnistää syntymäpäiväkappaleen. Sängystä Ella voi herätä kesken päivän tai aloittaa uuden aamun. Sänkyyn mahtuu myös kissa. Napauta vaatetta kaapissa vaihtaaksesi Ellan asun. Risti-nollalauta avaa pelin tietokonetta vastaan.

## Määrittely ja jatkaminen

- [Visio](docs/game-vision.md)
- [Pelisuunnitelma](docs/game-design.md)
- [Mekaniikat](docs/game-mechanics.md)
- [Huonekohtaiset sijoittelusäännöt](docs/room-rules/README.md)
- [Sisältökatalogi](docs/game-content.md)
- [Visuaalinen tyyli ja ääni](docs/art-direction.md)
- [Hyväksymiskriteerit](docs/acceptance-criteria.md)
- [Tekninen ympäristö](docs/technical-harness.md)
- [Käynnistys- ja jatkamispromptit](START-CODEX.md)
