# 2026-12-21 · Keikkasalin vapaa leikki

[Story 14](../stories/14-keikkasalin-vapaa-leikki.md) · [Keikkasalin säännöt](../room-rules/stage.md) · [Istunnon käyttäjäpromptit](2026-12-21-keikkasalin-vapaa-leikki-prompts.md) · Git HEAD `5f2754d`

## Tavoite ja tulos

Keikkasalista tehtiin paikka, jossa ensimmäisen keikan saa käyntiin helposti ja jossa voi vaihtaa tekemistä kesken esityksen. Kahvilasta käytettiin mallina pelialueen yhteydessä näkyvää palautetta ja keittiöstä seuraavan vaiheen osoittavaa toimintopainiketta.

- `ca2677d` toi ohjatun keikan. Ella tai ystävä menee lavalle, minkä jälkeen esityksen voi aloittaa ja lopettaa.
- `0d232e3` siirsi keikkaohjaimet huoneen toimintopaneeliin ja toi seinäkatkaisimen, tanssin, pomput, konfettisateen, savun, tulen, poistumisoven ja kaksi hattua.
- `8fdac0f` keskitti hahmojen tuomisen yhteiseen valikkoon sekä lähtemisen poistumisovelle. Ovi toimii myös kissoille. Vaaterekissä voi pukea ja palauttaa asuja ja asusteita. Rekki sai kolme uutta lava-asua, Felicia-maskin ja Felicia-lasit. Selainkokeet tarkistavat tehosteiden näkyvän liikkeen.
- `5f2754d` lisäsi sinisen, punaisen, keltaisen, vihreän ja valkean lavavalon, kohoavat puna-keltaiset lieskat sekä kissan mikrofonilaulun. Mikrofoni kulkee kissan mukana, ja laulu toistuu kissaa napauttamalla. Vanhan tallenteen pinkki valo palautuu valkeana.

## Varmennukset ja jatko

- Lopulliselle tuotantokoosteelle `npm.cmd run lint`, `npm.cmd test` (140 testiä) ja `npm.cmd run build` läpäisivät. Keikkasalin ja offline-käytön kohdennetuissa Playwright-ajoissa läpäisi kahdeksan testiä työpöydällä ja Androidin pystynäkymässä sekä yksi erillinen Androidin vaakatesti. Vaakatesti kattoi vähennetyn liikkeen, liekin kohoamisen sekä mikrofonin ja valon säilymisen offline-uudelleenlatauksessa. [Ajokomennot ja kuvat](../progress.md#21122026--lavavalot-kohoavat-lieskat-ja-kissan-mikrofoni)
- Vaaterekkivaiheen laajemmassa selainajossa läpäisi 39 testiä ja kaksi ohitettiin selainprofiilin mukaan. Kahvilan pöytätaso- ja mattotesti osui Android-emulaatiossa 45 sekunnin aikarajaan ja läpäisi yhden työntekijän uusinnassa. Viimeiset valo-, tuli- ja mikrofonimuutokset varmennettiin kohdennetuilla ajoilla.
- `node scripts/package.mjs` loi [paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip). Sen yhdeksän tiedostoa täsmäävät tuotantokoosteeseen. Paketin SHA-256 tarkistettiin lokia kirjoitettaessa, ja se oli `6dea9975952264eacdc3194c082e11226b3f02c51a2b72c6f459137b4d88fb51`.
- Fyysisen Android-laitteen kokeilu on avoin. Seuraava varmennus on kokeilla kohdelaitteella keikan käynnistystä, vaaterekin löytämistä, mikrofonin antamista kissalle ja offline-uudelleenlatausta. Matalassa vaakanäkymässä nimilappuja ja korkeimman pompun kohdalla osa hahmosta voi leikkautua pelialueen reunaan.

## Harness-havainnot

- Selaintesti hyväksyi aiemmin tanssille pelkän animaation nimen. Androidin vaaka-ajossa käytetty vähennetty liike saattoi silti pysäyttää näkyvän liikkeen. Istunnossa keikkasalin testiin lisättiin koordinaattien vertailu eri animaatiohetkillä. Ehdotus on käyttää samaa tarkistusta myös tulevien animaatiokorjausten hyväksynnässä. [Selaintestit](../../tests/game.e2e.ts)
- Androidin vaaka-ajon asetus `KITTY_CAFE_LANDSCAPE` löytyi edistymisraportista, vaikka sitä käytettiin tässä keikkasalille. Nimi vaikeutti asetuksen löytämistä huoneen perusteella. Ehdotus on koota näyttösuuntien asetukset samaan kohtaan testausohjeessa. [Testausohje](../install.md) · [Ajokomennot](../progress.md)
- Rajattu Windows-ajo pysäytti Node-testiajon ja Viten aliprosessit virheeseen `spawn EPERM`. Tilatestien suora ajo auttoi selvittämään virheitä, ja tuotantokooste sekä Playwright varmennettiin hyväksytyllä paikallisajolla. Git tarvitsi komentokohtaisen `safe.directory`-asetuksen. Kahdessa dokumentissa oli valmiiksi muita muokkauksia, joten committeihin otettiin niistä vain tämän työn osiot. Ehdotus on kuvata Windows-ajon oireet ja rajatut ajotavat testausohjeessa. [Testausohje](../install.md)
