  # Story 18 · Vuorokausi, tallennus ja varmennus

**Tila** · Toteutettu. Ajot ja laitevarmennuksen tila on kirjattu [edistymisraporttiin](../progress.md#25122026--vuorokausi-ja-tallennus).

## Tavoite

Pelaajana näen yhdellä silmäyksellä, mikä vuorokauden vaihe on menossa ja mitä se muuttaa. Voin jatkaa leikkiä myös illalla ja yöllä tai aloittaa aamun kotona sängystä. Kun palaan peliin, leikki jatkuu samasta vuorokauden kohdasta.

## Vuorokausi ja nukkuminen

- Uusi päivä alkaa aamusta. Yksi päivä kestää 12 minuuttia näkyvissä olevassa pelissä. Aamu, päivä, ilta ja yö kestävät kukin kolme minuuttia. Yöstä siirtyminen aamuun kasvattaa päivälaskuria kerran. Valaistus ja yläpalkin näyttö vaihtuvat vaiheen mukana kaikissa neljässä huoneessa.
- Yläpalkki näyttää päivän numeron ja vaiheen, esimerkiksi **Päivä 2 · Ilta**. Kellon napautus kertoo, että aika etenee leikkiessä, aamu tulee itsestään ja sängystä pääsee halutessaan suoraan aamuun. Poista kellon käsin vaihdettavat kellonajat. Kahvila, reseptit, keikka ja muut leikit ovat käytettävissä kaikissa vaiheissa.
- Kun Ella nukkuu, sängyn valikossa voi valita **Herää** tai **Aloita uusi aamu**. Herääminen säilyttää päivän ja sen hetkisen vaiheen. Uusi aamu aloittaa seuraavan päivän alusta, herättää Ellan ja säilyttää huoneiden järjestelyt. Samaa päivänvaihtoa käytetään yön päättyessä. Jos Ella nukkuu silloin, hän herää. Aamun valinta sulkeutuu heti, kun aamutoiminto on käytetty tai automaattinen aamu on jo herättänyt Ellan.
- Päivän vaihtumiseen ei liity leikkien nollausta. Jos keikka on käynnissä, vuorokauden vaihtuminen jatkaa sitä. Nukkuminen on vapaaehtoista. Päivän aikaa ei kerry taustalla, sivun ollessa suljettu tai sovelluksen ollessa keskeytettynä.
- Kellon näyttöön kuuluu pelin kellonaika tunnin tarkkuudella. Yksi näkyvissä pelattu minuutti siirtää kelloa kaksi tuntia. Vaiheet alkavat kello 06.00, 12.00, 18.00 ja 00.00. Näkyvän pelin aika kertyy myös ajastimen myöhästyessä.

## Tallennus ja yhteensopivuus

- Tallenna päivän numero ja kulunut peliaika päivän alusta. Johda vaihe samasta ajasta sekä tilalogiikassa että käyttöliittymässä. Päivitä aikaa deterministisesti kuluneesta näkyvän pelin ajasta. Testeissä käytetään ohjattavaa aikaa. Tallenna pelitoimintojen ja vaiheenvaihtojen yhteydessä sekä näkyvyyden ja sivun elinkaaren muuttuessa.
- Web Worker lähettää kellon aikaleimat omasta säikeestään. Näyttö päivittyy, kun käyttöliittymä ehtii käsitellä viestit. Pelin nollaus pysäyttää vanhan työntekijän ja käynnistää uuden. Ennen nollausta jonoon jääneet aikaleimat ohitetaan. Saman kellon näytteet ohjaavat kahvilan minuutin saapumis- ja lähtövuoroja myös silloin, kun näkyvässä pelissä ei tehdä mitään.
- Käytä nykyistä paikallisen tallenteen luku-, validointi- ja varmuuskopiopolkua. Siirrä vanhan tallenteen 08.00 aamuun, 10.00 ja 17.00 päivään, 19.00 ja 22.00 iltaan sekä 23.00 yöhön. Aloita vastaavan vaiheen alusta ja säilytä päivälaskuri, huoneet, hahmot, tavarat ja muut pelitiedot.
- Tarkista latauksessa myös [story 17:n](17-ellan-liikkuminen-ja-vierailut.md) muuntamat tallenteet, joissa on vanhoja poistumisovia. Hahmon sijainti määräytyy viimeisen tallennetun tilan perusteella. Taustalla tai suljettuna kulunut aika ei aiheuta vierailuja, siirtoja tai ylimääräistä päivänvaihtoa.

## Hyväksyntä ja testit

Riippuvuudet ovat [story 17](17-ellan-liikkuminen-ja-vierailut.md), [PWA ja offline-toiminta](05-pwa.md) sekä kodin nykyinen [sänkysääntö](../room-rules/home.md).

- Tilatesteissä käy neljä vaihetta läpi ohjatulla ajalla ja tarkista rajat juuri ennen ja jälkeen vaihtumisen. Testaa herääminen samana päivänä, sängystä aloitettu aamu, automaattinen aamu nukkuessa ja aamukomennon osuminen vaiherajalle. Päivän pitää kasvaa kerran ja käynnissä olevan leikin sekä huoneiden järjestelyjen säilyä.
- Testaa jokaisen vanhan kellovaiheen muunnos, vanha huone- ja hahmotallenne sekä uusi tallenne kesken vaiheen. Varmista, että taustalla kulunut aika ja offline-uudelleenlataus säilyttävät jäljellä olevan ajan ja pelitilan.
- Playwrightissa tarkista kellon selite, näkyvä vaiheen vaihtuminen sekä sängyn kaksi toimintoa. Jatka yöllä ainakin yhtä keittiön reseptiä ja käynnistä keikka. Tee tuotantoversiossa offline-uudelleenlataus kesken vaiheen ja varmista, että leikki, puhelin ja huonevaihdot toimivat latauksen jälkeen.
- Aja `npm.cmd run check`. Tarkista toimintojen, kävelyohjainten, puhelimen, reunanuolien ja vuorokauden näytön mahtuminen työpöydälle sekä Androidin pysty- ja vaakanäkymään. Varmista havaittava palaute myös vähennetyllä liikkeellä. Kirjaa tulokset, kuvakaappaukset ja mahdollinen fyysisen laitteen varmennusaukko edistymisraporttiin.
- Päivitä toteutuksen yhteydessä README, yhteiset huonesäännöt ja kodin sänkysääntö. Merkitse aiemmista storyista korvatut kellon vaihto- ja heräämiskohdat ja linkitä tähän storyyn.
