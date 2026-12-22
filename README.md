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

## Leiki

Kävele Ellalla nuolinäppäimillä tai pelialueen alla olevilla nuolipainikkeilla. Etualan lattiaan piirretyt nuolet näyttävät reitit huoneesta toiseen. Ylös vaihtaa taaemmalle tasolle samasta kohdasta, kun siinä on kulkutilaa. Kahvilan pöytä ja kodin sänky ovat tiellä omalla kohdallaan. Keikkasalissa ylös pääsee lavan kohdalla. Alas vie takaisin etualalle. Kun Ella pääsee toiminnon kohdalle, napauta ✓ tai paina Enteriä tai välilyöntiä. Huonevälilehdestä pääset suoraan huoneeseen Ellan kanssa.

Vedä esine hahmolle, huonekalulle tai vapaaseen kohtaan. Voit myös napauttaa ensin esinettä ja sitten kohdetta. Korostus ja ✓ näyttävät sopivat pudotuskohteet heti valinnan tai vedon alussa. Napauta kissaa silittääksesi. Kun esine tai toinen hahmo on valittu, **Siirrä huoneeseen** avaa huonevalikon. Kello vaihtaa päivän vaihetta. Peli tallentaa toiminnan selaimeen.

Kissakahvilassa voit laskea esineen tai kissan lattialle ja nostaa mukin pöydälle. Valitse **Täydennä vitriini** saadaksesi astiat hyllyille. Vedä kannu mukille, kakku tai muffinssi lautaselle ja kissanruokapussi ruokakuppiin. Vedä kissa WC-ovelle tai käytä ✓-merkkiä. Ellan WC-merkki löytyy taaemmalta tasolta vasemman oven kohdalta.

Keittiössä valitse **Tee herkkuja** tai napauta laitetta. Lisää ohjeen ainekset ja astia painikkeilla tai siirtämällä. Käynnistä valmistus napauttamalla valmista laitetta tai sen toimintotekstiä. Tarjoa herkku Ellalle, vie se kahvilaan tai anna tähtikeksi kissalle. Hyllyltä saa lisää tavaroita painikkeella **Täydennä tarvikkeet**. Altaalla voi pestä kädet ja astiat sekä täyttää tyhjän lasin vedellä.

Keikkasalissa valitse sivupaneelista **Ella lavalle** tai vedä ystävä lavalle. Käynnistä keikka painikkeella **Aloita keikka**. Keikan aikana voit tanssia, pomppia ja kokeilla konfettia, savua ja kohoavia lieskoja. Seinän **Valot**-katkaisimesta voi vaihtaa viiden värin välillä. Vedä mikrofoni kissalle ja napauta kissaa, jos haluat sen laulavan uudelleen. Poistumisovesta voi lähettää vieraan tai kissan kotiin. Napauta vaaterekkiä ja valitse **Pue** tai **Palauta** vaihtaaksesi Ellan asuja ja asusteita.

Ellan kotona valitse sängystä **Nukkumaan** tai napauta kirjaa lukemiseen. Puhelimesta voit soittaa Aavalle, ja kotiovella voit vilkuttaa hänelle heipat. Jumppamatolla Ella seisoo käsillään ja renkaissa hän keinuu. Dominolaatikosta voit avata maton, rakentaa oman radan ja kaataa sen.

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
