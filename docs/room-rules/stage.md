# Keikkasali

Pue lava-asu ihmiselle ja tarjoile vettä yleisölle [yhteisillä säännöillä](README.md). Mikrofoni on lelu ja kelpaa kissalle tai kannettavaksi.

Valitse huoneen toimintopaneelista **Ella lavalle**, siirrä ystävä lavalle tai kävele Ellalla ylös lavan kohdalta ja valitse **Esiintymään**. Lavan reunat rajaavat kävelyä ylätasolla. Esiintyjäpaikka vapautuu, kun Ella lähtee kävelemään.

**Aloita keikka** vaatii vähintään yhden ihmisen lavalle. Seinän **Valot**-katkaisin vaihtaa pinkin ja sinisen välillä myös ennen keikkaa. Keikan aikana sivupaneeliin ilmestyy viisi tehostetta. **Tanssi** liikuttaa kaikkia lavalle sijoitettuja hahmoja sivusuunnassa ja **Pompi** liikuttaa samoja hahmoja ylöspäin ja takaisin paikalle. **Konfetti** käynnistää koko pelialueen sateen, **Savu** tuo hetkeksi lavalle pilven ja **Tuli** näyttää lyhyet suuret lieskat lavan etureunassa. **Lopeta keikka** pysäyttää musiikin ja tehosteet. Konfetin, valon ja keikan tila tallentuvat. Tanssi, pomput, savu ja tuli päättyvät itsestään ja käynnistyvät uudelleen painamalla.

Vieraiden siirtoon saliin käytetään **Tuo hahmo tänne** -valikkoa. **Kutsu Nova** tuo Novan mukaan myös ensimmäisellä pelikerralla. Vieraan voi siirtää kotiin ovesta tai paneelin **Ohjaa vieras ulos** -painikkeesta. Napauta vaaterekkiä tai avaa se paneelista valitaksesi hatun Ellalle. Hatut voi myös vetää Ellalle, kuten paidan. **Riisu hattu** palauttaa hatun vaaterekin viereen. Myös edellinen hattu palaa rekille, kun Ella pukee toisen hatun.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| S1 | Lava `platform` | Ihminen tai kissa | Yhteensä viisi paikkaa. | Hahmo näkyy lavalla. Täysi lava hylkää uuden hahmon. Irtoesineitä ei sijoiteta lavalle. |
| S2 | Yleisöpenkit `bench`, `bench2` | Ihminen | Yksi henkilö penkkiä kohti. | Hahmo istuu yleisössä. Kissat ja irtoesineet hylätään. |
| S3 | Vaaterekki `rack` | Irtoesine | Kuusi esinettä. | Esine piiloutuu rekkiin. Napauta rekkiä ilman valintaa ja valitse esine noutaaksesi sen. |
| S4 | Poistumisovi `stage-exit` | Vieras | Ihminen, kuten Sumi tai Nova. | Vieras ja hänen kannettavansa siirtyvät Ellan kotiin. Ella jää keikkasaliin. |
| S5 | Ella | Hattu | Ellalla voi olla yksi hattu. | Hattu kulkee Ellan mukana. Vaihdossa aiempi hattu palaa rekille keikkasalissa ja laskeutuu Ellan viereen muissa huoneissa. |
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
| S4 | - | disco > stage-exit | ei | - |
| S5 | @ella | starhat > ella | kyllä | {"starhat":{"parent":"ella","link":"wear"}} |
| S5 | @ella; starhat > ella | bowhat > ella | kyllä | {"starhat":{"parent":null,"x":83,"y":58},"bowhat":{"parent":"ella","link":"wear"}} |
| S5 | - | starhat > sumi | ei | - |
| S6 | - | mic > stage-switch | ei | - |
