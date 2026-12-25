# Pelimekaniikat ja pelitilan säännöt

Lähtösuunnitelmassa vuorovaikutuskerros on pieni ja deterministinen. Pelitila on riippumaton näkymistä. Käytä yksinkertaisia tyypitettyjä olioita ja puhtaita funktioita tarvittaessa. Alla oleva tietomalli on ohjeellinen.

## Pelin oliot
Määritelmät (muuttumaton katalogi) ja instanssit (ajonaikainen tila) erotetaan. Huone määrittää taustan, rajat, kävely- ja sijoitusalueet, tasot, laitteiden paikat ja navigoinnin. Oliolla on vakaa yksilöllinen tunniste, määritelmän tunniste, huone/sijainti, koordinaatit, tila, mahdollinen säiliö/paikka/kantaja, ulkoasu ja katselusuunta. Hahmoilla on asu, kannettavat esineet, asento ja valinnaiset tarpeet. Kissoilla on ulkoasu, persoonallisuus ja itsenäinen toiminta. Laitteilla on nimetyt paikat, tuetut toiminnot ja tila. Jokaisella siirreltävällä esineellä on täsmälleen yksi omistaja tai sijainti; estä sisäkkäisten säiliöiden syklit ja kaksoiskappaleet. Validoi viittaukset buildissa tai testeissä.

## Vuorovaikutustaulukko

Alla on alkuperäinen yleiskuva. [Huonekohtaiset sijoittelusäännöt](room-rules/README.md) kuvaavat käytössä olevat yhdistelmät, rajat, poikkeukset ja testitapaukset.

| Kyvykkyys / kohde | Tulos | Virhetilanne |
|---|---|---|
| Siirreltävä / vapaa pinta | Siirrä ja säilytä sijainti | Rajaa tai palauta turvalliseen sijaintiin |
| Kannettava / käsi tai tarjotin | Kiinnitä kantajaan, siirrä mukana | Täysi paikka: palauta katoamatta |
| Säilytettävä / avoin yhteensopiva säiliö | Säilytä ja nouda | Suljettu, täysi tai väärä: lempeä näkyvä palaute |
| Syötävä tai juotava / ihminen | Kuluta annos, näytä reaktio, luo tarvittaessa likainen astia | Ei kulutusta väärään kohteeseen |
| Kissanruoka / kuppi tai kissa | Ruokintareaktio ja tyhjä kuppi | Vain kuvitteellista kissanruokaa, ei vaarallisia oikean elämän ruokintaohjeita |
| Lelu / kissa | Leikkianimaatio | Lelu säilyy |
| Puettava / yhteensopiva hahmo | Vaihda asu, säilytä edellinen | Yhteensopimaton palautetaan |
| Istuva / tuoli, sänky, lavapaikka | Kiinnitä paikkaan ja asentoon | Varattu: hylkää tai salli erillinen vaihto |
| Ainesosa / reseptilaite | Tunnista ainekset, muunna atomisesti | Säilytä ainekset, ellei resepti täsmää |
| Likainen astia / allas | Puhdista astia | Esine ei katoa |
| Siivousväline / lika | Poista lika, säilytä väline | Ei tuhoa muita esineitä |
| Hävitettävä / roskis | Poista roska | Arvokkaat esineet suojataan |
| Aktivoitava / napautus | Vaihda laitteen tila tai käynnistä toiminto | Estetty tila ilmaistaan näkyvästi |
| Ihminen tai kissa / ovi tai huonesiirto | Siirrä valittuun huoneeseen kannettavine esineineen | Peruutus säilyttää tilan |

## Ohjaus ja palaute

