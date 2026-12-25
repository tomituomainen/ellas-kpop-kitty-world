# Story 15 · Vapaa leikki Ellan kodissa

> [Story 17](17-ellan-liikkuminen-ja-vierailut.md) Kodin puhelin ja vierailuovi korvattiin yhteisellä puhelimella ja Heippa-reunanuolilla.

**Tila** · Alkuperäinen toteutus. [Story 16](16-kodin-pelipalautteen-muutokset.md) kuvaa pelipalautteen muutokset. [Kodin nykyiset säännöt](../room-rules/home.md) · [Varmennukset ja pelipaketti](../progress.md)

## Tavoite

Pelaaja löytää Ellan kodista kuusi leikkiä huoneessa näkyvistä esineistä. Ella voi nukkua, lukea, soittaa Aavalle, seistä käsillään, keinua katosta riippuvissa renkaissa ja rakentaa dominoratoja. Pelaaja saa vaihtaa tekemistä milloin haluaa. Leikit ovat käytettävissä heti päivästä, asusta ja kodin sotkuista riippumatta.

## Miten leikki löytyy

Sängyn, kirjan, puhelimen, jumppamaton, renkaiden ja dominolaatikon napautus tuo esiin nimetyn toiminnon. Soittaminen ja dominoradan kokoaminen hoituvat suoraan kosketuksella. Kun toiminto vaatii Ellan tiettyyn kohtaan, nimetty painike vie hänet kohteen omalle toimintopaikalle ja käynnistää leikin yhdellä painalluksella. Samaan toimintoon pääsee kävelemällä kohteen luo ja käyttämällä nykyistä ✓-merkkiä, Enteriä tai välilyöntiä. Toimintopaikat sijoitetaan kulkureitin viereen ja kohteen kuvake jää näkyviin myös hahmon ollessa sen edessä.

Kahvilan tapaan jokaisesta toiminnosta seuraa lyhyt reaktio ja teksti kohteen vieressä. Pienessä näkymässä teksti mahtuu huoneen otsikon alle. Keittiön tapaan kohteella näkyy seuraava nimetty toiminto, kuten **Käännä sivua** tai **Lopeta keinuminen**. Keikkasalin seinäkatkaisimen ja oven tapaan ohjaimet löytyvät huoneen esineistä. Vähennetyn liikkeen tilassa asento tai kuva vaihtuu ja teksti kertoo tuloksen. Ääni on vapaaehtoinen osa palautetta.

## Leikit

**Puhelin ja dominot korvattu.** [Story 16](16-kodin-pelipalautteen-muutokset.md) kuvaa puhelun, jossa ystävä jää omaan huoneeseensa, sekä risti-nollan.

