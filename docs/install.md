# Käynnistys ja Android-asennus

## Paikallinen kokeilu

Käytä Node 22 LTS:n versiota 22.13 tai uudempaa tai Node 24 LTS:ää sekä mukana tulevaa npm:ää. Windowsin PowerShellissä voi käyttää `npm.cmd`-komentoa.

```powershell
npm.cmd ci
npm.cmd run dev
```

Avaa http://localhost:5173 tai paina VS Codessa F5 ja valitse **Avaa peli Chromessa**. `npm.cmd run check` ajaa lintin, tilatestit, typecheckin, tuotantokoosteen ja selaintestit. Selaintestit käyttävät asennettua Chromea. Edgeä varten aseta ensin `$env:KITTY_BROWSER = 'msedge'`. [Viten asennusohje](https://vite.dev/guide/) · [Playwrightin selaimet](https://playwright.dev/docs/browsers)

```powershell
npm.cmd run build
npm.cmd run preview
```

Avaa http://localhost:4173. Tämä ajaa saman staattisen version, joka pakataan ZIPiin. Käynnissä oleva esikatselu on suljettava ennen selaintestejä, koska testit käynnistävät oman esikatselunsa porttiin 4173. `npm.cmd run package` tekee tarkistetun paketin polkuun `release/ellas-kpop-kitty-world.zip`.

## Paikalliset tarkistukset

Aja tavalliseen varmennukseen `npm.cmd run check` tai paketin tekemiseen `npm.cmd run package`. Jos tarvitset kohdennetun selainajon lisäksi täydet tarkistukset, voit ajaa vaiheet erikseen.

```powershell
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

Build sisältää TypeScript-tarkistuksen. Jos olet tekemässä pakettia, aja kaikkien tarkistusten läpäistyä `node scripts/package.mjs`.

### Androidin vaakanäkymä

Playwrightin Android-profiili käyttää tavallisesti pystynäkymää. Alla oleva esimerkki ajaa keikkasalin ohjaintestin tuotantokoosteella 851 × 393 ‑vaakanäkymässä. Testi ottaa käyttöön myös vähennetyn liikkeen.

```powershell
$env:KITTY_ANDROID_LANDSCAPE = '1'
try {
    npm.cmd run test:e2e -- --project=android-emulaatio --grep 'Keikan ohjaimet' --workers=1 --output=test-results/keikkasali-vaaka
} finally {
    Remove-Item Env:KITTY_ANDROID_LANDSCAPE
}
```

Aiemmissa työlokeissa käytetty `KITTY_CAFE_LANDSCAPE=1` toimii edelleen samalla tavalla. Animaatiomuutoksissa varmista ruudulla näkyvä liike esimerkiksi vertaamalla sijaintia kahdessa animaation vaiheessa. Tarkista vähennetyn liikkeen tilassa toiminnolle määritelty liike tai vaihtoehtoinen näkyvä palaute. Kirjaa emulaatio ja fyysisen laitteen kokeilu erikseen.

### Windowsin vianhaku

- **`spawn EPERM` buildissa tai tilatesteissä.** Tarkista, missä vaiheessa aliprosessin käynnistys estyy. Rajaa tilatestien ongelmaa ajamalla `npm.cmd exec -- tsc -p tsconfig.test.json` ja onnistuneen käännöksen jälkeen `node .delivery-cache/unit/tests/state.test.js`. Jos ympäristö estää aliprosessit, uusi epäonnistunut normaalikomento ympäristön hyväksymällä paikallisajolla. Kirjaa vianrajaus ja normaalin komennon tulos erikseen.
- **Portti 4173 käytössä.** Tarkista `Get-NetTCPConnection -LocalPort 4173 -State Listen -ErrorAction SilentlyContinue`. Sulje oma esikatselu tai odota edellisen selaintestiajon päättymistä ja tarkista portti uudelleen ennen uutta ajoa.
- **Pitkä kosketuspainallus aikakatkaistaan rinnakkaisajossa.** Uusi sama testi samassa selainprofiilissa käyttäen testin nimen `--grep`-rajausta ja asetusta `--workers=1`. Kirjaa alkuperäinen aikakatkaisu ja uusinnan tulos.
- **Git ilmoittaa `dubious ownership`.** Varmista projektin tarkka polku ja käytä kyseisessä komennossa hakemistokohtaista asetusta. Esimerkki projektin juuresta: `git -c "safe.directory=$((Get-Location).Path -replace '\\','/')" status --short`.

## Ensilataus Androidilla

Tarjoa koko `dist/` yksityisenä staattisena sivustona HTTPS:n kautta tai käytä alla olevaa paikallista USB-yhteyttä. Säilytä kaikki tiedostot ja suhteelliset polut. Palvelutyöntekijä toimii HTTPS:llä tai laitteen localhostissa. [Palvelutyöntekijän selainvaatimukset](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)

USB-vaihtoehto edellyttää Android SDK Platform-Toolsia ja laitteessa hyväksyttyä USB-virheenkorjausta. Käynnistä tietokoneella tuotantoversion esikatselu. Yhdistä laite ja aja seuraavat komennot. [Androidin porttiohjaus](https://developer.android.com/develop/ui/views/layout/webapps/access-local-server)

```powershell
adb devices
adb reverse tcp:4173 tcp:4173
```

1. Avaa Android Chromessa http://localhost:4173 tai valitsemasi yksityinen HTTPS-osoite.
2. Jätä sivu auki, kunnes **Asetukset** näyttää **Valmis offline-leikkiin**. Pelaa hetki ja kokeile ääniä.
3. Valitse Chromen valikosta **Lisää aloitusnäyttöön** ja hyväksy asennus, jos Chrome näyttää sen. [Chromen Android-ohje](https://support.google.com/chrome/answer/9658361?co=GENIE.Platform%3DAndroid)
4. Sulje peli, irrota USB ja käynnistä kuvakkeesta lentotilassa. Tarkista neljä huonetta, ruokintaveto, keikan ääni, näytön kääntö ja pelitilan säilyminen. Jos laite tarjoaa vain pikakuvakkeen, varmista samalla tavalla, että se avaa oikean osoitteen offline-tilassa.
5. Jos käytit USB-yhteyttä, poista porttiohjaus komennolla `adb reverse --remove tcp:4173` ja sulje USB-virheenkorjaus, kun laitetesti on valmis.

## Päivitys ja tallennus

Tarjoa uusi kooste kokonaisena samassa osoitteessa. Chrome valmistelee uuden version, kun peli käynnistetään yhteyden ollessa auki. Sulje kaikki pelin ikkunat ja avaa peli uudelleen, jotta uusi versio saa ohjauksen. Tallenne ja varmuuskopio ovat Chrome-profiilin sivustodatassa samalla alkuperällä. Osoitteen, portin tai selainprofiilin vaihto avaa oman tallennustilansa. Sivustodatan tyhjennys poistaa paikallisen tallenteen ja offline-välimuistin. Tallenteen vienti on P1-idea.
