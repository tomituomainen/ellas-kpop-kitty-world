# 28.12.2026 · Kahvilan vieraat ja Ellan ulkoasu

## Tavoite

Rajaa vieraiden saapuminen puhelukutsuihin ja avoimeen kahvilaan. Tarkista asiakkaiden minuutin vuorot, päivitä hyvästelyviestit ja korjaa kellon nollaus. Selvitä istuvan hahmon vieressä näkyvä keltainen laatikko ja vaalenna Ellan hiukset.

## Toteutus

- [Story 23](../stories/23-kahvilan-avaaminen-ja-vieraat.md) · Ihmisvieraat aloittavat huoneiden ulkopuolella. Auki oleva kahvila ottaa ensimmäisen asiakkaan heti ja yrittää tuoda uuden asiakkaan vapaaseen, puhtaaseen tuoliin minuutin välein. Kahvilasta ja reunanuolella lähtenyt vieras siirtyy huoneiden ulkopuolelle kannettavineen. Aiemmassa toteutuksessa kahvilasta lähtenyt hahmo siirrettiin keittiöön. Tallenneversio 3 säilyttää kalusteisiin sijoitetut vieraat ja aktiiviset asiakkaat. Vapaat ihmisvieraat palaavat vanhasta tallenteesta kutsuttaviksi.
- Asiakas lähtee minuutti saapumisestaan tai viimeisestä annoksesta. Tuolin vaihto ja lattialle siirtyminen säilyttävät ajastimen. Puhelimella kutsutulla vieraalla ei ole asiakasajastinta. Uudet hyvästelyt ovat **Ei tänään herkkuja. Nähdään Ella!** ja **Maistuvat herkut. Kiitos Ella, nähdään!**
- [Story 18](../stories/18-vuorokausi-tallennus-ja-varmennus.md) · Kellon nollaus pysäyttää vanhan Web Workerin ja käynnistää uuden. Näkyvän pelin kellonäytteet ohjaavat sekä vuorokautta että kahvilaa ilman pelaajan toimia.
- [Story 24](../stories/24-kahvilan-astiat-ja-poistumisovi.md) · Kuvan keltainen laatikko oli puhtaan tarjoilupaikan kuvake. Se poistettiin. Kattaus ja murut näkyvät edelleen, ja sopiva tarjoilupaikka saa ✓-merkin valinnan ja vedon aikana.
- Ellan yhteinen hiusväri on lämpimän vaalea. Sama väri näkyy pelihahmossa ja asuesikatseluissa. [Visuaalinen tyyli](../art-direction.md)

## Varmennukset ja seuraava askel

- `npm.cmd run lint`, `npm.cmd run build` ja `git diff --check` läpäisivät. Viimeisessä tila- ja sääntötestiajossa läpäisi 191 testiä. Ajo tehtiin TypeScript-käännöksen jälkeen komennolla `node --experimental-test-isolation=none --test .delivery-cache/unit/tests/state.test.js`.
- Vieraiden saapumisen 14 kohdennettua selaintestiä läpäisivät työpöydällä ja Androidin vaakaemulaatiossa. [Saapuminen](../../test-results/vieraiden-saapuminen-varmennus/)
- Kahvilan ja kellon kohdennetut tarkistukset läpäisivät työpöydällä ja Androidin vaakaemulaatiossa. Kahvilatesti läpäisi myös pystyemulaatiossa. Tuotantokoosteella aidon kellon kokeessa Sumi poistui 60,23 sekunnissa, Nova saapui ja puhelimella kutsuttu Aava jäi. [Minuuttiajastus](../../test-results/kahvilan-minuuttiajastus/) · [Kellon nollaus](../../test-results/kellon-nollaus/)
- Tarjoilukuvakkeen yhdeksän kohdennettua selaintestiä läpäisivät. Istuvan asiakkaan kattaus, tarjoilu ja siivous tarkistettiin työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa. [Kuvakaappaukset](../../test-results/tarjoilupaikan-kuvake/) · [Pystynäkymä](../../test-results/tarjoilupaikan-kuvake-pysty/)
- Ellan hiusvärin tarkistuksessa vaatekaapin ja vaaterekin neljä selaintestiä läpäisivät. Kodin erillinen viimeistelytesti pysähtyi työpöydällä lahjan korostukseen ja Androidin vaakaemulaatiossa pesun lähimerkkiin. Seuraava tekninen tarkistus on selvittää nämä kaksi kohtaa omassa selainajossa. [Hiusvärin kuvakaappaukset ja testitulokset](../../test-results/ellan-vaaleat-hiukset/)
- Fyysisten laitteiden tarkistus ja julkaisu ovat avoimia. Muutokset ovat paikallisessa työpuussa, HEAD `eebc65a`.

## Harness-havainnot

- [Selaintestin](../../tests/game.e2e.ts) kellon nollaus avasi ensin Asetukset, jolloin sama `data-action="reset"` löytyi sekä yläriviltä että asetuksista. Playwright pysähtyi kahteen osumaan ennen nollauksen tarkistusta. Testissä käytettiin pelin ylärivin nollauspainiketta ja tarkistettiin, että käynnissä on yksi uusi Web Worker.
- [AGENTS.md](../../AGENTS.md) kuvaa GitHub Pages -julkaisun käsin käynnistettäväksi. [README](../../README.md) kuvaa myös automaattisen julkaisun `main`-haaran pushista. Ristiriita tuli vastaan, kun työ rajattiin paikalliseen varmennukseen. Ehdotus on yhtenäistää julkaisuohjeet nykyisen GitHub Actions -työnkulun kanssa erillisessä työssä.
