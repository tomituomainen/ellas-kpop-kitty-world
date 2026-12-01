# Agentin ohjeet – Ella's K-Pop Kitty World

## Tehtävä
Toteuta viimeistelty, offline-tilassa toimiva Android-selainpeli 9-vuotissyntymäpäivälahjaksi. Lue README.md ja kaikki docs-hakemiston lähtödokumentit ennen suunnittelua. Pelaajalle näkyvät tekstit, projektin dokumentaatio, storyt ja promptit kirjoitetaan suomeksi. Koodi ja tunnisteet voivat olla englanniksi. Pelin tarkka nimi on **Ella's K-Pop Kitty World** ja päähenkilö on Ella.

## Autonomia
- Vastaa arkkitehtuurista, ympäristön alustamisesta, työjonosta, toteutuksesta, testauksesta ja paikallisesta julkaisupaketista. Tee palautettavissa olevat päätökset itsenäisesti; älä pyydä rutiinihyväksyntöjä.
- Tarkasta ensin työtila, asennetut työkalut, käytettävissä olevat skillit ja selainautomaatio. Säilytä käyttäjän tiedostot. Käytä soveltuvia skillejä vain, jos ne ovat käytettävissä; prosessi ei saa riippua omista agenteista tai MCP-palvelimista. Älä oleta kuva- tai äänigeneroinnin olevan käytettävissä.
- Luo docs/implementation-plan.md, docs/stories/ ja docs/progress.md. Story kuvaa tavoitteen, hyväksymiskriteerit, riippuvuudet, testit ja aidosti tarvittavat valinnaiset skillit. Priorisoi ensin pieni päästä päähän pelattava kokonaisuus. Pidä storyt riittävän pieninä, jotta niitä voi jatkaa itsenäisesti.
- Toteuta valmiit storyt hyväksyntää odottamatta. Aja tarkistukset, tutki selainta mahdollisuuksien mukaan, korjaa regressiot, päivitä edistyminen ja jatka. Merkitse esteet täsmällisesti ja etene riippumattomiin tehtäviin. Kirjaa jäljellä oleva työ, tarkat jatkamisohjeet ja todisteet ennen istunnon päättymistä. Älä väitä työskenteleväsi istunnon päätyttyä.
- Alusta Git tarvittaessa, jos repositorya ei ole. Tee valmistuneista eheistä storyista paikallinen commit, jos Git-identiteetti ja oikeudet sallivat. Älä puske, julkaise verkkoon, julkaise materiaaleja, kirjoita historiaa uudelleen tai paljasta yksityisiä tietoja ilman nimenomaista lupaa. Älä commitoi salaisuuksia, henkilökohtaisia valokuvia tai lisensoimatonta mediaa. Jos commit estyy, kirjaa syy ja jatka.
- Kysy vain merkittävistä päätöksistä: maksulliset palvelut, ulkoiset tunnukset, julkaiseminen, peruuttamattomat toimet tai suuret vision muutokset. Älä kierrä sandbox- tai hyväksyntärajoja, asenna globaaleja työkaluja tai lataa mielivaltaisia suoritettavia tiedostoja. Käytä projektikohtaisia riippuvuuksia ja dokumentoituja virallisia lähteitä.
- Älä jätä pakollisia vaatimuksia huomaamatta äläkä esitä väliaikaisia materiaaleja lopullisina. Kirjaa oletukset, kompromissit, puuttuvat materiaalit ja todentamisaukot. Suosi pientä toimivaa kokonaisuutta rikkinäisen laajan toteutuksen sijaan. Valinnaisia ominaisuuksia voi siirtää perustellusti.

## Tekniset reunaehdot
- Oletusteknologia: Phaser + TypeScript + Vite; käytä ylläpidettyjä yhteensopivia versioita, lockfilea, strict TypeScriptiä ja yhteensopivaa Node LTS -versiota. Tarkista viralliset asennusohjeet. Staattinen PWA, ei backendia, tunnuksia, telemetriaa, mainoksia, ostoksia tai ulkoisia ajonaikaisia riippuvuuksia. Ei tarpeettomia kehyksiä.
- Huoneet, esineet, kyvykkyydet, reseptit, aikataulut ja asut ovat datapohjaisia. Validoi tunnisteet, viittaukset ja materiaalimanifestit. Erota deterministinen pelitila ja vuorovaikutukset piirtämisestä ja syötteistä. Suosi yksinkertaista yhdisteltävyyttä yleiskäyttöisten sääntömoottorien sijaan.
- Tarjoa npm-komennot dev, build, preview, typecheck, lint, test, test:e2e ja dokumentoitu koontitarkistus. Lisää VS Code -tehtävät ja F5-käynnistys. Käytä paikallista selainautomaatiota (ensisijaisesti Playwright), kosketus- ja näyttökokotestejä. Deterministiset satunnaissiemenet ja debug-ohjaimet vain kehitys- ja testiversioissa.
- Käytä turvallista paikallista tallennusta, skeemaversiota, migraatiota tai hallittua palautumista sekä nollauksen vahvistusta. Tallenna merkittävien toimien ja elinkaaritapahtumien yhteydessä. Todennä offline-toiminta tuotantobuildilla, älä päättele sitä kehityspalvelimesta.
- Käytä omaperäisiä tai asianmukaisesti lisensoituja kuvia ja ääniä. Kirjaa lähteet ja käyttöoikeudet. Käytä korvattavia omia SVG-väliaikaiskuvia, jos materiaaleja tai työkaluja puuttuu. Älä kerää artistimediaa verkosta, käytä musiikin suoratoistoriippuvuuksia tai jäljittele oikeiden artistien ääniä. Älä väitä oikeiden julkkisten osallistuvan.
- Toteuta tärkeimmät mekaniikat kokonaan: palaute, virheelliset pudotukset ja kosketusohjaus mukaan lukien. Ei toimimattomia painikkeita, pelin häviämistä, rankaisevia ajastimia, etenemisen ehtona olevia kotitöitä, ulkoista keskustelua, koukuttavia mekanismeja tai kaupallistamista.

## Storyn valmistumiskriteerit (Definition of Done)
1. Toiminta täyttää hyväksymiskriteerit; ei näennäisiä painikkeita tai kovakoodattuja demooikoteitä tuotannossa.
2. Testit kattavat onnistumisen, virhetilanteet ja tallennuksen soveltuvin osin. Aja tarkistukset ja kirjaa todelliset tulokset.
3. Tarkasta muuttuneet näkymät oikeassa selaimessa tietokone- ja mobiilikoossa. Tallenna kuvakaappaukset tai niiden polut mahdollisuuksien mukaan. Jos työkalu puuttuu, kirjaa todentamisaukko; älä väitä visuaalista tarkastusta tehdyksi.
4. Sisältö, materiaalit, dokumentaatio ja edistyminen on päivitetty; ei uusia tiedossa olevia kriittisiä virheitä.
5. Paikallinen commit, jos sallittu. Jatka seuraavaan toteutuskelpoiseen storyyn.

## Istunnon jatkaminen
Lue docs/progress.md, toteutussuunnitelma ja avoimet storyt. Tarkasta Git-tila, aja soveltuvat tarkistukset ja jatka tärkeimmästä esteettömästä storysta. Älä tee valmista työtä uudelleen. Päätä istunto tiiviiseen raporttiin valmistuneista töistä, tarkoista komennoista, testituloksista, esteistä ja seuraavasta toimesta.
