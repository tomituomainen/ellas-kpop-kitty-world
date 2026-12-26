# Story 12 · Vapaampi leikki kissakahvilassa

> [Story 19](19-huonetoiminnot-ja-aanipalaute.md) Vitriinin täydennys ja kahvilan aukiolo siirtyvät huoneen kalusteisiin. Ruokakuppi on alusta asti vitriinissä.
> [Story 23](23-kahvilan-avaaminen-ja-vieraat.md) lisää kolmannen tuolin ja antaa kahvilan aukiololle asiakas-, tarjoilu- ja siivoussäännöt.

> [Story 17](17-ellan-liikkuminen-ja-vierailut.md) Vieraan vanha kutsu ja ulosohjaus korvattiin yhteisellä puhelimella ja Heippa-reunanuolilla. WC-ovi säilyi.

**Tila:** Toteutettu paikalliseen peliin hyväksymiskriteerien mukaisessa laajuudessa. Käytössä ovat nykyinen Kakkupala, vapaampi sijoittelu, tarjoilu ja kissaleikki sekä vitriini, WC ja uloskäynti. [Kahvilan säännöt](../room-rules/cafe.md) kuvaavat käytössä olevan toiminnan. [Edistyminen](../progress.md) sisältää varmennukset ja Android-laitteen hyväksynnän tilanteen.

## Testipalautteen muutokset

Vitriinin näkyviltä hyllyiltä saa kaikki siellä olevat esineet. Täydennys tuo astiat leikkiin, ja kahvi valmistuu kaatamalla kannusta mukiin. Kakku ja muffinssi sopivat lautaselle, ja kissanruokapussista voi kaataa tyhjään ruokakuppiin. Uudessa pelissä Mango ja Noki ovat kahvilassa ja Luna Ellan kotona. Esiliina on Ellan kotona. Kissa voi käydä WC:ssä, ja kahvilan palaute näkyy otsikon yhteydessä.

Mukin ja ruokakupin täytössä voi valita kumman tahansa esineen ensin. Täyttö osuu myös astian kosketusalueen reunalta ja toimii samalla tavalla lattialla, vitriinissä, pöydällä ja sylissä. Astia täyttyy siinä huoneessa ja paikassa, jossa se on.

## Tavoite

Pelaaja voi laskea mukin pöydälle, nostaa kissan matolle ja järjestellä kahvilaa vapaasti. Hahmot ja esineet asettuvat näkyvälle lattialle tai niitä kannattelevalle kalusteelle. Leikin tulos näkyy siinä, mihin pelaaja juuri koski.

Tämä story koskee kissakahvilaa. Se jatkaa [storyn 07 sijoittelua](07-kissakahvilan-sijoittelu.md) ja [storyn 11 liikkumista](11-ellan-liikkuminen.md). [Kahvilan nykyiset säännöt](../room-rules/cafe.md) toimivat vertailukohtana. Tätä ehdotusta varten tarkastettiin lähdekoodi. Pelaajan ilmoittamia tilanteita ei toistettu selaimessa.

## Lähtötilanne

- Kohteeton pudotus hyväksyy lähes koko pelialueen. Tämä selittää, miksi kissan voi jättää ilmaan seinää vasten.
- Matto on osa lattian taustakuvaa. Kun napautus tai veto osuu kuvan päällä olevaan hahmoon tai kalusteeseen, käyttöliittymä voi tulkita pudotuksen kohdistetuksi toiminnoksi ja hylätä sen. Tämä on yksi mahdollinen syy matolla koettuun ongelmaan.
- Pöytä hyväksyy mukin ja muut irtoesineet, jos neljästä paikasta jokin on vapaa. Kohdistus perustuu tällä hetkellä sprite-painikkeisiin ja ✓-merkkeihin. Muki pöydälle -tilanne kannattaa toistaa tyhjällä ja täydellä pöydällä sekä vieraan istuessa sen ääressä. Ilmoitetun ongelman tarkka syy on avoin.
- Lankakerällä voi jo leikittää kissaa. Kahvia voi jo tarjota Ellalle ja vieraille, jolloin jäljelle jää likainen muki. Kakkupala toimii ihmisille, ja kissan ruokinta käyttää kissanruokaa. Käyttöliittymä näyttää onnistumisissa yleisen pompun ja sydämen sekä tekstin pelialueen alalaidassa.
- Puhdas ruokakuppi voidaan jo täyttää. Täydennys lisää puuttuvat tarvikkeet lattialle. Kiipeilypuuhun mahtuu yksi kissa. Nykyinen ovi kutsuu Aavan tai lähettää hänet kotiin.

