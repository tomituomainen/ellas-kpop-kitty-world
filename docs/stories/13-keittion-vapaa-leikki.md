# Story 13 · Ohjattu kokkailu ja vapaa leikki keittiössä

> [Story 19](19-huonetoiminnot-ja-aanipalaute.md) Reseptit avataan laitteista ja tarvikkeet täydennetään hyllyltä. Huonevalikon Tee herkkuja -valinta poistuu.

**Tila:** Toteutettu paikalliseen peliin. [Keittiön säännöt](../room-rules/kitchen.md) kuvaavat käytössä olevat yhdistelmät ja [edistyminen](../progress.md) varmennukset.

## Testipalautteen muutokset

Story 25:n jatkotarkennus korvaa vanhat keittiön painiketoiminnot: resepti- ja jääkaappiohje avautuvat pelialueen sisään. Ohje vihjaa tarvittavan tavaran ja sen sijainnin, mutta tavaraa ei lisätä tai poisteta painamalla ohjepaneelin painiketta. Pelaaja siirtää sen itse laitteeseen. Laitteen napautus avaa ohjeen; se ei käynnistä valmistusta. Nimetty valmistustoiminto on käytettävissä vasta, kun tarvittavat tavarat ovat laitteessa.

Maito, mansikka ja taikina ovat uuden pelin alussa sekä **Täydennä tarvikkeet** -toiminnon jälkeen jääkaapissa. Jääkaapissa näkyvät tavarat voi vetää suoraan laitteeseen. Astiat ja kaakaojauhe jäävät näkyviin hyllylle. Altaalla on **Pese kädet**. Moppi kuivaa vesilätäkön ja siivousliina pyyhkii keksimurut työtasolta. Siivousvälineet eivät käy jääkaappiin. Tähtikeksit voi tarjota myös kissalle. Smoothie ja kaakao tarjoillaan ihmisille.

Moppi ja liina ovat aluksi kaappitasolla altaan yläpuolella. Väline palaa sinne keittiössä siivoamisen jälkeen. Paperiroska on ryppyinen mytty, ja käsienpesu palauttaa roskiin heitetyn mytyn lattialle.

## Tavoite

Kun pelaaja tulee keittiöön, hän voi napauttaa **Tee herkkuja** ja valita, mitä haluaa tehdä. Jos hän aloittaa leikin suoraan tavarasta, keittiö näyttää, mihin tavara sopii. Pelaaja saa ensimmäisen annoksen valmiiksi ja voi tarjota sen Ellalle tai viedä kahvilaan ilman ulkopuolista ohjetta. Välillä voi järjestellä tavaroita, kaataa vettä tai leikkiä Lumin kanssa. Pelaaja päättää tahdin ja voi vaihtaa tekemistä kesken kaiken.

## Lähtötilanne

Ennen muutosta ketju oli **Reseptit → lisää ainekset laitteeseen → kävele taaemmalle tasolle laitteen eteen → ✓ → ota annos laitteen vierestä**. Maito ja mansikka kuuluivat tehosekoittimeen, taikina uuniin sekä maito ja kaakaojauhe juomalaitteeseen. Valmiin annoksen pystyi tarjoamaan ihmiselle. Pesuallas pesi likaiset astiat ja roskis otti paperiroskan.

- Korostus kertoi, mihin raaka-aineen voi sijoittaa. Esimerkiksi maito pääsi uuniin, vaikka keksireseptiin tarvittiin vain taikina. Virheen huomasi vasta, kun yritti käynnistää laitteen.
- Reseptiluettelo näytti yhdistelmät erillisessä ikkunassa. Reseptin vaihe, puuttuvat ainekset ja seuraava painallus eivät näkyneet suoraan laitteen kohdalla.
- Jääkaappiin laitettu tavara katosi näkyvistä, kunnes kaapin avasi. Täydennys lisäsi puuttuvia vapaita aineksia lattialle ja saattoi lisätä uuden myös silloin, kun sama aines oli jo laitteen sisällä.

Lähtötilanteen arvio perustui koodiin, sääntöihin ja olemassa olleeseen selaintestiin, joka kattoi kolmen reseptin valmistuksen ja uuniin laitetun maidon palautteen.

## Pelaajan polku

