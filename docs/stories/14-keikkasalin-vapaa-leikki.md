# Story 14 · Järjestä oma keikka

> [Story 17](17-ellan-liikkuminen-ja-vierailut.md) Poistumisovi ja hahmojen tuontivalikko korvattiin yhteisellä puhelimella ja Heippa-reunanuolilla.
> [Story 19](19-huonetoiminnot-ja-aanipalaute.md) siirtää aloituksen lavalle ja keikkaohjaimet pelialueelle.
> [Story 20](20-lahjan-ja-keikan-musiikki.md) päivittää keikan musiikin ja kuvaa sen jatkumisen muissa huoneissa.

**Tila:** Keikkaohjaimet, liikkuvat tehosteet, poistumisovi ja Ellan vaaterekki toteutettu paikalliseen peliin. [Keikkasalin säännöt](../room-rules/stage.md)

## Tavoite

Pelaaja saa keikan käyntiin huoneen toimintopaneelista ja voi jatkaa vapaata leikkiä kesken esityksen. Sivupaneeli noudattaa muiden huoneiden asettelua. Valokatkaisin ja vieraan poistumisovi ovat tuttuja esineitä itse huoneessa.

## Toiminnot

| Pelaaja tekee | Pelin vastaus |
| --- | --- |
| Valitsee **Ella lavalle** tai tuo ystävän lavalle | Hahmo asettuu yhdelle viidestä paikasta. Täysi lava antaa palautteen ja hahmo jää paikalleen. |
| Valitsee **Aloita keikka** | Musiikki alkaa, lavavalot kirkastuvat ja sivupaneeliin tulee viisi tehostetta. Aloittamiseen tarvitaan yksi ihminen lavalle. |
| Napauttaa seinän **Valot**-katkaisinta | Sininen, punainen, keltainen, vihreä ja valkea vaihtuvat järjestyksessä. Seinäkytkimen väri ja palauteteksti kertovat valinnasta. |
| Valitsee **Tanssi** tai **Pompi** | Kaikki lavalle sijoitetut hahmot liikkuvat sivusuunnassa tai hyppäävät. Liike palautuu hetkessä normaaliksi. |
| Valitsee **Konfetti**, **Savu** tai **Tuli** | Konfetti putoaa pelialueen yläreunasta alas. Savu leijailee edestakaisin lavalla noin viisi sekuntia. Korkeat puna-keltaiset lieskat kohoavat lavan etureunasta ja sammuvat itsestään. |
| Valitsee **Lopeta keikka** | Musiikki ja tehosteet päättyvät. Esityksen voi aloittaa uudelleen. |
| Napauttaa poistumisovea tai vie hahmon ovelle | Vieras tai kissa siirtyy kotiin. Hahmon voi tuoda takaisin **Tuo hahmo tänne** -valikosta, jossa myös Nova on valittavissa. |
| Napauttaa vaaterekkiä ja valitsee **Pue** tai **Palauta** | Valinta näkyy Ellan esikatselussa ja pelissä. Rekissä on neljä lava-asua, kaksi hattua, Felicia-maski ja Felicia-lasit. Asun palautus vaihtaa Ellalle arkiasun. |
| Antaa mikrofonin kissalle | Mikrofoni kulkee kissan mukana. Kissa laulaa saatuaan mikrofonin ja uudelleen, kun sitä napauttaa. Nuotit ja palaute näkyvät myös äänettömässä pelissä. |

Palaute näkyy pelialueen yläpuolella. Käyttäjän käynnistämä tanssi, pomput, konfetti ja savu liikkuvat myös vähennetyn liikkeen tilassa. Valo, konfetti, esiintyjät, asusteet ja käynnissä oleva keikka palautuvat tallenteesta. Vanha tallenne saa puuttuvat huonevarusteet. Tanssi, pomput, savu ja tuli ovat hetkellisiä.

## Seuraavat vaiheet

1. **Salin järjestely.** Anna näkyvän lattian ja maton toimia kuten kahvilassa. Kokeile kissoille omaa yleisöpaikkaa.
2. **Yleisön tarjoilu.** Kokeile pientä tarjoilupöytää ja keittiöstä tuotavia annoksia. Tarkista, mihin käytetyt astiat jäävät.

## Riippuvuudet ja testaus

Sijoittelu käyttää [storyn 09](09-keikkasalin-sijoittelu.md) sääntöjä. Ohjaus ja palaute hyödyntävät [Ellan liikkumista](11-ellan-liikkuminen.md), [kahvilan palautemallia](12-kissakahvilan-vapaa-leikki.md) ja [keittiön toiminto-ohjausta](13-keittion-vapaa-leikki.md). Käytössä ovat pelin omat kuvat ja paikallinen äänisilmukka.

- Käynnistä keikka Ellalla ja erikseen ystävällä. Tarkista lavakapasiteetti, katkaisin, kaikki tehosteet, lopetus ja uusi keikka.
- Pue ja palauta eri asuja ja asusteita. Kokeile uudelleenlatausta. Ohjaa vieras ja kissa kotiin ovesta ja tuo hahmoja takaisin valikosta.
- Tarkista tuotantoversio työpöydällä ja Androidin pysty- ja vaakasuunnassa. Testaa kosketus, offline-uudelleenlataus, vanhan tallenteen luku ja vähennetty liike. [Ajot ja laitehyväksyntä](../progress.md)