| Kohde ja toiminto | Mitä pelaaja näkee ja voi tehdä seuraavaksi |
| --- | --- |
| Sänky · **Nukkumaan** | Ella käy nykyiseen sänkyyn etualalta, vetää peiton päälle ja ruudulla näkyy ”Hyvää yötä, Ella!” **Herää** nostaa Ellan sängyn viereen saman päivän aikana. Kello tarjoaa edelleen **Aloita aamu**, joka aloittaa seuraavan päivän nykyisten sääntöjen mukaan. Sängyssä on yksi paikka. Jos siinä on vieras, Ella jää paikalleen ja näkyy ”Sänky on varattu”. |
| Kissan kuvakirja · **Lue kirjaa** | Ella istuu kirjan viereen lukupaikalle ja avaa sen. **Käännä sivua** vaihtaa yhden kolmesta omasta kissakuvasta ja näyttää esimerkiksi ”Sivu 2 / 3”. Viimeiseltä sivulta voi palata alkuun. **Lopeta lukeminen** sulkee kirjan ja palauttaa sen samalle paikalle. Seuraava lukukerta alkaa viimeksi katsotulta sivulta. |
| Puhelin · **Soita Aavalle** | Puhelimessa näkyy Aavan kuva. Oven kohdalla Aava vilkuttaa ja näkyy ”Aava tuli kylään!” Aava on pelin nykyinen hahmo ja kylässä häntä voi siirtää ja hänelle voi tarjota ruokaa yhteisten sääntöjen mukaan. Jos Aava on jo Ellan kotona, näkyy ”Aava on jo täällä” ja hän jää paikalleen. Oven **Sano heipat Aavalle** lähettää Aavan kahvilaan ja hän on heti uudelleen kutsuttavissa. Mukana kannettava kulkee huonesiirron mukana. Puhelu tapahtuu pelin sisällä myös offline-tilassa. |
| Jumppamatto · **Seiso käsillä** | Ella asettuu matolle, käy hetkeksi selvästi pää alaspäin käsillään ja palaa jaloilleen samaan kohtaan. Vieressä näkyy ”Ella seisoo käsillään!” Uusi painallus toistaa tempun. Kävely ja huoneen vaihto päättävät tempun heti. |
| Katosta riippuvat renkaat · **Keinu renkaissa** | Ella tarttuu renkaisiin, ja Ella sekä renkaat keinuvat yhdessä muutaman kerran. **Lopeta keinuminen** tai sarjan päättyminen palauttaa Ellan jaloilleen renkaiden alle vapaaseen kohtaan. Vieressä näkyy ”Huu, mikä keinu!” Kävely ja huoneen vaihto päättävät keinumisen heti. |
| Dominolaatikko · **Rakenna dominoilla** | Laatikon napautus avaa ison rakennusmaton. Pelaaja voi asettaa, siirtää ja kaataa paloja sekä jatkaa samasta radasta myöhemmin. |

Ella tekee yhtä leikkiä kerrallaan. Uuden leikin aloittaminen päättää aiemman ja vapauttaa sen paikan. Jos toimintopaikka ja sen vieressä oleva paluupaikka ovat varattuja, Ella pysyy paikallaan ja pelaaja näkee ”Tee vähän tilaa”. Renkaiden ja maton toiminnot kuuluvat Ellalle. Kirja, puhelin, renkaat, matot ja laatikko ovat kodin kiinteitä kohteita. Vaatekaappi, pesunurkkaus, kissanpeti, lahja ja yövalo toimivat nykyisten sääntöjensä mukaan. [Kodin nykyiset säännöt](../room-rules/home.md)

## Rakenna dominorata

**Alkuperäinen suunnitelma.** [Story 16](16-kodin-pelipalautteen-muutokset.md) korvasi dominot risti-nollalla.

- Laatikossa on 12 palaa ja rakennusmatossa neljä saraketta ja kolme riviä. Napauta tyhjää ruutua ottaaksesi palan laatikosta. Asetettua palaa voi siirtää valitsemalla sen ja napauttamalla tyhjää ruutua tai vetämällä palan. **Palauta pala** siirtää valitun palan takaisin laatikkoon. Varattu ruutu tai maton ulkopuolelle pudottaminen jättää palan lähtöpaikkaan ja näyttää ”Valitse vapaa ruutu”.
- **Kaada rata** pyytää valitsemaan aloituspalan. Napautuksesta kaatuvat vuorotellen kaikki siihen sivuistaan liittyvät palat. Tyhjä ruutu katkaisee ketjun. Tee mutka, haara tai kaksi erillistä rataa. Lopuksi näkyy esimerkiksi ”Kuusi palaa kaatui!” ja **Nosta palat**, joka nostaa ne pystyyn samoihin ruutuihin. Tyhjällä matolla näkyy kehotus lisätä ensimmäinen pala.
- Maton voi sulkea milloin vain. Palojen paikat ja kaatuneiden palojen tila säilyvät. Kesken kaatumisen suljettu tai uudelleen ladattu peli näyttää saman lopputuloksen kuin loppuun katsottu ketju. Dominoja voi rakentaa ja kaataa myös pelkillä napautuksilla.

## Toteutusjärjestys ja tallennus

