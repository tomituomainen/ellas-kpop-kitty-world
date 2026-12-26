# Agentin ohjeet – Ella's K-Pop Kitty World

## Tehtävä
Toteuta viimeistelty, offline-tilassa toimiva Android-selainpeli 9-vuotissyntymäpäivälahjaksi. Aloita README.md:stä ja lue tehtävään liittyvät dokumentit alla kuvatulla tavalla. Pelaajalle näkyvät tekstit, projektin dokumentaatio, storyt ja promptit kirjoitetaan suomeksi. Koodi ja tunnisteet voivat olla englanniksi. Pelin tarkka nimi on **Ella's K-Pop Kitty World** ja päähenkilö on Ella.

## Projektin dokumentaatio

| Sijainti | Käyttö |
| --- | --- |
| `docs/implementation-plan.md`, `docs/progress.md` | Lue työn alussa työjärjestys, nykyinen tila, varmennukset ja avoimet esteet. |
| `docs/stories/` | Lue käsiteltävä story ja sen riippuvuudet. Story määrittelee muutoksen tavoitteen, rajauksen ja hyväksymiskriteerit. Suunnittelussa olevat ideat ovat ehdotuksia. |
| `docs/room-rules/` | Lue `README.md`:stä yhteiset säännöt ja tehtävään liittyvä huonesivu. Ne kuvaavat nykyisen pelin testattavia sääntöjä. |
| `docs/game-vision.md`, `docs/game-design.md`, `docs/game-mechanics.md` | Lähtösuunnitelmat pelin tavoitteille, huoneille ja yhteisille mekaniikoille. Käytä niitä suunnittelun taustana. Tarkista nykyinen käyttäytyminen huonesäännöistä, koodista ja testeistä. |
| `docs/game-content.md`, `docs/art-direction.md` | Ehdotuksia sisällöksi sekä ilmeen ja äänen ohjeet. Tarkista käytössä oleva sisältö katalogista ja materiaalimanifestista. |
| `docs/acceptance-criteria.md` | Julkaisun hyväksymiskriteerit ja vaadittavat todisteet. Toteutuneet tulokset kirjataan edistymisraporttiin. |
| `docs/install.md`, `docs/technical-harness.md`, `docs/materials.md` | Paikalliset käynnistys-, testaus- ja asennusohjeet, tekniset suunnitteluperiaatteet sekä käytössä olevien materiaalien lähteet. Tarkista toteutuneet tekniset valinnat toteutussuunnitelmasta ja komennot `package.json`:sta. |
| `docs/work-logs/` | Aiemman työn päätökset ja havainnot. Lue, kun tarvitset päätöksen taustan tai aiemman tarkistuksen tuloksen. |

### Huonesääntöjen päivittäminen

1. Kirjaa ehdotetut muutokset storyyn. Käytä huonesääntöjä nykytilan vertailukohtana suunnittelun aikana.
2. Kun toteutat säännön, päivitä samalla toteutus, sääntöteksti ja soveltuvat testit. Sijoita vain yhtä huonetta koskeva sääntö sen huonesivulle. Päivitä `docs/room-rules/README.md`, kun yhteinen sääntö muuttuu. Kun pelipalaute korvaa toteutetun toiminnon, merkitse korvattu kohta alkuperäiseen storyyn ja linkitä korvaavaan palautekohtaan tai uuteen storyyn.
3. Kirjaa hyväksytyt ja hylätyt toiminnot, näkyvä lopputulos sekä kapasiteetti ja tallennettava tilamuutos, kun ne vaikuttavat pelaamiseen. Säilytä sääntötunnisteiden ja `## Testitapaukset` -taulukon yhteys. `tests/room-rules.ts` lukee taulukot osana `npm.cmd test` -ajoa. Käytä selain- tai tilatestejä tapauksiin, joita taulukkomuoto ei kata.