## Sijoittelumekanismi

| Pelaajan kohde | Ehdotettu toiminta |
| --- | --- |
| Vapaa lattia ja matto | Irtoesine, kissa tai vieras jää valittuun vapaaseen kohtaan. Esineen pohja tai hahmon tassut/jalat määräävät kohdan. Maton reunalla pätee sama sääntö kuin muualla lattialla. |
| Näkyvä pöytätaso | Irtoesine asettuu lähimpään vapaaseen paikkaan pöydällä. Käytetään aluksi nykyistä neljää paikkaa. Pöydältä saa vetää esineen takaisin lattialle. Pöydän alla ja sivuilla näkyvä vapaa lattia hyväksyy myös kissan. |
| Tuoli, kissanpeti ja kiipeilypuu | Tuolille mahtuu yksi vieras ja petiin yksi kissa. Kiipeilypuussa on kolme näkyvää paikkaa. |
| Vitriini, syli, WC ja uloskäynti | Käytä korostettua ✓-merkkiä tai vedä näkyvään kohtaan. Vitriinin säilytys ja nouto säilyvät. WC on nykyinen ovi. Vieraalle näytetään erillinen **Ulos**-kohde kahvilan reunassa. |
| Seinä, varattu toimintopaikka tai huoneen ulkopuoli | Seinäpudotus, täyteen pöytään tai varattuun petiin tähdätty pudotus ja huoneen yli vedetty esine palautuvat lähtöpaikkaan. Huoneessa näkyy lyhyt palaute, kuten ”Kokeile lattiaa” tai ”Pöytä on täynnä”. |

Valittu ✓-merkki käynnistää aina merkityn toiminnon. Vedossa selvästi osoitettu toiminto tarkistetaan ensin. Muuten sijoitus tarkistetaan vedettävän hahmon tai esineen pohjan kohdasta. Läpinäkyvä painikealue tai vieressä olevan hahmon nimilappu ei peitä vapaata lattiaa. Aidosti varattuun kohtaan ilmestyy hylkäysvihje, ja pelaaja voi siirtää vedon viereiseen vapaaseen kohtaan ennen irrottamista. Sama arvio tuottaa esikatselun ja lopullisen tuloksen.

Valinnan jälkeen pelaaja voi myös napauttaa vapaata lattiaa tai ✓-merkkiä. Vetäessä hahmon tai esineen alta näkyy pieni sijoitusmerkki, jotta sormen peittämä kohde on helpompi lukea. **Peru valinta** ja seinän napautus peruuttavat valinnan. Ellaa ohjataan edelleen nuolilla ja lähitoiminnoilla. Ella voi olla tarjoilun vastaanottaja siinä missä vieras.

## Kahvilan toiminnot