1. **Valitse tekeminen.** Keittiöön tullessa **Tee herkkuja** näyttää kuvalliset valinnat **Mansikkasmoothie**, **Tähtikeksit** ja **Kuuma kaakao**. Reseptin valinta osoittaa laitteen. Myös laitteen napautus ja Ellan nykyinen lähitoiminto avaavat saman reseptin.
2. **Etsi ja siirrä ainekset.** Valitun laitteen sisäinen ohje nimeää puuttuvat osat ja kertoo, löytyykö tavara jääkaapista vai hyllyltä. Ainekset ja astia siirretään yksitellen laitteeseen. Ohjepaneelin painike ei lisää niitä. Puuttuvat maitotuotteet ja muut raaka-aineet saa **Täydennä tarvikkeet** -toiminnolla.
3. **Valmista.** Kun ainekset ja tyhjä, puhdas astia ovat paikallaan, laitteen ohje näyttää **Sekoita smoothie**, **Paista keksit** tai **Tee kaakao** -toiminnon. Valmistuspainike on käytettävissä myös laitteen kohdalla. Pelipalautteessa laitteen ottopaikka korvattiin työtasolla tai vapaalla lattian annospaikalla. Resepti-ikkuna näyttää neljän sekunnin ajan esimerkiksi **Herkullinen kaakao valmiina pöydällä!** ja sulkeutuu automaattisesti. Jos annos päätyy lattialle, viesti kertoo sen.
4. **Jatka omalla tavalla.** Napauta **Tarjoa Ellalle**, valitse toinen samassa huoneessa oleva ihminen tai siirrä valmis annos pöydälle tai kahvilaan. Tarjoilusta jää sama astia tyhjänä ja likaisena. Sen voi pestä, siirtää sivuun tai ottaa uuden astian hyllyltä.

Reseptin ohje on auki yhdelle laitteelle kerrallaan. Sen sulkeminen tai reseptin vaihtaminen jättää laitteeseen jo sijoitetut ainekset ja astian. Ne voi siirtää takaisin yksitellen. Sopivan aineksen pudotus avaa laitteen ohjeen automaattisesti. Valmistuksen käynnistää nimetty toiminto vasta kaikkien osien ollessa paikallaan.

| Valmis herkku | Laite | Ainekset ja astia |
| --- | --- | --- |
| Mansikkasmoothie | Tehosekoitin | 1 maito, 1 mansikka, 1 lasi |
| Tähtikeksit | Uuni | 1 taikina, 1 lautanen |
| Kuuma kaakao | Juomalaite | 1 maito, 1 kaakaojauhe, 1 muki |

Valitulle tavaralle näytetään toiminnon nimi tai sijoitteluvihje. Laite hyväksyy vain reseptiin vielä puuttuvan aineksen tai siihen sopivan tyhjän ja puhtaan astian. Väärä, ylimääräinen tai päällekkäinen aines palaa lähtöpaikkaan. Pelaaja saa tilanteeseen sopivan ohjeen, kuten *Uuniin tarvitaan taikina* tai *Maito on jo lisätty*. Täysi työtaso ohjaa annoksen lattialle. Jos sielläkään ei ole annokselle tilaa, reseptiohje jää auki ja ainekset säilyvät laitteessa.

## Keittiön muut leikit

