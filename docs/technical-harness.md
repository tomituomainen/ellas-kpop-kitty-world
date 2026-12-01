# Tekninen harness (agentin kehitys- ja testausympäristö)

## Teknologia ja ympäristö
Oletus: Phaser, TypeScript, Vite, paikallinen npm-projekti ja Playwright. Tarkista ylläpidettyjen versioiden yhteensopivuus virallisista ohjeista; älä arvaa versioita. Node LTS; committoi lockfile. Ei backendia. Staattiset materiaalit ja paikallinen selaintallennus. PWA-lisäosan/service workerin valinta jätetään Codexille; varmista kaikkien pakollisten materiaalien offline-välimuisti, manifesti ja kuvakkeet. Capacitor APK voi olla myöhempi vaihtoehto, ei alkuperäinen vaatimus. Ei julkista käyttöönottoa ilman lupaa.

## Ehdotettu hakemistorakenne (sovita tarvittaessa)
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
Tarjoa paikalliset npm-komennot dev, build, preview, typecheck, lint, test, test:e2e ja check. Dokumentoi asennus (`npm ci` lockfilen luomisen jälkeen), selainriippuvuudet, portit, käynnistys/debug, tuotantoversion esikatselu ja vianhaku. VS Coden F5 käynnistää tai käyttää olemassa olevaa kehityspalvelinta ja avaa selaimen debug-tilaan. Suosi Playwrightin komentoriviä/projektitestejä; hyödynnä selain-MCP:tä tarvittaessa, mutta älä vaadi sitä. Määritä E2E-testien webServer, deterministiset testiaineistot, virhetilanteiden kuvakaappaukset, konsoli- ja virhelokien keruu sekä edustava Android-näyttö- ja kosketusemulointi. Canvas-vuorovaikutuksille tarjoa vain testeissä käytettävät koordinaatti- tai semanttiset apurajapinnat; testaa oikeat osoitintapahtumat, älä pelkästään suoraa tilan muuttamista. Pidä testirajapinnat poissa tuotantobuildista. Aja offline-testit tuotantoversiolla service worker käytössä; käytä uutta selainkontekstia ja odota välimuistin valmistumista. Validoi materiaalit, viittaukset, tallennusmigraatiot ja sääntöjen invariantit.

## Toteutussuunnitelma ja storyt
Ensimmäinen päästä päähän pelattava kokonaisuus: yksi huone, Ella, yksi kissa, siirreltävä esine, ruokinta, tallennus/uudelleenlataus, responsiivinen kosketusohjaus, perusgrafiikka, VS Coden toimiva F5 ja selaintesti. Laajenna sitten riippuvuusjärjestyksessä: uudelleenkäytettävät vuorovaikutukset ja tallennus; huoneet/päivä; hahmot/kissat; kahvila/keittiö; konsertti; koti/siivous; syntymäpäivä; tuotanto-PWA ja lopputestaus. Grafiikka voi edetä mekaniikan rinnalla; priorisoi selkeä ilme varhain. Kirjaa storyyn tunniste, tila, arvo, laajuus, riippuvuudet, hyväksyntä, testikomennot/todisteet, valinnaiset skillit, päätökset ja commit, jos saatavilla. Seuraa P0/P1/P2-tasoja ja julkaisupuutteita edistymisdokumentissa. Älä pyydä erillistä hyväksyntää jokaiselle storylle. Kirjoita storyt ja dokumentaatio suomeksi.

## Android-asennus ja toimitus
PWA:n service worker vaatii turvallisen alkuperän (HTTPS tai laitteen localhost); tavallinen lähiverkon HTTP-osoite Androidilla ei riitä offline-asennukseen. Käytä tietokoneen paikallistesteissä localhostia. Dokumentoi laitetestiin yksityinen HTTPS-palvelin tai USB-yhteyden adb reverse ja laitteen localhost, jos tuettu; älä oleta adb:n tai sertifikaatin olevan asennettuna. Käyttäjä päättää, miten yksityinen peli jaetaan; ei oletusarvoista julkista hostausta tai pilvilatausta. Dokumentoi Chromen asennus/aloitusnäyttöön lisääminen kohdelaitteella todennetusti, välimuistin ensimmäinen verkkolataus, offline-käyttö, päivitykset/versiointi ja varmuuskopioinnin rajoitukset. Selaintallennus voi tyhjentyä, joten älä lupaa pysyvää säilyvyyttä. Valinnainen tallennuksen vienti/tuonti, jos käytännöllinen (P1). Anna buildin tuloshakemisto ja tarkat toisto-ohjeet; APK ei ole pakollinen.

## Tietoturva ja kustannukset
Ei salaisuuksia tai henkilökohtaisia tiedostoja. Ei ulkoista API:a tai maksullista mediapalvelua ilman nimenomaista lupaa. Tarkasta riippuvuudet ja lisenssit, käytä lockfilea ja tavallisia tietoturvatarkistuksia, vältä tarkastamattomia latausskriptejä. Älä perustele projektilla laajoja tiedostojärjestelmäoikeuksia. Ei ulkoista telemetriaa tai tunnuksia. Peli on yksityinen lahja, mutta yksityiskäyttöä ei oleteta kopioitujen materiaalien käyttöluvaksi. Raportoi työkalujen, grafiikan ja fyysisen laitteen rajoitukset.