| Pelaaja tekee | Pelitilan muutos | Huoneessa näkyvä reaktio |
| --- | --- | --- |
| Asettaa Kakkupalan puhtaalle lautaselle | Kakku ja lautanen liikkuvat yhdessä ja vievät pöydällä yhden paikan. Pelaaja voi irrottaa palan tai tarjota koko lautasen. | Pala laskeutuu lautaselle. ”Kakku lautasella!” |
| Tarjoaa Kakkupalan kissalle, Ellalle tai vieraalle | Annos kuluu kerran. Jos pala oli lautasella, sama lautanen jää likaisena lähtöpaikalle. Irtopalasta jää nykyisen tarjoilusäännön mukainen likainen lautanen. Muffinssin voi edelleen tarjota ihmiselle. | Hahmo nyökkää tai maiskuttaa. ”Nam, kakkua!” |
| Kaataa kahvikannusta puhtaaseen tyhjään mukiin | Muki täyttyy samassa paikassa ja kannu palaa lähtöpaikalleen. Kannua voi käyttää uudelleen. Täyden tai likaisen mukin kohdalla mitään ei kulu. | Kannu kallistuu ja kahvijuova käy mukin yllä. ”Muki täynnä!” |
| Tarjoaa täyden mukin Ellalle tai vieraalle | Hahmo juo. Sama muki jää tyhjänä ja likaisena pöydälle tai vapaaseen kohtaan juojan vierelle. Sen voi edelleen tiskata. Tyhjästä mukista ei juoda. | Muki kallistuu suulle. ”Hörps!” |
| Laittaa kissanruokaa puhtaaseen tyhjään ruokakuppiin | Kuppi täyttyy paikallaan. Annoksen voi tarjota kissalle tai asettaa kupin lattialle ja ohjata kissan kupille. Syömisen jälkeen sama kuppi jää tyhjäksi ja likaiseksi. | Täyttäessä raksut putoavat kuppiin. ”Ruoka on valmista!” Syödessä kissa nyökkää. ”Rouskis!” |
| Antaa lankakerän kissalle | Kerä säilyy lähtöpaikassaan, joten leikin voi toistaa. Nukkuva kissa voi leikkiä pedissä ja palata lepoon. | Kerä kierähtää tassujen vieressä. ”Nappasin kerän!” |
| Nostaa kissan kiipeilypuuhun | Kissa asettuu lähimpään vapaaseen paikkaan. Kolme kissaa voi olla puussa yhtä aikaa. Täydestä puusta kissa palautuu lähtöpaikalleen. | Kissa tekee pienen hypyn. ”Luna kiipesi puuhun!” |
| Nostaa kissan vitriiniin | Kissa käy lasin takana ja palaa näkyville vitriinin viereen. Kaikki vitriinissä sillä hetkellä olevat herkut, myös kissanruoka ja valmiit juoma-annokset, häviävät. Jos herkku oli pelaajan omalla astialla, astia jää tyhjänä ja likaisena noudettavaksi. Tyhjäänkin vitriiniin voi hypätä. | Kissa vilahtaa lasin takana ja herkut katoavat pienten murujen saattelemana. ”Voi ei, kaikki herkut menivät!” Tyhjässä vitriinissä ”Ei täällä ollutkaan herkkuja!” |
| Valitsee **Täydennä vitriini** | Perusvalikoiman puuttuvat tuotteet ilmestyvät vitriinin omiin näkyviin paikkoihin. Tarjottavat voi vetää lasin edustalta tai noutaa avaamalla vitriinin. **Noutotapa korvattu.** [Testipalaute](#testipalautteen-muutokset) kuvaa noudon suoraan näkyviltä hyllyiltä. Uusi painallus täydentää vain vapaat valikoimapaikat. Tarjoilut ja pelaajan omat säilytysesineet saavat erilliset paikat. | Herkut ja astiat ilmestyvät hyllyille pienellä pompulla. ”Vitriini täynnä herkkuja!” |
| Ohjaa vieraan ulos | Valitse vieras ja **Ulos** tai vedä vieras merkille. Vieras siirtyy kotiin ja on kutsuttavissa uudelleen. Ella jää kahvilaan ja vieraan mukana kulkeva esine tai kissa seuraa nykyisen huonesiirron säännöllä. | Vieras vilkuttaa ja häipyy reunasta. ”Heippa, nähdään taas!” |
| Ohjaa hahmon WC:hen | Ella käyttää oven lähellä olevaa ✓-merkkiä. Vieraan voi viedä ovelle vetämällä tai valitsemalla ✓-merkin. Ovi käy kiinni ja hahmo palaa heti animaation jälkeen näkyvälle lattialle oven viereen. Käynnin voi toistaa vapaasti. | Ovi avautuu ja sulkeutuu, hahmo vilahtaa sisään ja takaisin. ”WC-käynti tehty!” |
| Silittää kissaa tai laskee sen petiin | Silittäminen on toistettava leikki. Petiin laskettu kissa asettuu nukkumaan. | Silittäessä nousee sydän. ”Prrr!” Pedissä kissa käpertyy. ”Hyvää yötä!” |

Vitriinileikki vaikuttaa vitriinin sisältöön. Pöydällä, lattialla ja hahmoilla olevat annokset jäävät leikkiin, samoin vitriinin kannu ja muut välineet. Täydennyksen perusvalikoima on Kakkupala, muffinssi, kissanruoka, kahvikannu, muki, lautanen, ruokakuppi ja vanhoista tallenteista tuttu valmis kahvi. Kahvilassa täydennetään kerrallaan yksi kannu.

## Jatkoideoita samoille tavaroille

| Idea | Pelitilan muutos | Huoneessa näkyvä reaktio |
| --- | --- | --- |
| Vie puhdas tyhjä muki tai ruokakuppi vesipisteelle | Kahvilaan voi lisätä yhden vesipisteen. Mukiin saa vettä ihmiselle ja ruokakuppiin vettä kissalle. Täyttämiseen käytetään samaa sääntöä kuin kahvin kaatamiseen. | Sininen juova ja pieni loiskahdus. ”Raikasta vettä!” |
| Pyöräytä lankakerää matolla | Kerä kierähtää lyhyesti ja jää matolle. Lähellä oleva vapaa kissa voi ottaa yhden leikkiaskeleen kerää kohti. | Kerä pyörähtää, ja kissa kurottaa. ”Kerä karkasi!” |
| Nosta kaatunut muki pystyyn ja pyyhi kahvitahra | Täyden mukin napautustoiminto **Kaada leikisti** tyhjentää mukin ja luo yhden pyyhittävän tahran. Nykyinen siivousliina tai moppi poistaa tahran. | Muki keikahtaa. ”Hups, lorahti!” Pyyhittäessä tahra kutistuu. ”Puhdasta tuli!” |
| Tarjoa kaksi annosta tarjottimella | Tarjottimelle voi koota yhden lautasen ja yhden mukin samaan pöytäpaikkaan. Pelaaja voi kantaa kokonaisuutta ja ottaa annokset pois yksitellen. | Annos sujahtaa tarjottimelle. ”Tarjotin valmiina!” |
| Kilauta lusikalla tyhjää mukia | Muki ja lusikka säilyvät. Kissaa voi houkutella leikkiin lyhyellä kilahduksella. | Lusikka kopauttaa mukia ja lähin kissa kääntää päätään. ”Kling!” |

Ensimmäisiksi lisäideoiksi sopivat lankakerän pyöräytys ja kahvitahran pyyhkiminen, koska ne käyttävät jo suunniteltua lelua, mukia ja nykyisiä siivousvälineitä. Vesipiste ja lusikka tarvitsevat yhden uuden esineen kumpikin. Tarjotin kannattaa arvioida vasta lautasen ja mukin toiminnan jälkeen, sillä sisäkkäiset esineet lisäävät tallennus- ja pudotustestejä.

## Palaute näkyy huoneessa

Jokaisella kahvilatoiminnolla on sekä lyhyt animaatio että teksti. Toimintotaulukoiden lisäksi tavallinen sijoitus laskeutuu paikalleen, varattuun paikkaan osuva olio palautuu pienellä liikkeellä ja vitriinistä noudettu tavara nousee näkyviin. Tekstit voivat olla esimerkiksi ”Muki pöydällä”, ”Paikka on varattu” ja ”Lautanen noudettu”. Kahvilan avaaminen ja sulkeminen vaihtavat kyltin pienellä liikkeellä, ja vieraan saapumiseen kuuluu vilkutus sekä tervehdys.

Teksti näkyy noin 1–2 sekuntia hahmon tai kohteen vieressä tai pelialueen sisällä yläreunassa. Vaikean kohdistuksen voi toteuttaa pienellä nyökkäyksellä, pomppauksella tai kuvakkeen liikkeellä. Vähennetyn liikkeen tilassa käytetään paikallaan vaihtuvaa kuvaa ja samaa tekstiä. Kupla ei peitä kosketuskohteita, ja ruudunlukija ilmoittaa palautteen kerran. Animaatio ei lukitse ohjausta. Huoneen vaihto tai uudelleenlataus säilyttää toiminnon tuloksen ja jättää ohimenevän animaation pois.

## Toteutettavuus ja riippuvuudet

| Osa | Arvio ja peruste |
| --- | --- |
| Lattia, seinä, pöytätaso ja matto | Keskikokoinen. Kahvilan SVG:ssä on näkyvä seinä–lattiaraja ja nykyinen pöytälogiikka tukee jo neljää paikkaa. Työtä on erityisesti siinä, että pöydän kansi, tuolit ja lattia tulkitaan samoin eri näyttökoissa. Käytetään kahvilakohtaisia alueita, nykyistä suhteellista koordinaatistoa sekä nykyisiä sijoitus- ja arviointifunktioita. |
| Tallennus ja vanhat sijainnit | Keskikokoinen. Vapaan lattian, kalusteen ja kiipeilypuun kohdissa voidaan hyödyntää nykyisiä x/y-koordinaatteja ja kalustelinkkejä. Vanhan tallenteen irralliset seinäesineet ja hahmot palautetaan lähimpään näkyvään vapaaseen kohtaan. Astian ja sen sisällön yhteinen sijoitus vaatii tallennettavan sidoksen tai täyttötilan. Vanhat kahviannokset ja ruokakupit pitää pystyä käyttämään myös uudessa versiossa. |
| Kakun, kahvin ja kissanruoan tarjoilu | Keskikokoinen. Kissa saa syödä nykyistä Kakkupalaa vain kahvilassa. Kakkulautanen tarvitsee yhdistetyn kuvan ja siirron, ja kahvikannu oman esinemääritelmän ja kuvan. Juominen ja ruokakupin täyttäminen hyödyntävät nykyisiä sääntöjä. Tarjoilu tyhjentää annoksen ja vaihtaa astian tilan yhdellä pelitilamuutoksella. |
| Kiipeilypuu, WC ja uloskäynti | Pieni tai keskikokoinen. Puuhun määritellään paikat ja niiden piirtojärjestys. WC-käynti on oven lähellä tehtävä toiminto, jonka lopputila on hahmon paluupaikka lattialla. Vieraan poistumiseen käytetään nykyistä huonesiirtoa. |
| Vitriinin täydennys ja kissavierailu | Keskikokoinen. Vitriinin pitää piirtää näkyvät tarjoilupaikat, erottaa ne säilytystilasta ja poistaa herkkujen sisältö samassa tilamuutoksessa. Mahdollisesta lautasesta tai mukista poistetaan vain sisältö. Testataan täydennyksen toisto ja se, että kissa jää aina tavoitettavaksi. |
| Kuplat ja animaatiot | Kupla ja hahmon pieni liike sopivat nykyiseen HTML/SVG- ja CSS-ratkaisuun. Mukin kohdistus suulle ja kerän sijoitus tassuille ovat keskikokoisia, koska hahmot ja näkymät ovat eri kokoisia. Kokeillaan ensin yhdellä kissalla ja juojalla. Yksinkertainen kohdereaktio ja teksti riittävät, jos esineen liike ei pysy kohdallaan eri näytöillä. |

Riippuvuudet ovat storyjen 06, 07 ja 11 nykyiset sijoittelu-, kohdevihje- ja liikkumistoiminnot. Toteutus hyödyntää nykyistä SVG-kuvitusta ja Playwrightia. Uuden kahvikannun ja WC-merkinnän voi piirtää samaan tyyliin.

1. **Sijoittelu ja palaute.** Muki pöydälle, kissa matolle, seinäpudotuksen palaute ja tallennus. Varmistetaan kuplien ja lyhyiden animaatioiden näkyvyys puhelimella.
2. **Tarjoilu ja leikki.** Kakku lautaselle, kahvi kannusta mukiin, kissanruoka kuppiin, annosten tarjoilu, lankakerä ja useampi kissa puuhun.
3. **Vitriini ja vieraat.** Näkyvä täydennys ja nouto, kissan vierailu vitriinissä, WC-käynti ja vieraan ohjaaminen ulos.

## Hyväksymiskriteerit ja testit toteutukselle

1. Vie muki pöydälle ja takaisin matolle, nosta Luna vapaalle matolle ja istuta vieras. Hiiri, kosketus ja valinta + napautus antavat saman tuloksen myös silloin, kun hahmo tai nimilappu on lähellä. Kohdemerkki ennakoi tuloksen.
2. Kokeile seinää, huoneen ulkopuolta, varattua petiä, täyttä pöytää ja vedon peruutusta. Valittu olio pysyy lähtöpaikassa ja hylkäyksen palaute näkyy huoneessa. Tarkista erikseen vapaa lattia pöydän vieressä.
3. Laita kakku lautaselle ja tarjoa se kissalle. Täytä muki kannusta ja tarjoa kahvi Ellalle ja vieraalle. Täytä kissan ruokakuppi ja tarjoa se kissalle. Tarkista, että annos kuluu kerran ja astian voi pestä. Kokeile myös likaisia ja täysiä astioita sekä tyhjää mukia.
4. Leikitä kissaa lankakerällä kahdesti ja varmista, että kerä säilyy. Täytä kiipeilypuun kolme paikkaa, kokeile neljännellä kissalla ja vapauta yksi paikka siirtämällä kissa matolle.
5. Täydennä vitriini kahdesti, ota herkku pöydälle ja siirrä kissa vitriiniin. Tarkista, että vain vitriinin tarjottavat katoavat, kissa pysyy tavoitettavana ja uusi täydennys palauttaa valikoiman. Kokeile noutoa myös täyden säilytystilan rinnalla.
6. Ohjaa Ella ja vieras vuorollaan WC:hen. Tarkista oven palaute ja paluupaikka myös kesken animaation uudelleenladattaessa. Ohjaa vieras ulos, tarkista mukana kannettu esine ja kutsu vieras takaisin. Ella pysyy kahvilassa.
7. Tarkista tilatesteillä myös vanhan tallenteen palautuminen. Päivitä hyväksytyt säännöt ja niitä vastaavat testitaulukot toteutuksen yhteydessä. Tarkista muiden huoneiden sijoittelu regressiotesteillä.
8. Aja toteutuksen jälkeen `npm.cmd run package`. Katso jokaisen toiminnon animaatio ja huoneessa näkyvä teksti työpöydällä sekä Android-emulaation pysty- ja vaakakoossa. Kokeile vähennettyä liikettä ja tuotantoversion offline-uudelleenlatausta. Tarkista oikealla Android-laitteella, löytyvätkö pöytä, matto ja toimintoketjut ilman ohjetta. Kirjaa emuloinnin ja laitekokeilun tulokset erikseen.
