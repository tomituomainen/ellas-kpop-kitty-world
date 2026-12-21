# Keikkasali

Pue lava-asu ihmiselle ja tarjoile vettä yleisölle [yhteisillä säännöillä](README.md). Anna mikrofoni kissalle vetämällä tai ✓-merkistä. Kissa laulaa, ja mikrofoni pysyy sen tassuissa, kunnes siirrät sen pois. Napauta kissaa, jos haluat sen laulavan uudelleen.

Valitse huoneen toimintopaneelista **Ella lavalle**, siirrä ystävä lavalle tai kävele Ellalla ylös lavan kohdalta ja valitse **Esiintymään**. Lavan reunat rajaavat kävelyä ylätasolla. Esiintyjäpaikka vapautuu, kun Ella lähtee kävelemään.

**Aloita keikka** vaatii vähintään yhden ihmisen lavalle. Seinän **Valot**-katkaisin kierrättää sinisen, punaisen, keltaisen, vihreän ja valkean valon myös ennen keikkaa. Keikan aikana sivupaneeliin ilmestyy viisi tehostetta. **Tanssi** liikuttaa lavan hahmoja sivusuunnassa ja **Pompi** ylöspäin ja takaisin paikalle. **Konfetti** käynnistää koko pelialueen sateen, **Savu** tuo hetkeksi lavalle pilven ja **Tuli** nostaa korkeat puna-keltaiset lieskat lavan etureunasta noin kahdeksi sekunniksi. **Lopeta keikka** pysäyttää musiikin ja tehosteet. Konfetin, valon ja keikan tila tallentuvat. Tanssi, pomput, savu ja tuli päättyvät itsestään ja käynnistyvät uudelleen painamalla.

**Tuo hahmo tänne** -valikossa voi valita myös Novan. Napauta poistumisovea ja valitse kotiin lähtevä ihminen tai kissa. Hahmon voi myös viedä ovelle vetämällä tai ✓-merkistä. Ella jää saliin.

Napauta vaaterekkiä. **Pue** pukee valitun asun tai asusteen Ellalle ja **Palauta** siirtää päällä olevan kappaleen takaisin rekkiin. Asun palautus pukee Ellalle arkiasun. Ella voi käyttää yhtä asua, hattua, maskia ja laseja yhtä aikaa. Vaihto palauttaa saman lajin edellisen kappaleen rekkiin. Rekissä on lava-asu, punainen sydänasu, sininen tähtiasu, valkea K-Pop-asu, kaksi hattua, musta pitsinen Felicia-maski ja suuret mustat Felicia-aurinkolasit.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| S1 | Lava `platform` | Ihminen tai kissa | Yhteensä viisi paikkaa. | Hahmo näkyy lavalla. Täysi lava hylkää uuden hahmon. Irtoesineitä ei sijoiteta lavalle. |
| S2 | Yleisöpenkit `bench`, `bench2` | Ihminen | Yksi henkilö penkkiä kohti. | Hahmo istuu yleisössä. Kissat ja irtoesineet hylätään. |
| S3 | Vaaterekki `rack` | Irtoesine | Asut ja asusteet sekä enintään kuusi muuta esinettä. | Napauta rekkiä ja pue asuste tai nouda tavara. |
| S4 | Poistumisovi `stage-exit` | Vieras tai kissa | Ella jää saliin. | Valittu hahmo ja hänen kannettavansa siirtyvät Ellan kotiin. |
| S5 | Ella | Asu, hattu, maski tai lasit | Yksi kutakin. | Asu tai asuste kulkee Ellan mukana. Vaihdossa aiempi kappale palaa rekkiin keikkasalissa. |
| S6 | Valokatkaisin `stage-switch` | — | Kiinteä seinäkatkaisin. | Katkaisin toimii napauttamalla. Pudotettu hahmo tai esine jää lähtöpaikkaansa. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| S1 | - | disco > platform | kyllä | {"disco":{"parent":"platform","link":"seat","pose":"sit"}} |
| S1 | - | sumi > platform | kyllä | {"sumi":{"parent":"platform","link":"seat","pose":"sit"}} |
| S1 | @ella | ella > platform | kyllä | {"ella":{"parent":"platform","link":"seat","pose":"sit"}} |
| S1 | @luna; @mochi; @noki; disco > platform; sumi > platform; tahti > platform; luna > platform; mochi > platform | noki > platform | ei | - |
| S1 | - | water > platform | ei | - |
| S2 | - | sumi > bench | kyllä | {"sumi":{"parent":"bench","pose":"sit"}} |
| S2 | - | sumi > bench2 | kyllä | {"sumi":{"parent":"bench2","pose":"sit"}} |
| S2 | - | disco > bench | ei | - |
| S3 | - | glitter > rack | kyllä | {"glitter":{"parent":"rack","link":"store"}} |
| S3 | - | sumi > rack | ei | - |
| S4 | mic > sumi | sumi > stage-exit | kyllä | {"sumi":{"room":"home","parent":null},"mic":{"room":"home","parent":"sumi","link":"carry"},"$":{"room":"stage"}} |
| S4 | @ella | ella > stage-exit | ei | - |
| S4 | - | disco > stage-exit | kyllä | {"disco":{"room":"home","parent":null},"$":{"room":"stage"}} |
| S5 | @ella | starhat > ella | kyllä | {"starhat":{"parent":"ella","link":"wear"}} |
| S5 | @ella; starhat > ella | bowhat > ella | kyllä | {"starhat":{"parent":"rack","link":"store"},"bowhat":{"parent":"ella","link":"wear"}} |
| S5 | @ella; heart-show > ella | star-show > ella | kyllä | {"heart-show":{"parent":"rack","link":"store"},"star-show":{"parent":"ella","link":"wear"}} |
| S5 | @ella; felicia-mask > ella | felicia-glasses > ella | kyllä | {"felicia-mask":{"parent":"ella","link":"wear"},"felicia-glasses":{"parent":"ella","link":"wear"}} |
| S5 | - | starhat > sumi | ei | - |
| S6 | - | mic > stage-switch | ei | - |
