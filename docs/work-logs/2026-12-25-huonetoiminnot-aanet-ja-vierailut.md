# 25.12.2026 · Huonetoiminnot, äänet ja vierailut

## Tavoite ja tulos

Pelipalautteen perusteella huoneen komennot siirrettiin kalusteisiin, ääniä tarkennettiin ja vieraiden liike sekä saapumispaikat korjattiin.

- Huoneessa-valikko poistui. Vitriini, kahvilan ovi, tarvikehylly, lava ja baaritiski saivat omat toimintonsa. Reseptit avataan laitteista ja keikkaohjaimet pelialueelta. Tavaroiden hakupainikkeet poistettiin. Uuden pelin vitriini sisältää kaikki seitsemän tavaraa, ja lattialla on erillinen täytettävä ruokakuppi. [Story 19](../stories/19-huonetoiminnot-ja-aanipalaute.md)
- Peli käyttää yhdeksää paikallista tehostetta. Onnistuneesta toiminnosta kuuluu tarvittaessa kilahdus ja Ellan pelkkä siirtyminen on hiljainen. Naukaisu, unen surina ja ruokailuääni uusittiin. [Materiaalimanifesti](../../public/assets/manifest.json)
- Automaattinen vierailuvuoro on viiden minuutin välein. Lähtijä sanoo Ellalle **Hei!** ennen poistumisliikettä. Vieraat jakautuvat saapuessa mahdollisimman tasan paikallaan pysyviin ja kävelijöihin. Kävelijä ylittää huoneen noin 30 sekunnissa. Istuminen, nukkuminen ja lavapaikka pysäyttävät kävelyn. Valinta ja selaimen vähennetyn liikkeen tila sallivat rauhallisen kävelyn. Puhelu etsii vapaata paikkaa koko lattialta ja käyttää ruuhkassa väljintä löydettyä paikkaa. [Story 17](../stories/17-ellan-liikkuminen-ja-vierailut.md) · [Huonesäännöt](../room-rules/README.md#puhelin-ja-vierailut)

## Tarkistukset

- Lopulliset `npm.cmd run lint`, `npm.cmd test` (156 tila- ja sääntötestiä) ja `npm.cmd run build` läpäisivät. Playwrightissa kävely ja seitsemän peräkkäistä puhelukutsua läpäisivät kuudessa kohdennetussa testissä työpöydällä sekä Androidin pysty- ja vaakaemulaatiossa. Kävely mitattiin ruudulla selaimen omalla kellolla. Androidin tuotantoversion offline-uusinta läpäisi. [Edistymisraportti](../progress.md#25122026--vieraiden-liike-ja-saapumispaikat)
- Äänikierroksella selaimessa purettiin kaikki yhdeksän tehostetta offline-tilassa. Käyttöliittymätesti varmisti kilahduksen, Ellan äänettömän siirron ja lattialla olevan ruokakupin täytön. Kuunteluvarmistus ja fyysisen Android-laitteen kokeilu ovat avoimia. Seuraava pelivarmennus on kokeilla nykyistä pakettia fyysisellä laitteella ja kuunnella uusitut äänet pelitoiminnoissa.
- [Paikallisen ZIP-paketin](../../release/ellas-kpop-kitty-world.zip) kaikki 18 tiedostoa täsmäsivät tuotantokoosteeseen. SHA-256 `b305ef88f13f4362346643853708761d8544205d9315f6362cb23725e80e4b9d` tarkistettiin uudelleen istunnon päättyessä.
- Paikalliset toteutuscommitit ovat `3722d28`, `3f14099`, `19dd3fd` ja `ed4116a`. Gitin HEAD on `ed4116a`. Työpuussa on ennestään muita muutoksia. Tämän yhteenvedon ja promptiarkiston tiedostot jäävät työpuuhun.

## Harness-havainnot

- `tests/game.e2e.ts`: kävely näytti testeissä eri tulosta sen mukaan, asennettiinko Playwrightin kello ennen vai jälkeen pelin ajastimen käynnistyksen. Androidin vaakanäkymässä myös ikkunaan suhteutettu pikselikoordinaatti muuttui asettelun mukana. Lopullinen liikkumistesti mittasi sijainnin suhteessa pelialueeseen selaimen omalla kellolla. Ehdotus on kuvata tämä testitapa [asennus- ja testausohjeessa](../install.md) liiketestien kohdalla.
- `tests/game.e2e.ts`: lyhyen hiiren ja saippuakuplan animaation mittaus ehti rinnakkaisajossa toisinaan animaation päättymisen jälkeen. Testissä pysäytettiin kyseiset animaatiot mittausta varten, ja uusinta läpäisi. Ehdotus on suosia samaa tapaa uusissa lyhyiden animaatioiden testeissä.
- Valikoiva Git-indeksointi: kontekstittoman osapatchin kaksi testiriviä päätyivät ensimmäisessä commitissa väärään kohtaan. Seuraava commit korjasi sijoituksen. Myöhemmissä commiteissa käytettiin kontekstillista diffiä ja `git apply --cached --check` -tarkistusta, jotta käyttäjän aiemmat muutokset jäivät työpuuhun.

[Istunnon käyttäjäpromptit](2026-12-25-huonetoiminnot-aanet-ja-vierailut-prompts.md)