| Pelaaja tekee | Sääntö ja lopputulos | Näkyvä palaute |
| --- | --- | --- |
| Laskee tavaran, kissan tai vieraan lattialle tai matolle | Vapaa näkyvä lattia hyväksyy olion. Esineen pohja tai hahmon jalat osoittavat paikan. Seinälle, ulos huoneesta tai varattuun kalustepaikkaan tähdätty pudotus palauttaa olion lähtöön. Ellaa ohjataan edelleen nuolilla. | Sijoitusmerkki näkyy vedon aikana, ja olio laskeutuu paikalleen. Hylkäyksessä näkyy esimerkiksi *Kokeile lattiaa*. |
| Järjestelee tavaroita työtasolle | Lähin vapaa paikka valitaan neljästä näkyvästä paikasta. Raaka-aine, astia tai annos vie yhden paikan. Tavaran voi ottaa takaisin lattialle. Täysi työtaso säilyttää itse siirrettävän tavaran lähtöpaikassa. | Tavara asettuu tasolle. *Lasi työtasolla* tai *Työtaso on täynnä*. |
| Avaa jääkaapin tai täydentää tarvikkeita | Jääkaapin kuusi omaa säilytyspaikkaa näkyvät avatessa. Tavaran voi vetää suoraan vapaaseen kohteeseen. Varattu noutopaikka jättää tavaran kaappiin. Erillisellä hyllyllä on neljä paikkaa kaakaojauheelle, lasille, mukille ja lautaselle. Täydennys tuo maidon, mansikan ja taikinan jääkaappiin sekä täydentää tarvittaessa hyllyä. Muualla huoneessa olevat tavarat pysyvät paikoillaan. | Jääkaapin sisältö näkyy pelialueella. Täydennetyt tavarat näkyvät jääkaapissa tai hyllyllä. *Tarvikkeet jääkaapissa ja hyllyllä!* tai *Tarvikkeet ovat jo esillä*. |
| Tarjoaa tai vie annoksen kahvilaan | Valmis juoma tai keksilautanen liikkuu yhtenä esineenä, vie yhden tasopaikan ja säilyttää sisältönsä huonesiirrossa. Kyseiset annokset sopivat ihmisille. **Tarjoiluehtoa täydennetty.** [Testipalautteen](#testipalautteen-muutokset) mukaan tähtikeksit sopivat myös kissoille. Tyhjä tai likainen astia säilyy, jos sitä yrittää tarjota. | Muki kallistuu tai hahmo maiskuttaa. *Hörps!* tai *Nam, tähtikeksejä!* |
| Pesee astian tai kaataa vettä | Pesupisteellä **Pese** puhdistaa tyhjän likaisen astian ja palauttaa sen altaan viereen. **Täytä vedellä** täyttää tyhjän puhtaan lasin samassa paikassa. Näillä yhdistelmillä ✓ ja veto tekevät saman toiminnon. Täyttä astiaa tai muuta esinettä ei muuteta. Vettä voi tarjota ihmiselle tai siirtää kahvilaan. | Pesussa kuplia, täytössä vesijuova. *Puhdasta tuli!* tai *Lasi täynnä vettä!* |
| Leikkii Lumin kanssa | Lumi voi oleskella lattialla ja matolla. Napautus silittää. Keittiöön lisätään leluhiiri, jonka voi antaa mille tahansa keittiössä olevalle kissalle. Lelu säilyy lähtöpaikassaan. Kissojen paikka on lattialla, matolla tai sylissä. | Silittäessä sydän, leikissä tassun kurotus. *Prrr!* tai *Lumi nappasi hiiren!* |
| Pyyhkii muruset tai laittaa paperin roskiin | Nykyinen liina tai moppi poistaa sotkun. **Siivousehto korvattu.** [Testipalaute](#testipalautteen-muutokset) määrittää mopin lätäkölle ja liinan muruille. Roskis ottaa vain paperiroskan. Näitä voi tehdä omaksi iloksi, ja reseptit ovat käytettävissä myös silloin, kun keittiössä on sotkua. | Murut kutistuvat tai roskis heilahtaa. *Siistiä tuli!* tai *Paperi roskiksessa!* |

Vedossa näkyvä esineen pohjapiste kertoo, mihin esine olisi laskeutumassa. ✓ tai nimetty painike käyttää merkittyä kohdetta. Nimilappu tai läpinäkyvä painikealue ei peitä vapaata lattiaa. Kesken vedon voi siirtyä väärältä kohteelta sopivaan tai perua sijoituksen. Napautus ja veto käyttävät samaa sijoitteluarviota.

Lyhyt teksti ja pieni reaktio näkyvät laitteen tai hahmon kohdalla, tai huoneen otsikon alla, jos kohdan vieressä ei ole tilaa. Esimerkiksi uuni välähtää, kun keksit valmistuvat. Onnistumisen voi ymmärtää ilman ääntä. Laitteen pysyvä tilateksti kertoo puuttuvat osat myös reaktion päätyttyä. Vähennetyn liikkeen tilassa teksti ja kohteen ilmeen muutos riittävät.

## Toteutettavuus ja työjärjestys

1. **Reseptin löytäminen ja valmistus.** Hyödynnetään nykyisiä reseptimäärittelyjä, sijoitteluarviointia ja Ellan lähitoimintoja storyista [06](06-sijoittelun-pohja.md), [08](08-keittion-sijoittelu.md) ja [11](11-ellan-liikkuminen.md). Ensimmäinen päästä päähän -ketju on smoothie hyllyltä tarjoiluun. Samalla mallilla lisätään keksit ja kaakao. Astioiden täyttö ja lautasen sisältö perustuvat [storyn 12](12-kissakahvilan-vapaa-leikki.md) toimintaan. Useita huoneita käyttävä annos on syytä tarkistaa ensimmäisenä, koska valmistus, tarjoilu ja tiskaus käsittelevät samaa esinettä.
2. **Vapaa sijoittelu ja tarvikkeiden näkyvyys.** Sovitetaan kahvilan sijoitteluperiaate keittiön seinä–lattiarajaan ja mallinnetaan työtason, hyllyn sekä laitteiden erilliset paikat. Hylly ja työtaso tarvitsevat nykyiseen tyyliin sopivat kuvat. Osumakohdat tarkistetaan erityisesti pienessä vaakanäkymässä.
3. **Vesi ja kissaleikki.** Käytetään nykyistä vesimääritystä, lasia, leluhiirtä ja yhteisiä kissa- sekä siivoustoimintoja. Kokeillaan pesupisteen kahta toimintoa tyhjällä puhtaalla, täydellä ja likaisella astialla.

Tallennetaan laitteeseen asetetut tavarat, valmiit annokset astioineen sekä hylly-, taso- ja lattiasijainnit. Valmistuksen, tarjoilun ja huonesiirron tilamuutos tehdään kerralla, jotta toistuva painallus tai uudelleenlataus animaation aikana ei kopioi annosta. Vanhoissa tallenteissa valmiit irtoannokset pysyvät käyttökelpoisina ja jääkaappiesineet noudettavina. Väärät tai ylimääräiset vanhat laiteainekset siirretään näkyvälle vapaalle lattialle laitteen lähelle. Myös irtonaiset seinäsijainnit palautetaan vapaalle lattialle. Tarkastetaan, että kahvilan kannu, astiat ja tarjoilu toimivat edelleen omilla nykyisillä säännöillään.

## Hyväksymiskriteerit ja testit toteutukselle

| Tarkistus | Odotettu tulos |
| --- | --- |
| Ensikertalaisen kokeilu uudessa pelissä | Pelaaja tekee smoothien ja tarjoaa sen Ellalle ilman suullista ohjetta tai README:tä. Kokeile erikseen aloittamista reseptivalinnasta ja suoraan maidosta. |
| Kolme reseptiä ja ohjepaneeli | Tarkista, että laite avaa pelialueen sisäisen ohjeen eikä valmista napautuksesta. Raaka-aineet ja astia siirretään laitteeseen itse; ohjeessa ei ole niiden lisäämis- tai poistopainikkeita. Laitteen tila kertoo seuraavan vaiheen ja valmistustoiminto aktivoituu vasta kaikkien osien ollessa paikallaan. Vie yksi valmis annos kahvilaan tarjoiltavaksi. |
| Virhetilanne ja paluu leikkiin | Kokeile maitoa uuniin, toista maitoa samaan laitteeseen, väärää tai likaista astiaa, puuttuvaa ainesta sekä täyttä työtasoa ja täysiä lattian annospaikkoja. Palaute kertoo, mitä voi tehdä seuraavaksi. Tavarat säilyvät. Varmista, että keskeytettyä reseptiä voi jatkaa tai purkaa. |
| Hylly, jääkaappi ja työtaso | Tarkista uuden pelin varastopaikat. Täydennä kahdesti, vedä jääkaapista aines laitteeseen ja kokeile täyttä työtasoa sekä vapaata lattiaa aivan sen vieressä. Täydennys lisää puuttuvat raaka-aineet jääkaappiin ja pitää kaakaojauheen sekä astiat hyllyllä. Seinälle pudotus ja vedon peruminen säilyttävät lähtöpaikan. |
| Tarjoilu ja vapaa leikki | Tarkista annoksen kuluminen kerran, saman astian tiskaus, veden tarjoilu, Lumi matolla ja hiiren toistuva käyttö. Varmista, että siivous ja tiskaus voi ohittaa seuraavaa annosta tehdessä. |
| Tallennus ja vanha peli | Lataa uudelleen kesken reseptin ja heti valmistuksen sekä tarjoilun jälkeen. Tarkista vanha tallenne, jossa on väärä aines uunissa, valmis kaakao ja astia jääkaapissa. Sisältö ei häviä eikä kahdennu. |
| Selain ja Android | Aja `npm.cmd run package`. Tarkista Playwrightilla tuotantoversion offline-uudelleenlataus, hiiri, kosketus ja näppäimistö. Katso työpöydän sekä Android-emulaation pysty- ja vaakasommittelu, palaute ja vähennetty liike. Kirjaa fyysisen Android-laitteen ensikokeilu erikseen. |

Päivitä toteutuksen yhteydessä [keittiön säännöt](../room-rules/kitchen.md), sääntötaulukot, olemassa olevat selainpolut sekä toteutuksen varmennukset [edistymisraporttiin](../progress.md).
