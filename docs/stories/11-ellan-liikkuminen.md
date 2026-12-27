# Ellan liikkuminen huoneissa

> [Story 17](17-ellan-liikkuminen-ja-vierailut.md) Huonevälilehdet korvattiin lattian reittinuolilla. Lähitoiminnon rinnalle lisättiin kohteen suora napautus ja Ellan vetäminen. [Story 25:n kohdat 1–2](25-mobiilipelin-kaytettavyys.md) korvaavat alarivin kosketusnuolet tyhjän kohdan pidolla ja säilyttävät tietokoneen kaikki neljä nuolinäppäintä. Reunan suuntaan pidetty syöte siirtää Ellan reitin yli.

## Tavoite

Pelaajana haluan ohjata Ellaa suoraan huoneesta toiseen ja saada toiminnon näkyviin, kun kävelen sen luo. Ella on aina valittuna päähenkilönä. Voin esimerkiksi kävellä kotiin, siirtyä sängyn kohdalle ja napauttaa **Nukkumaan**-merkkiä.

## Liikkuminen ja toiminnot

1. **Vasen ja oikea.** Ella kävelee tasaisesti kumpaankin suuntaan nuolinäppäimellä tai vastaavalla kosketuspainikkeella. Kävely kestää, kunnes ohjain vapautetaan tai Ella saavuttaa käytävän pään. Huonejärjestys on kissakahvila → keittiö → keikkasali → Ellan koti. Etualan kulkureitti jatkuu huoneen reunasta naapurihuoneen vastakkaiselle reunalle. Ensimmäisen ja viimeisen huoneen ulkoreunoilla Ella pysähtyy. Nykyiset huonevälilehdet toimivat pikareitteinä ja tuovat Ellan näkyviin kohdehuoneessa.
2. **Ylös ja alas.** Jokaisessa huoneessa on etuala ja yksi taaempi taso. Ylänuoli vie taaemmas, kun Ellan kohdalla on kuljettava alue. Alanuoli vie samasta kohdasta takaisin etualalle. Käytettävissä oleva ylös- tai alaspainike korostuu. Kosketuspainikkeet käyttävät samaa liikkumislogiikkaa kuin näppäimistö. Liike pysähtyy, jos kosketus peruuntuu, ikkuna menettää kohdistuksen tai valintaikkuna avautuu.
3. **Toiminto kohdalla.** Kun Ella saapuu sopivalle tasolle ja riittävän lähelle käytettävää kohdetta, kohde korostuu ja ✓-merkki näyttää toiminnon. Merkki katoaa, kun Ella poistuu alueelta. Jos alueet osuvat päällekkäin, näytä lähin kohde ja ratkaise tasatilanne johdonmukaisesti. Pelaaja voi napauttaa merkkiä tai painaa Enteriä tai välilyöntiä suoraan Ellaa ohjatessaan. Tarkista silloin sijainti uudelleen ja käytä toiminnon nykyisiä ehtoja ja palautetta esimerkiksi paikan ollessa varattu.
4. **Ella ja esinevalinta.** Ellan ohjaus ja jatkuva valinta ovat erillään esineen tai muun hahmon tilapäisestä valinnasta. Tilapäinen valinta näyttää omat sijoitteluvihjeensä ja voi peittää liikkumisen toimintomerkin, kunnes sijoittelu päättyy tai perutaan. Muut hahmot, kissat ja esineet toimivat edelleen vetämällä tai napauttamalla. Ellan siirtyminen ja Ellan omat kohteisiin sidotut toiminnot käyttävät uusia ohjaimia ja toimintomerkkejä. Ellaa voi edelleen käyttää esimerkiksi vaatteen, hammasharjan tai kannettavan kissan pudotuskohteena.

## Ensimmäiset kohteet huoneittain

