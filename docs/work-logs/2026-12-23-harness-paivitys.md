# 23.12.2026 · Harness-havaintojen arviointi ja päivitys

- Työ tehtiin 22.12.2026 ja istunto päätettiin 23.12.2026.
- Gitin HEAD istunnon päättyessä oli `47bf759`. Päivitys on paikallisessa työpuussa.
- [Istunnon käyttäjäpromptit](2026-12-23-harness-paivitys-prompts.md)

## Tavoite ja tulos

Arvioitiin viiden työlokin harness-havainnot ja toteutettiin niiden pohjalta sovittu päivitys. [Agenttiohjeet](../../AGENTS.md) kuvaavat käytössä olevan HTML/SVG-, TypeScript- ja Vite-toteutuksen sekä ohjaavat linkittämään pelipalautteen korvaamat storykohdat. Merkinnät lisättiin storyihin 12, 13 ja 15. Käynnistysprompti ja tekninen dokumentaatio ohjaavat nykyisiin lähteisiin.

[Asennus- ja testausohjeeseen](../install.md#paikalliset-tarkistukset) koottiin koontiajo, Windows-testiajon vianhaku ja Androidin vaaka-ajo. Playwright käyttää vaaka-ajoon uutta asetusta `KITTY_ANDROID_LANDSCAPE=1` ja tunnistaa myös aiemmissa työlokeissa käytetyn `KITTY_CAFE_LANDSCAPE=1`-asetuksen. Nykyinen `ellas-end-session` todettiin riittäväksi istunnon päätöstyönkulkuun. Uusia agentteja tai skillejä ei perustettu.

## Varmennukset ja jatko

- Rajatussa ajossa `npm.cmd run check` pysähtyi Noden testiajurin virheeseen `spawn EPERM`. Suora tilatestiajo läpäisi 155 testiä. Hyväksytyllä paikallisajolla koko koontitarkistus läpäisi. Lisäksi 48 selaintestiä läpäisi ja kaksi ohitettiin selainprofiilin perusteella.
- Keikkasalin ohjainten ja offline-uudelleenlatauksen testi läpäisi Android-emulaatiossa kummallakin vaaka-asetuksella. Molemmat kuvakaappaukset olivat 851 × 393 pikseliä. Ajot ja kuvat on kirjattu [edistymisraporttiin](../progress.md).
- Muokatuista dokumenteista tarkistettiin 45 paikallista Markdown-linkkiä ja ankkuria. `git diff --check` läpäisi. Istunnon päättämisen yhteydessä tarkistettiin työlokin ja promptiarkiston sisältö sekä linkit.
- Fyysisen Android-laitteen asennus- ja lentotilakoe on edelleen avoin. Kokeen vaiheet löytyvät [Android-asennusohjeesta](../install.md#ensilataus-androidilla).

## Harness-havainnot

- `npm.cmd run check` toisti aiemmissa lokeissa kuvatun aliprosessiongelman. Suora tilatestiajo rajasi ongelman Noden testiajurin prosessikäynnistykseen, ja hyväksytty paikallisajo varmisti normaalin tarkistusketjun. Gitin omistajuusvirheen vianhakuun dokumentoitu komentokohtainen asetus toimi tässä työtilassa.
- Playwrightin yhden työntekijän täysi ajo kesti tässä istunnossa 10,2 minuuttia. Kumpikin kohdennettu vaaka-ajo valmistui alle minuutissa. Ajot käyttävät samaa esikatseluporttia, joten vaaka-ajot tehtiin koontiajon jälkeen peräkkäin.
