# Julkaisun hyväksymiskriteerit ja todisteet

P0-kriteerit ovat pakollisia, ellei käyttäjä hyväksy poikkeusta. Jos kriteeri ei täyty, kutsu tulosta prototyypiksi tai julkaisuehdokkaaksi, ei valmiiksi syntymäpäiväjulkaisuksi. P1/P2 seurataan erikseen. Kirjaa hyväksytty/hylätty/ei ajettu, komento, laite/selain ja todiste. Älä keksi tuloksia.

| ID | P0-kriteeri / havaittava hyväksyntä |
|---|---|
| A01 | Asennus puhtaaseen työtilaan lockfilesta; dokumentoidut npm-komennot ja VS Coden F5 ajavat pelin. Tuotantobuild onnistuu. |
| A02 | Neljä erilaista käytettävää huonetta; navigointi toimii ja huonetila säilyy. Olennainen käyttöliittymä ei leikkaudu edustavissa Androidin vaaka- ja pystynäkymissä (tai käytettävä selkeä kääntöruutu). |
| A03 | Kosketus- ja hiirivetäminen, napautus, peruutus ja virheellinen pudotus toimivat; esineitä ei katoa tai monistu. Hahmot ja kannettavat esineet siirtyvät huoneiden välillä. |
| A04 | Ella ja vähintään kolme muuta ihmishahmoa; vähintään kolme erilaista toimivaa kissaa, yhdeksän ulkoasun tavoite raportoitu. Kissat reagoivat silittämiseen, ruokaan, leluun ja petiin. |
| A05 | Kahvila avataan, vieras saapuu tai kutsutaan, istuu ja saa ruokaa/juomaa, reaktio näkyy, likainen astia voidaan pestä. Vähintään kolme toimivaa reseptiä eri laitteilla, varastotäydennys, virheellinen resepti säilyttää ainekset. |
| A06 | Vähintään yksi toimiva keikkateema, esiintyjä lavalla, musiikkisilmukka käyttäjän eleen jälkeen, mykistys, kaksi valoväriä ja yksi efekti, yleisön tarjoilu, Ella ja kissa lavalle; keikan lopetus pysäyttää musiikin ja efektit. |
| A07 | Siivousväline poistaa lian, astiat voidaan pestä, roskiin heittäminen suojaa arvokkaat esineet. Ella voi pukea pyjaman, peseytyä/pestä hampaat ja nukkua sotkusta huolimatta. |
| A08 | Pelaaja voi vaihtaa vaihetta ja aloittaa seuraavan päivän. Ei pakotettua etenemistä tai oikeaa odottelua; nukkuminen ei kasvata päivää kahdesti. Aiemmat sotkut ja järjestelyt säilyvät. |
| A09 | Uudelleenlataus säilyttää merkityksellisen pelitilan ja asetukset. Virheellisestä tallenteesta palaudutaan hallitusti; nollaus vaatii vahvistuksen ja peruutus säilyttää tilan. |
| A10 | Syntymäpäiväjuhla on löydettävissä, suomenkielinen tervehdys oikein, yhdeksän kynttilää/tähteä, toistaminen ja sulkeminen mahdollisia. Vähintään yksi muu valinnainen löytö. |
| A11 | Tuotantobuildissa manifesti, kuvakkeet ja service worker, tarjoilu HTTPS:n tai localhostin kautta. Välimuistin onnistuneen alkulatauksen jälkeen offline-uudelleenlataus ja peruspeli pakollisine äänineen ja materiaaleineen toimivat. Ei pakollisia ulkoisia ajonaikaisia pyyntöjä. |
| A12 | Omaperäiset tai luvalliset kuvat ja äänet, yhtenäinen selkeä ilme, kaikki näkyvät käytössä olevat ohjaimet toimivat, ei mainoksia/seurantaa/tunnuksia/ostoksia tai kiellettyä sisältöä. Materiaalien lähteet ja väliaikaiset kuvat dokumentoitu; ihminen hyväksyy lopullisen ilmeen. |
| A13 | Typecheck, lint, yksikkö-/integraatiotestit ja soveltuvat selaintestit onnistuvat; ei odottamattomia konsolivirheitä ydinskenaarioissa. Kuvakaappaukset tarkastettu edustavissa koissa; oikean Android-laitteen todentaminen kirjattu erikseen emuloinnista. |
| A14 | Vähintään 25 käyttökelpoista esinemääritelmää, ydinesineet saavutettavissa, vuorovaikutuksia voi yhdistellä. Ei tiedossa olevia kriittisiä virheitä. Ihminen hyväksyy oikean Android-laitteen pelikokemuksen ennen lahjan antamista. |

## Vähimmäistason päästä päähän -testiskenaariot
1. Uusi peli → siirrä Ellaa/kissaa → ruoki/silitä → säilytä/nouda esine → vaihda huonetta kannettavan esineen kanssa → lataa uudelleen → tarkista tila.
2. Valmista kolme reseptiä keittiössä. Avaa kahvila → varmista asiakkaan saapuminen → tarjoile → pyyhi murut → sulje kahvila. Pese astia ja täydennä varasto. Kokeile virheellistä reseptiä tai pudotusta ja varmista, ettei mitään katoa.
3. Valmistele → kutsu esiintyjä → käynnistä keikka → vaihda valoja/efektiä → tarjoile fanille → siirrä Ella/kissa lavalle → mykistä/palauta ääni → lopeta keikka → varmista äänen pysähtyminen.
4. Siivoa yksi sotku, jätä toinen → pyjama → pesu → sänky → aamu → varmista täsmälleen yksi päivän lisäys ja jäljellä oleva sotku.
5. Syntymäpäiväyllätys → sulje → toista. Nollauksen peruutus ja vahvistus; virheellisestä tallenteesta palautuminen.
6. Tuotantobuild HTTPS/localhost → täytä välimuisti → katkaise verkko → lataa uudelleen → käy kaikissa huoneissa ja suorita ydintoiminto äänen kanssa. Validoi päivityspolku ja ettei eri versioiden materiaaleja sekoitu.

## Manuaalinen kuva- ja laitetarkastus
Käytä oikeaa Android Chromea mahdollisuuksien mukaan; emulointi ei korvaa sitä. Tarkista asennus, lentotilassa käynnistyminen välimuistin täytön jälkeen, sormella vetämisen tuntuma, näytön turvalliset alueet, suunnanvaihdot, ääni, tekstin luettavuus, taustalta palaaminen, lataus, käyttöliittymän päällekkäisyyksien puuttuminen ja nollauksen turvallisuus. Pelaa vähintään yksi kokonainen päivä ja vapaan leikin jakso. Ihminen arvioi ilmeen yhtenäisyyden ja leikin hauskuuden; automaattiset testit eivät todista hauskuutta. Ota kuvakaappaukset neljästä huoneesta, kahvilatoiminnosta, konsertista ja syntymäpäivästä. Kirjaa testaamatta jääneet laitteet rehellisesti.
