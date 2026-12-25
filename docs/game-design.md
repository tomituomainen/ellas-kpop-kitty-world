# Pelisuunnitelma

Tämä dokumentti kuvaa pelin lähtösuunnitelman. Käytössä olevat toiminnot ja niiden rajat löytyvät [huonesäännöistä](room-rules/README.md).

## Maailma ja liikkuminen (P0)
Neljä kiinteää huonetta, ensisijaisesti vaakasuunnassa, responsiivisella skaalauksella ja helppokäyttöisellä navigoinnilla. Kapealla pystynäytöllä ohjaimet sovitetaan näytölle. Ella kävelee sivuttain huoneesta toiseen ja voi siirtyä omalta kohdalta yhden tason taaemmas siellä, missä huoneen asettelu antaa tilaa. Huonevälilehdet vievät Ellan suoraan valittuun huoneeseen. Kissa tai esine kulkee Ellan sylissä mukana. Muut hahmot ja esineet voi siirtää erillisellä siirtotoiminnolla. [Ellan liikkumisen story](stories/11-ellan-liikkuminen.md)

| Huone | Kalusteet ja laitteet | Leikkiesimerkkejä |
|---|---|---|
| Kahvila | Sisäänkäynti, pöydät, tuolit, tiski, vitriini, kahvikone, kiipeilypuu, pedit ja kupit | Asiakkaiden istuttaminen, tarjoilu, kissojen silittely, kahvilan avaaminen ja sulkeminen |
| Keittiö ja varasto | Jääkaappi, kaapit, uuni, tehosekoitin, allas/astianpesukone, roskis, siivoushylly | Ruoanvalmistus, säilytys, tiskaus ja siivous |
| Keikkasali | Lava, yleisöpaikat, valot, ääniohjaimet, takahuoneen vaaterekki | Artistien vastaanotto, pukeutuminen, tarjoilu, esiintyminen, efektit |
| Ellan koti | Sänky, vaatekaappi, peili, pesunurkkaus, kissanpeti ja puhelin | Pukeutuminen, peseytyminen, syöminen, nukkuminen ja vieraiden kutsuminen |

## Vuorokausirytmi (P0)
Pelaaja vaihtaa vaihetta aurinko-, kuu- tai kellopainikkeella ilman oikeaa odottelua. Kuvitteelliset ajat: 08.00 herääminen, 10.00 kahvila, 17.00 valmistelut, 19.00 konsertti, 22.00 sulkeminen, 23.00 uni. Vaihe muuttaa tunnelmaa, mahdollisia vierailijoita ja vihjeitä, muttei estä vapaata leikkiä. Sängyssä nukkumisen jälkeen pelaaja valitsee heräämisen tai seuraavan päivän; estä päivän vaihtuminen kahdesti. Sotkut ja järjestelyt säilyvät. Kahvilan avaamiselle/sulkemiselle ja keikan käynnistämiselle on omat ohjaimet. Päivä- ja yötunnelma toimii myös ilman aikataulun noudattamista.

## Kahvila ja keittiö
P0: vedä ruokaa tai juomaa hahmolle tai pöydälle, istuta vieraita, näe yksinkertainen toivekupla ja iloinen reaktio, täydennä tarjoiluvarastoa, valmista vähintään muutama resepti laitteilla, pese käytössä likaantuneet astiat ja palauta ne säilytykseen. Asiakkaat saapuvat ja lähtevät ovesta tai vierailijaohjaimella; artistin voi tuoda kahvilaan. Ei jonotusrangaistuksia.

P1: usean esineen tarjotin, lisää reseptejä, kakkujen koristelu, mukaan otettavat annokset, leikkikassa ilman oikeaa rahaa ja vapaasti yhdisteltävät täytteet. Virheelliset yhdistelmät palauttavat esineet turvallisesti tai jättävät ne näkyville.

## Kissat
P0: erilaisia kissoja, silittäminen ja sydän- tai kehräysreaktio, ruokinta, siirtäminen ja sylissä pitäminen, lelut, nukkuminen pedissä ja kiipeilypuussa oleilu. Pieni itsenäinen käyttäytyminen tekee kissoista eläviä, mutta niitä voi siirtää milloin vain. P1: harjaaminen, asut, piiloutuminen, hiekkalaatikon siivous, persoonallisuudet ja lavaesiintymiset. Kissat eivät kärsi tai katoa pysyvästi. Piiloutuneen kissan saa helposti takaisin.

## Konsertti
P0: valitse teemakeikka, kutsu esiintyjiä, siirrä heidät lavalle, käynnistä ja pysäytä omaperäinen musiikki tai lyhyt musiikkisilmukka, vaihda vähintään kahta valoväriä ja yhtä efektiä, tarjoile yleisölle ja päästä Ella sekä kissa lavalle. Yksinkertaiset esiintymisanimaatiot ilman rytmipisteitä. Ääni alkaa vasta käyttäjän toimesta; mykistys ja maltillinen äänenvoimakkuus. Keikan päättäminen pysäyttää äänet ja efektit, vapaa leikki jatkuu.

P1: viisi teemaa, asujen vaihto, eri musiikkisilmukat, soittimet, valotikut, takahuoneen valmistelut sekä kuvitteelliset nimikirjoitukset ja selfiet. P2: valinnainen rytmiminipeli.

## Koti ja siivous
P0: poista lika mopilla tai liinalla, pese astiat altaassa, laita vain hävitettäviä esineitä roskiin, pue Ellalle pyjama, pese hampaat ja peseydy näkyvillä toiminnoilla, laita Ella sänkyyn. Tarvevihjeet (väsymys, nälkä, ilo, likaisuus) ovat valinnaista palautetta. Sotku ei estä nukkumista. P1: pyykinpesu, suihkuanimaatio, lisää vaatteita ja kissojen kotihoito.

## Luova leikki ja käyttöliittymä
P0: siirtäminen, napauttamalla aktivointi, nostaminen/laskeminen, säilytys ja nouto, istuminen/makaaminen, ruokkiminen, yksinkertainen pukeminen, selkeä palaute, huoneiden väliset siirrot ja pysyvä pelitila. Pelin puhelin tai pieni työkalupalkki tarjoaa vaiheen, huoneen, äänet, vieraat ja asetukset. P1: kuvitteellinen keikkakalenteri ja viestit, kissakirja, reseptit ja kamera. P2: paikallinen albumi, koristekauppa ilman ostoksia ja huonekalujen vapaa järjestely. Kaikki näkyvät puhelinkuvakkeet toimivat; keskeneräiset piilotetaan.

## Syntymäpäiväyllätys (P0)
Löydettävä kakku tai lahja käynnistää omaperäisen juhlan: yhdeksän kynttilää tai tähteä, kissat ja esiintyjät, konfetti ja tervehdys ”Hyvää 9-vuotissyntymäpäivää, Ella!”. Ei tarvitse avata kotitöillä. Juhlan voi toistaa tai sulkea. Yksityistä valokuvaa ei tarvita.