Ellaa ohjataan nuolinäppäimillä tai kosketuspainikkeilla. Etualan reitti jatkuu huoneiden reunojen yli. Taaemmalle tasolle voi nousta omalta kohdalta, jos siinä on kuljettava alue. Ylätasolla Ella pysähtyy esteeseen tai alueen reunaan ja voi palata etualalle samasta kohdasta. Lähellä näkyvä ✓ käynnistää Ellan toiminnon. Esineen valinnan aikana ✓ näyttää ensin sen sijoittelukohteet. [Ellan liikkumisen story](stories/11-ellan-liikkuminen.md)

Tue hiirtä ja kosketusta yhdenmukaisesti: erota napautus ja vetäminen liikerajan avulla, käytä pointer capturea tai vastaavaa, säilytä vetämisen siirtymä, valitse päällimmäinen kelvollinen kohde, korosta pudotuspaikat ja käsittele vapautus sekä peruutus. Estä vahinkonapautukset vedettäessä ja selaimen vieritys/zoomaus pelialueella. Huoneohjaimet ovat suuria (noin 44–48 CSS-pikseliä tai enemmän). Älä vaadi monikosketusta. Virheellisessä pudotuksessa palauta aiempaan sijaintiin ja anna lyhyt lempeä palaute. Esineet eivät katoa. Pidä tärkeät esineet saavutettavissa ja tarjoa palautustoiminto kadonneille sijainneille. Suosi pientä pomppua, ääntä tai hiukkasefektiä pitkien dialogien sijaan. Vältä nopeaa vilkkumista.

## Reseptien säännöt
Nykyinen valmistus ja tarjoilu kuvataan [keittiön säännöissä](room-rules/kitchen.md) ja [kahvilan säännöissä](room-rules/cafe.md).

Resepti määrittelee ainekset ja määrät, laitteen, tuotoksen ja mahdollisen jääneen astian. Laitteessa on näkyvät syöttöpaikat ja aktivointitoiminto. Kuluta ainekset vasta onnistuneen validoinnin jälkeen ja luo tuotos saavutettavaan paikkaan. Varastojen täydennys on helppoa ja rajatonta. Datapohjaiset vaihtoehdot jakavat mekaniikan. Esimerkiksi maito + mansikka tehosekoittimessa → smoothie; taikina uunissa → keksit; kaakao + maito juomalaitteessa → kuuma kaakao. Luovat täytteet voivat yhdistää perustuotteen ja yhden tai useita näkyviä koristeita ilman satoja reseptejä.

## Päivä ja yö, vieraat ja tarpeet
Käytä erillisiä vaiheen vaihtotapahtumia, ei pakollista lähtölaskentaa. Nukkuminen, herääminen ja päivän vaihto eivät saa kasvattaa päivälaskuria kahdesti. Vieraat saapuvat vaiheen tai kutsun perusteella; rajaa määrä ruuhkautumisen estämiseksi. Käytä testien toistettavuutta varten satunnaissiementä. Tarpeet eivät estä perusleikkiä; ilmaise ne haukotuksella, naukaisulla tai ajatuskuplalla. Ei pakollisia kotitöitä tai miinuspisteitä. Rajaa itsenäistä käyttäytymistä ja keskeytä se vedettäessä. Musiikki ja efektit loppuvat keikan päättyessä ja tarvittaessa sovelluksen siirtyessä taustalle.

## Tallennus
Tallenna soveltuvin osin huoneet, sijainnit, säiliöt ja paikat, asut, vaihe/päivä, kissat, vieraat, reseptit/varasto, lika, asetukset ja syntymäpäivätila. Tallenna atomisesti valmistuneiden vuorovaikutusten jälkeen, yhdistä tiheät tallennukset ja varmista tallennus näkyvyys- ja elinkaaritapahtumissa mahdollisuuksien mukaan. Palauta kelvollinen tilanne uudelleenlatauksessa; virheellisestä tallenteesta palaudutaan turvallisesti, mieluiten viimeiseen toimivaan varmuuskopioon. Versioi tallennukset ja testaa migraatio tai hallittu nollaus. Nollaus vaatii vahvistuksen. Ei henkilötietojen keruuta.