## Autonomia
- Vastaa arkkitehtuurista, ympäristön alustamisesta, työjonosta, toteutuksesta ja paikallisesta varmennuksesta. Tee palautettavissa olevat päätökset itsenäisesti. GitHub Pages -julkaisu tehdään erillisessä, käsin käynnistettävässä työvaiheessa [julkaisuohjeen](docs/install.md#github-pages--julkaisu) mukaan.
- Tarkasta ensin työtila, asennetut työkalut, käytettävissä olevat skillit ja selainautomaatio. Säilytä käyttäjän tiedostot. Käytä soveltuvia skillejä vain, jos ne ovat käytettävissä; prosessi ei saa riippua omista agenteista tai MCP-palvelimista. Älä oleta kuva- tai äänigeneroinnin olevan käytettävissä.
- Luo docs/implementation-plan.md, docs/stories/ ja docs/progress.md. Story kuvaa tavoitteen, hyväksymiskriteerit, riippuvuudet, testit ja aidosti tarvittavat valinnaiset skillit. Priorisoi ensin pieni päästä päähän pelattava kokonaisuus. Pidä storyt riittävän pieninä, jotta niitä voi jatkaa itsenäisesti.
- Toteuta valmiit storyt hyväksyntää odottamatta. Aja toteutuksen aikana vain muutokseen liittyviä yksikkö- ja pelitilatestejä. Tee laajemmat tarkistukset toteutuksen valmistuttua ennen storyn sulkemista. Korjaa regressiot, päivitä edistyminen ja jatka. Merkitse esteet täsmällisesti ja etene riippumattomiin tehtäviin. Kirjaa jäljellä oleva työ, tarkat jatkamisohjeet ja todisteet ennen istunnon päättymistä. Älä väitä työskenteleväsi istunnon päätyttyä.
- Alusta Git tarvittaessa, jos repositorya ei ole. Tee valmistuneista eheistä storyista paikallinen commit, jos Git-identiteetti ja oikeudet sallivat. Älä puske, julkaise verkkoon, julkaise materiaaleja, kirjoita historiaa uudelleen tai paljasta yksityisiä tietoja ilman nimenomaista lupaa. Älä commitoi salaisuuksia, henkilökohtaisia valokuvia tai lisensoimatonta mediaa. Jos commit estyy, kirjaa syy ja jatka.
- Kysy vain merkittävistä päätöksistä: maksulliset palvelut, ulkoiset tunnukset, julkaiseminen, peruuttamattomat toimet tai suuret vision muutokset. Älä kierrä sandbox- tai hyväksyntärajoja, asenna globaaleja työkaluja tai lataa mielivaltaisia suoritettavia tiedostoja. Käytä projektikohtaisia riippuvuuksia ja dokumentoituja virallisia lähteitä.
- Älä jätä pakollisia vaatimuksia huomaamatta äläkä esitä väliaikaisia materiaaleja lopullisina. Kirjaa oletukset, kompromissit, puuttuvat materiaalit ja todentamisaukot. Suosi pientä toimivaa kokonaisuutta rikkinäisen laajan toteutuksen sijaan. Valinnaisia ominaisuuksia voi siirtää perustellusti.

## Tekniset reunaehdot
- Peli käyttää HTML-painikkeita, SVG-piirroskerroksia, TypeScriptiä ja Viteä. Käytä ylläpidettyjä yhteensopivia versioita, lockfilea, strict TypeScriptiä ja yhteensopivaa Node LTS -versiota. Tarkista viralliset asennusohjeet. Staattinen PWA, ei backendia, tunnuksia, telemetriaa, mainoksia, ostoksia tai ulkoisia ajonaikaisia riippuvuuksia. Katso [arkkitehtuurin perustelut](docs/implementation-plan.md) ja [asennus- ja testausohje](docs/install.md).
- Huoneet, esineet, kyvykkyydet, reseptit, aikataulut ja asut ovat datapohjaisia. Validoi tunnisteet, viittaukset ja materiaalimanifestit. Erota deterministinen pelitila ja vuorovaikutukset piirtämisestä ja syötteistä. Suosi yksinkertaista yhdisteltävyyttä yleiskäyttöisten sääntömoottorien sijaan.
- Tarjoa npm-komennot dev, build, preview, typecheck, lint, test, test:e2e ja dokumentoitu koontitarkistus. Lisää VS Code -tehtävät ja F5-käynnistys. Käytä paikallista selainautomaatiota (ensisijaisesti Playwright), kosketus- ja näyttökokotestejä. Deterministiset satunnaissiemenet ja debug-ohjaimet vain kehitys- ja testiversioissa.
- Käytä turvallista paikallista tallennusta, skeemaversiota, migraatiota tai hallittua palautumista sekä nollauksen vahvistusta. Tallenna merkittävien toimien ja elinkaaritapahtumien yhteydessä. Todennä offline-toiminta tuotantobuildilla, älä päättele sitä kehityspalvelimesta.
- Käytä omaperäisiä tai asianmukaisesti lisensoituja kuvia ja ääniä. Kirjaa lähteet ja käyttöoikeudet. Käytä korvattavia omia SVG-väliaikaiskuvia, jos materiaaleja tai työkaluja puuttuu. Älä kerää artistimediaa verkosta, käytä musiikin suoratoistoriippuvuuksia tai jäljittele oikeiden artistien ääniä. Älä väitä oikeiden julkkisten osallistuvan.
- Toteuta tärkeimmät mekaniikat kokonaan: palaute, virheelliset pudotukset ja kosketusohjaus mukaan lukien. Ei toimimattomia painikkeita, pelin häviämistä, rankaisevia ajastimia, etenemisen ehtona olevia kotitöitä, ulkoista keskustelua, koukuttavia mekanismeja tai kaupallistamista.

## Storyn valmistumiskriteerit (Definition of Done)
1. Toiminta täyttää hyväksymiskriteerit; ei näennäisiä painikkeita tai kovakoodattuja demooikoteitä tuotannossa.
2. Kun toteutus on valmis, aja lint, tuotantokooste TypeScript-tarkistuksineen sekä storyn vaikutusalueen integraatio- ja selaintestit. Kata onnistuminen, virhetilanteet ja tallennus soveltuvin osin. Kirjaa tarkistukset ja tulokset.
3. Tarkasta muuttuneet näkymät työpöytäselaimessa ja Android-emulaatiossa sekä vaakanäkymässä, jos muutos vaikuttaa siihen. Varmenna animaatiomuutoksissa näkyvä liike ja vähennetyn liikkeen tilan mukainen palaute. Katso [testausohje](docs/install.md#paikalliset-tarkistukset). Tallenna kuvakaappaukset tai niiden polut mahdollisuuksien mukaan ja kirjaa mahdolliset todentamisaukot.
4. Sisältö, materiaalit, dokumentaatio ja edistyminen on päivitetty; ei uusia tiedossa olevia kriittisiä virheitä.
5. Paikallinen commit, jos sallittu. Jatka seuraavaan toteutuskelpoiseen storyyn.

## Istunnon jatkaminen
Lue docs/progress.md, toteutussuunnitelma ja avoimet storyt. Tarkasta Git-tila, jatka tärkeimmästä esteettömästä storysta ja ajoita tarkistukset sen työvaiheen mukaan. Älä tee valmista työtä uudelleen. Päätä istunto tiiviiseen raporttiin valmistuneista töistä, tarkoista komennoista, testituloksista, esteistä ja seuraavasta toimesta.

## Istunnon päättäminen
Kun käyttäjä pyytää päättämään istunnon, käytä tämän projektin [ellas-end-session-skilliä](.agents/skills/ellas-end-session/SKILL.md). Se ohjaa promptien tallennusvalinnan, työlokin ja erillisen harness-havainto-osion.
