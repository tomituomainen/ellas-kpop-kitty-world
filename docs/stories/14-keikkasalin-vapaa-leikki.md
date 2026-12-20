# Story 14 · Järjestä oma keikka

**Tila:** Keikkaohjaimet, tehosteet, poistumisovi ja Ellan hatut toteutettu paikalliseen peliin. [Keikkasalin säännöt](../room-rules/stage.md)

## Tavoite

Pelaaja saa keikan käyntiin huoneen toimintopaneelista ja voi jatkaa vapaata leikkiä kesken esityksen. Sivupaneeli noudattaa muiden huoneiden asettelua. Valokatkaisin ja vieraan poistumisovi ovat tuttuja esineitä itse huoneessa.

## Toiminnot

| Pelaaja tekee | Pelin vastaus |
| --- | --- |
| Valitsee **Ella lavalle** tai tuo ystävän lavalle | Hahmo asettuu yhdelle viidestä paikasta. Täysi lava antaa palautteen ja hahmo jää paikalleen. |
| Valitsee **Aloita keikka** | Musiikki alkaa, lavavalot kirkastuvat ja sivupaneeliin tulee viisi tehostetta. Aloittamiseen tarvitaan yksi ihminen lavalle. |
| Napauttaa seinän **Valot**-katkaisinta | Pinkki ja sininen vaihtuvat valmistelussa ja keikan aikana. Seinäkytkimen väri ja palauteteksti kertovat valinnasta. |
| Valitsee **Tanssi** tai **Pompi** | Kaikki lavalle sijoitetut hahmot liikkuvat sivusuunnassa tai hyppäävät. Liike palautuu hetkessä normaaliksi. |
| Valitsee **Konfetti**, **Savu** tai **Tuli** | Konfetti sataa koko pelialueella ja sen voi sammuttaa. Savu leijuu lavalle noin viideksi sekunniksi ja suuret lieskat näkyvät etureunassa vajaat kaksi sekuntia. |
| Valitsee **Lopeta keikka** | Musiikki ja tehosteet päättyvät. Esityksen voi aloittaa uudelleen. |
| Vie vieraan ovelle tai valitsee **Ohjaa vieras ulos** | Vieras ja hänen kannettavansa siirtyvät kotiin. Vieraan voi tuoda takaisin **Tuo hahmo tänne** -valikosta. |
| Vetää hatun Ellalle tai valitsee sen vaaterekistä | Tähti- tai rusettihattu näkyy Ellan päässä ja kulkee huoneiden välillä. Keikkasalissa aiempi hattu palaa vaaterekin viereen. Hatun voi riisua sivupaneelista. |

Palaute näkyy pelialueen yläpuolella. Vähennetyn liikkeen tilassa lyhyet efektit näkyvät paikallaan ja teksti kertoo hahmojen liikkeen. Valo, konfetti, esiintyjät, hatut ja käynnissä oleva keikka palautuvat tallenteesta. Vanha tallenne saa puuttuvat huonevarusteet. Tanssi, pomput, savu ja tuli ovat hetkellisiä.

## Seuraavat vaiheet

1. **Salin järjestely.** Anna näkyvän lattian ja maton toimia kuten kahvilassa. Kokeile kissoille omaa yleisöpaikkaa.
2. **Yleisön tarjoilu.** Kokeile pientä tarjoilupöytää ja keittiöstä tuotavia annoksia. Tarkista, mihin käytetyt astiat jäävät.
3. **Mikrofonileikki.** Kokeile mikrofonin antamista esiintyjälle ja lyhyttä musiikillista vastausta tai aplodeja. Tarkista toiminta ilman ääntä.

## Riippuvuudet ja testaus

Sijoittelu käyttää [storyn 09](09-keikkasalin-sijoittelu.md) sääntöjä. Ohjaus ja palaute hyödyntävät [Ellan liikkumista](11-ellan-liikkuminen.md), [kahvilan palautemallia](12-kissakahvilan-vapaa-leikki.md) ja [keittiön toiminto-ohjausta](13-keittion-vapaa-leikki.md). Käytössä ovat pelin omat kuvat ja paikallinen äänisilmukka.

- Käynnistä keikka Ellalla ja erikseen ystävällä. Tarkista lavakapasiteetti, katkaisin, kaikki tehosteet, lopetus ja uusi keikka.
- Vaihda hattua vetämällä ja rekistä, riisu hattu ja kokeile uudelleenlatausta. Ohjaa vieras kotiin ovesta ja sivupaneelista ja tuo hänet takaisin.
- Tarkista tuotantoversio työpöydällä ja Androidin pysty- ja vaakasuunnassa. Testaa kosketus, offline-uudelleenlataus, vanhan tallenteen luku ja vähennetty liike. [Ajot ja laitehyväksyntä](../progress.md)
