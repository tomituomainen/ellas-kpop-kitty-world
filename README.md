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

Vedä esine hahmolle, huonekalulle tai vapaalle lattialle. Voit myös napauttaa ensin esinettä ja sitten kohdetta. Napauta kissaa silittääksesi. Kun hahmo tai esine on valittu, **Siirrä huoneeseen** avaa huonevalikon. Kello vaihtaa päivän vaihetta. Peli tallentaa toiminnan selaimeen.

## Määrittely ja jatkaminen

- [Visio](docs/game-vision.md)
- [Pelisuunnitelma](docs/game-design.md)
- [Mekaniikat](docs/game-mechanics.md)
- [Sisältökatalogi](docs/game-content.md)
- [Visuaalinen tyyli ja ääni](docs/art-direction.md)
- [Hyväksymiskriteerit](docs/acceptance-criteria.md)
- [Tekninen ympäristö](docs/technical-harness.md)
- [Käynnistys- ja jatkamispromptit](START-CODEX.md)