1. Lisää kodin nimetyt kohteet ja testaa ensimmäinen kokonainen leikki sängyllä. Hyödynnä nykyistä unta, kohdevihjettä ja kahden tason kulkureittejä. Sovita kirja ja puhelin samaan ohjaukseen. Kutsu Aava nykyisen hahmotunnisteen kautta ja käytä ovelle samaa huonesiirron periaatetta kuin keikkasalissa.
2. Sijoita jumppamatto ja renkaat niin, että sänky, pesunurkkaus, lahja ja huonereitit pysyvät käytettävissä. Käytä omia kuvia ja lyhyitä asentoanimaatioita. Renkaiden liike määritellään animaationa.
3. Toteuta dominomatto omana rajattuna pelitilanaan. Lisää vanhoihin tallenteisiin puuttuvat kiinteät kohteet kerran. Uusi tai vanha peli aloittaa kirjan ensimmäiseltä sivulta ja dominot laatikosta, jos tilaa ei vielä ole. Tallenna Aavan huone ja mukana kulkevat esineet, kirjan sivu, dominot sekä uni nykyiseen paikalliseen tallennukseen. Lukutila ja lyhyet animaatiot päättyvät huoneenvaihdossa ja latauksessa. Päivitä toteutetut kodin säännöt ja niitä vastaavat testit toteutuksen yhteydessä.

Riippuvuudet ovat [kodin sijoittelu](10-ellan-kodin-sijoittelu.md), [Ellan liikkuminen](11-ellan-liikkuminen.md), [kahvilan kohdepalaute](12-kissakahvilan-vapaa-leikki.md), [keittiön nimetyt toiminnot](13-keittion-vapaa-leikki.md) ja [keikkasalin huoneohjaimet](14-keikkasalin-vapaa-leikki.md).

## Hyväksymiskriteerit ja testit

| Kokeilu | Odotettu tulos |
| --- | --- |
| Avaa koti uutena pelaajana. | Kaikki kuusi leikkiä löytyvät huoneesta ilman erillistä ohjetta. Kosketuskohteet ovat käytettävissä myös Androidin pienessä vaakanäkymässä. |
| Laita Ella nukkumaan, herätä ja aloita myöhemmin aamu kellosta. Kokeile myös sänkyä vieraan ollessa siinä. | Uni ja **Herää** jättävät päivän samaksi. **Aloita aamu** toimii nykyisellä päivälogiikalla. Varattu sänky antaa palautteen ja pitää molemmat hahmot paikoillaan. |
| Käännä kirjan sivua ja vaihda huonetta. Seiso käsillä ja keinu. Keskeytä molemmat vuorollaan nuolella ja huoneenvaihdolla. | Kirja pysyy lukupaikalla ja viimeisin sivu löytyy uudelleen. Asennot ja renkaiden liike näkyvät. Ella voi jatkaa kävelyä eikä jää varattuun tai väärään syvyystasoon. |
| **Korvattu [storyssa 16](16-kodin-pelipalautteen-muutokset.md).** Soita Aavalle kahdesti, ohjaa hänet ovesta, kutsu uudelleen ja lataa peli kesken vilkutuksen. | Yksi Aava saapuu näkyvälle paikalle oven viereen. Uusi soitto ei siirrä jo paikalla olevaa Aavaa. Lähtö ja uudelleenkutsu toimivat, ja tallenteesta palautuu yksi Aava oikeaan huoneeseen tavaroineen. |
| **Korvattu [storyssa 16](16-kodin-pelipalautteen-muutokset.md).** Rakenna haarautuva dominorata ja erillinen pala. Kokeile varattua ruutua, kaada rata, lataa peli uudelleen ja nosta palat. | Virheellinen siirto säilyttää palat. Vain aloituspalaan liittyvä rata kaatuu. Sulkemisen ja latauksen jälkeen paikat ja kaatunut tila säilyvät. Nostamisen jälkeen sama rata on jälleen pelattavissa. |
| Aja toteutuksen tilatestit ja tuotantoversion selainpolut työpöydällä sekä Android-emulaation pysty- ja vaakasuunnassa. | Vanhasta tallenteesta näkyvät uudet kohteet ilman kopioita ja aiempi koti toimii. Kosketus, näppäimistö, mykistys, vähennetty liike ja offline-uudelleenlataus toimivat. Kirjaa fyysisen laitteen kokeilu erikseen. |
