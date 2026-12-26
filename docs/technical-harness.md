# Tekninen harness (agentin kehitys- ja testausympäristö)

## Teknologia ja ympäristö
Peli käyttää HTML-painikkeita, SVG-piirroskerroksia, TypeScriptiä ja Viteä. Staattinen PWA käyttää paikallista selaintallennusta ja palvelutyöntekijää. Playwright testaa tuotantokoostetta. [Toteutussuunnitelma](implementation-plan.md) kuvaa teknologiavalinnan perustelut. [Asennus- ja testausohjeessa](install.md) ovat Node-vaatimukset, ajokomennot ja vianhaku.

## Alun perin ehdotettu Phaser-hakemistorakenne
```
src/domain/       # deterministinen tila, toiminnot, reseptit, validointi
src/scenes/       # Phaser-näkymät, piirtäminen ja syötesovittimet
src/content/      # katalogit, huoneet, teemat, suomenkieliset tekstit
src/persistence/  # versioitu tallennus
public/assets/    # omaperäiset ja korvattavat materiaalit
tests/            # yksikkö- ja selaintestit
.vscode/          # ajo- ja käynnistystehtävät
docs/stories/    # toteutuksen storyt
```
Suosi yksinkertaista arkkitehtuuria: yksi pelitilan varasto, tilan kanssa synkronoitu piirtäminen ja kelvollisen toiminnon valitseva vuorovaikutuskerros; tyypitetty data ja skeemavalidointi. Kiinteät loogiset koordinaatit, responsiivinen skaalaus, syötteen koordinaattimuunnos ja syvyysjärjestys. Ei tarvetta ECS-arkkitehtuurille tai backend-infrastruktuurille. Käytä CSS/HTML-kerrosta, jos se helpottaa saavutettavia ohjaimia. Deterministiset pelilogiikan testit riippumatta canvas-piirtoalueesta.

## Agentin testausvälineet
Noudata [storyn testausvaiheita](install.md#paikalliset-tarkistukset). Toteutuksen aikana ajetaan vain yksikkö- ja pelitilatestejä. Laajempi integraatiotestaus, Android-emulaatio ja ulkoasun tarkistus tehdään toteutuksen jälkeen ennen storyn sulkemista.

Paikalliset ajokomennot, selainriippuvuudet, portit ja vianhaku löytyvät [asennus- ja testausohjeesta](install.md#paikalliset-tarkistukset). Käytä Playwrightin projektitestejä ja tarvittaessa muuta selainautomaatiota. Määritä selaintesteille esikatselupalvelin, deterministiset testiaineistot, virhetilanteiden kuvakaappaukset, konsoli- ja virhelokien keruu sekä edustava Android-näyttö- ja kosketusemulointi. Käytä vuorovaikutustesteissä oikeita osoitintapahtumia. Pidä testirajapinnat poissa tuotantokoosteesta. Aja offline-testit tuotantokoosteella palvelutyöntekijä käytössä. Käytä uutta selainkontekstia ja odota välimuistin valmistumista. Validoi materiaalit, viittaukset, tallennusmigraatiot ja sääntöjen invariantit.

## Toteutussuunnitelma ja storyt
Ensimmäinen päästä päähän pelattava kokonaisuus: yksi huone, Ella, yksi kissa, siirreltävä esine, ruokinta, tallennus/uudelleenlataus, responsiivinen kosketusohjaus, perusgrafiikka, VS Coden toimiva F5 ja selaintesti. Laajenna sitten riippuvuusjärjestyksessä: uudelleenkäytettävät vuorovaikutukset ja tallennus; huoneet/päivä; hahmot/kissat; kahvila/keittiö; konsertti; koti/siivous; syntymäpäivä; tuotanto-PWA ja lopputestaus. Grafiikka voi edetä mekaniikan rinnalla; priorisoi selkeä ilme varhain. Kirjaa storyyn tunniste, tila, arvo, laajuus, riippuvuudet, hyväksyntä, testikomennot/todisteet, valinnaiset skillit, päätökset ja commit, jos saatavilla. Seuraa P0/P1/P2-tasoja ja julkaisupuutteita edistymisdokumentissa. Älä pyydä erillistä hyväksyntää jokaiselle storylle. Kirjoita storyt ja dokumentaatio suomeksi.

## Android-asennus ja toimitus
PWA:n palvelutyöntekijä vaatii HTTPS-yhteyden tai laitteen localhost-osoitteen. Käytä tietokoneen paikallistesteissä localhostia. Androidin paikalliseen laitekokeiluun voi käyttää yksityistä HTTPS-palvelinta tai USB-porttiohjausta [asennusohjeen](install.md#ensilataus-androidilla) mukaan. Hyväksytty versio julkaistaan erillisessä [GitHub Pages -työvaiheessa](install.md#github-pages--julkaisu). Kirjaa kohdelaitteella todetut asennus-, offline- ja päivitystulokset. Tallenteen vienti ja tuonti ovat P1-ideoita.

## Tietoturva ja kustannukset
Ei salaisuuksia tai henkilökohtaisia tiedostoja. Ei ulkoista API:a tai maksullista mediapalvelua ilman nimenomaista lupaa. Tarkasta riippuvuudet ja lisenssit, käytä lockfilea ja tavallisia tietoturvatarkistuksia, vältä tarkastamattomia latausskriptejä. Älä perustele projektilla laajoja tiedostojärjestelmäoikeuksia. Ei ulkoista telemetriaa tai tunnuksia. Peli on yksityinen lahja, mutta yksityiskäyttöä ei oleteta kopioitujen materiaalien käyttöluvaksi. Raportoi työkalujen, grafiikan ja fyysisen laitteen rajoitukset.
