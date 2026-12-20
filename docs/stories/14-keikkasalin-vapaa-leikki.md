# Story 14 · Järjestä oma keikka

**Tila:** Ensimmäinen vaihe toteutettu paikalliseen peliin. [Keikkasalin säännöt](../room-rules/stage.md)

## Tavoite

Pelaaja saa ensimmäisen keikan käyntiin suoraan lavan vierestä. Hän voi myös tuoda ystäviä ja kissoja lavalle tai järjestellä yleisöä omaan tahtiin. Keikan aikana voi kokeilla valoja ja konfettia sekä jatkaa leikkiä hahmoilla.

## Ensimmäinen toteutus

| Pelaaja tekee | Pelin vastaus |
| --- | --- |
| Napauttaa **Ella lavalle** | Ella siirtyy vapaalle esiintyjäpaikalle. Sama sijoitussääntö palvelee kävelyn ✓-toimintoa. Jos kaikki viisi paikkaa ovat käytössä, Ella jää paikalleen ja teksti neuvoo vapauttamaan paikan. |
| Vetää ystävän tai kissan lavalle tai käyttää ✓-merkkiä | Hahmo asettuu lavalle. Kun lavalla on ihminen, pääpainike vaihtuu muotoon **Aloita keikka**. |
| Napauttaa **Aloita keikka** | Musiikki alkaa, lavavalot kirkastuvat ja lavalla olevat hahmot tanssivat. Pääpainike muuttuu muotoon **Lopeta keikka**. |
| Napauttaa valopainiketta | Pinkki ja sininen vaihtuvat valmistelussa ja keikan aikana. Painikkeessa näkyy nykyinen väri. |
| Napauttaa **Konfetti** | Konfetti näkyy lavalla. Painike on käytettävissä keikan aikana ja sillä saa myös konfetin pois. |
| Napauttaa **Lopeta keikka** | Musiikki, tanssi ja konfetti päättyvät. Pelaaja voi aloittaa seuraavan keikan heti. |

Pääpainike kertoo seuraavan askeleen keittiön reseptitoiminnon tapaan. Palaute näkyy pelialueen yläpuolella kuten kahvilassa. Valojen vaihto näkyy suoraan lavan sävyssä. Lavalle siirtyminen näkyy hahmon pienenä pomppuna ja alku sekä loppu lavan ilmeen muutoksena. Vähennetyn liikkeen tilassa teksti ja valojen väri kertovat tilan.

Lavan viisi paikkaa, nykyiset yleisöpenkit, vaaterekki ja vedellä tarjoilu ovat käytettävissä valmistelussa ja keikan aikana. Keikka päättyy lopetuspainikkeesta tai uutta aamua aloitettaessa, joten esiintyjiä voi vaihtaa kesken kappaleen. Esiintyjät, valo ja käynnissä oleva keikka käyttävät nykyistä tallennemuotoa.

## Seuraavat vaiheet

1. **Salin järjestely.** Anna näkyvän lattian ja maton toimia kuten kahvilassa. Näytä vedon aikana sijoitusmerkki ja hylkää seinä, täysi penkki ja täysi lava selkeällä palautteella. Kokeile kissoille omaa yleisöpaikkaa.
2. **Pukuhuone ja yleisön tarjoilu.** Kokeile rekissä näkyviä lava-asuja sekä pientä tarjoilupöytää. Hyödynnä nykyistä pukemista ja keittiöstä tuotavia annoksia. Tarkista, mihin käytetyt astiat jäävät.
3. **Mikrofonileikki.** Kokeile mikrofonin antamista esiintyjälle ja lyhyttä musiikillista vastausta tai aplodeja. Tarkista, että leikki toimii myös ilman ääniä.

## Riippuvuudet ja testaus

Ensimmäinen toteutus käyttää [keikkasalin sijoittelua](09-keikkasalin-sijoittelu.md), [Ellan liikkumista](11-ellan-liikkuminen.md), [kahvilan palautemallia](12-kissakahvilan-vapaa-leikki.md) ja [keittiön toiminto-ohjausta](13-keittion-vapaa-leikki.md). Käytössä ovat pelin omat kuvat ja paikallinen äänisilmukka.

- Aloita keikka Ellalla ja erikseen lavalle siirretyllä ystävällä. Täytä lava viidellä kissalla ja varmista, että Ella jää lähtöpaikkaansa.
- Vaihda valoa ennen keikkaa ja sen aikana. Tarkista tanssi, konfetti, lopetus ja uusi keikka. Uudelleenlataa kesken keikan ja tarkista tallenne.
- Tarkista tuotantoversio työpöydällä ja Androidin pysty- ja vaakasuunnassa. Aja kosketus, offline-uudelleenlataus ja vähennetty liike. [Ajot ja laitehyväksyntä](../progress.md)