| Huone | Taaempi taso ja kulkurajat | Käveltävä toiminto |
| --- | --- | --- |
| Kissakahvila | Tiskin taso. Pöytä estää nousun omalla kohdallaan ja katkaisee ylätason kävelyreitin. | Vitriinin kohdalla **Avaa vitriini**. Asiakkaan ovi säilyttää vierastoimintonsa. |
| Keittiö | Kodinkoneiden edusta. Nouse missä tahansa huoneen kävelyalueella. | **Avaa jääkaappi** tai käynnistä uuni, tehosekoitin tai juomalaite. Reseptit tarkistavat ainekset kuten ennenkin. |
| Keikkasali | Lavan pinta. Nouse lavan kohdalta. Ella voi kävellä lavan reunojen sisällä. | Lavalla **Esiintymään** ja etualan oikeassa laidassa **Avaa vaaterekki**. Esiintyminen käyttää nykyistä esiintyjäpaikkaa ja lavan kapasiteettia. |
| Ellan koti | Pesunurkkauksen taso. Sänky estää nousun omalla kohdallaan ja katkaisee ylätason kävelyreitin. | Altaan kohdalla **Peseydy**, kaapin kohdalla **Avaa vaatekaappi** ja etualalla sängyn vieressä **Nukkumaan**. |

## Toteutuskelpoisuus ja ehdotus

Vapaa kaksiulotteinen liikkuminen on teknisesti mahdollista nykyisillä HTML-painikkeilla, SVG-huoneilla ja prosenttikoordinaateilla. Nykyinen vapaa pudotus voi kuitenkin sijoittaa hahmon myös seinälle, ja liikkuvat hahmot piirretään kiinteiden kalusteiden päälle. Luonteva vapaa kävely vaatisi huonekohtaiset kävelyalueet, jalkapisteisiin perustuvan syvyysjärjestyksen sekä sovitut kulkureitit isojen kalusteiden kohdalla. Huoneiden sommittelumuutokset vaatisivat niiden uudelleentarkistuksen. [Pelitila](../../src/state.ts) · [Käyttöliittymä](../../src/main.ts) · [Huonekuvitus](../../src/art.ts)

Suositus on **vapaa sivuttaiskävely kahdella tasolla**. Huonedata määrittelee ylemmän tason kuljettavat osuudet, tason korkeuden ja toimintojen lähialueet. Kohdista Ellan jalat kävelypintaan ja säädä peittyminen erikseen siellä, missä tiski tai lava sitä tarvitsee. Pienet esineet, vieraat ja kissat voivat jäädä käytävälle ilman törmäystä. Selkeät kävelyalueet ja lyhyt askelanimaatio riittävät ilman yleistä törmäysmoottoria.

Lattian napautusta voi kokeilla myöhemmin valinnaisena ohjaustapana. Ella kävelisi silloin saman tason napautettuun kohtaan. Toimintomerkki vaatisi edelleen oman napautuksensa.

## Hyväksymiskriteerit

- Ella näkyy ohjattavana kaikissa neljässä huoneessa. Esineen valitseminen, sijoittaminen ja valinnan peruminen eivät vaihda ohjattavaa hahmoa. Ellan kulku onnistuu molempiin suuntiin kaikista kolmesta huonerajasta ja pysähtyy maailman päissä. Etualan reittiviivat ja nuolet osoittavat naapurihuoneisiin vievät reunat.
- Ylös siirtää Ellan vain yhdelle taaemmalle tasolle. Suunta ylös tai alas säilyttää Ellan sijainnin vaakasuunnassa. Ylätasolla kävely pysähtyy pöydän, lavan reunan tai sängyn kohdalla. Jos ylös siirtyminen estyy, pelaaja saa lyhyen vihjeen.
- Vitriini, reseptilaitteet, lava, pesunurkkaus ja sänky ovat saavutettavissa taulukon mukaisesti. ✓ ilmestyy sopivalla tasolla lähialueella. Kävely kohteen ohi tai kohteen napautus etäältä ei käynnistä Ellan lähitoimintoa. Käyttö tuottaa nykyisen toiminnon palautteen. Varattu sänky, täysi lava ja väärä resepti eivät muuta peliä virheellisesti.
- Ella ja kannettava esine tai kissa siirtyvät yhdessä. Lähtö istuma- tai esiintymispaikasta vapauttaa paikan. Jos pelaaja liikuttaa nukkuvaa Ellaa, Ella nousee sängystä ja päivä pysyy samana. **Aloita aamu** toimii tässäkin tapauksessa vain kerran.
- Uudelleenlataus palauttaa Ellan huoneeseen ja kävelytasolle. Vanhan tallenteen kelvollinen sänky-, istuma- tai lavapaikka säilyy. Vanha irrallinen sijainti sovitetaan lähimmälle kelvolliselle reitille Ellan omassa huoneessa. Muu pelitila, kuten kannettavat, asut ja vuorokausi, säilyy.
- Kävely ja toimintomerkit toimivat hiirellä, näppäimistöllä ja kosketuksella. Kosketusohjaimet mahtuvat pysty- ja vaakasuuntaan sekä jättävät esineiden vetämiseen tilaa. Ella näkyy luontevasti käytävällä, altaan edessä ja lavan pinnalla. Suunnanvaihdot ja huonesiirtymät eivät aiheuta pompahduksia kalusteisiin tai jätä liikettä päälle.

## Riippuvuudet ja testit

Riippuvuudet ovat [maailma ja huonesiirrot](02-maailma.md), [kohdevihjeet](06-sijoittelun-pohja.md) ja [testatut huonesäännöt](../room-rules/README.md). Toteuta ensin pystysiivu, jossa Ella kävelee keikkasalista kotiin, käy pesunurkkauksessa ja menee nukkumaan. Laajenna sama malli kahvilaan, keittiöön ja lavalle. Tarkista toteutuksen yhteydessä vanhat Ellan siirtoon, vetoon ja toimintojen aloitukseen perustuvat testit ja päivitä dokumentoidut käyttötavat sekä muuttuvat huonesäännöt.

- Tilatestit kattavat rajat, tasonvaihdot, lähialueet, varatun sängyn ja täyden lavan, kannettavan siirtymisen, sängystä lähtemisen sekä tallenteen latauksen ja vanhan sijainnin sovittamisen.
- Playwrightissa kävele näppäimistöllä ja kosketuksella kaikkien huonerajojen yli molempiin suuntiin. Varmista, että ✓ näkyy lähialueella ja puuttuu ennen saapumista ja poistumisen jälkeen. Käynnistä resepti, esitys, pesu ja nukkuminen. Kokeile keskeytettyä kosketusta ja varmista, että esineen pudotus toimii edelleen. Lataa tuotantoversio offline-tilassa ja toista vähintään huonesiirtymä ja nukkuminen.
- Aja `npm.cmd run package`. Tarkasta neljän huoneen asettelut työpöydällä sekä Androidin pysty- ja vaakanäkymässä. Ota kuvat erityisesti tiskin kohdasta ja lavan reunasta. Kokeile Android-laitteella, löytyvätkö kulkukohdat ja sängyn toimintomerkki ilman opastusta. Kirjaa emulointi ja laitekokeilu erikseen.

## Toteutus

Kävely, reunan kautta siirtyminen ja tasonvaihto ovat käytössä. Tuolit ja yleisöpenkit saivat myös lähitoiminnon, jolla Ella voi istua. Reseptiohjeet ja keikan käynnistyspalaute ohjaavat käyttämään uutta tapaa. Aiemman tallenteen Ellan huone, paikka ja kannettava ovat palautettavissa samalla tallennusavaimella.

[Manuaalitestauspohja](11-manuaalitestaus.md) sisältää kokeilut Android-laitteelle ja tilan havainnoille. [Koontitarkistuksen tulokset](../progress.md)
