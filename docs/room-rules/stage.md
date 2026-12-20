# Keikkasali

Pue lava-asu ihmiselle ja tarjoile vettä yleisölle [yhteisillä säännöillä](README.md). Mikrofoni on lelu ja kelpaa kissalle tai kannettavaksi.

Valitse pelialueen yläpuolelta **Ella lavalle**, siirrä ystävä lavalle tai kävele Ellalla ylös lavan kohdalta ja valitse **Esiintymään**. Lavan reunat rajaavat kävelyä ylätasolla. Esiintyjäpaikka vapautuu, kun Ella lähtee kävelemään.

Pääpainike muuttuu muotoon **Aloita keikka**, kun lavalla on vähintään yksi ihminen. Valopainike vaihtaa pinkin ja sinisen välillä myös ennen keikkaa. Keikan aikana voi kytkeä konfetin päälle ja pois. **Lopeta keikka** pysäyttää musiikin, tanssin ja konfetin. Pelaaja voi vaihtaa esiintyjiä keikan aikana. Tallenne säilyttää esiintyjät, valon, konfetin ja keikan tilan. Palaute näkyy ohjainten yläpuolella.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| S1 | Lava `platform` | Ihminen tai kissa | Yhteensä viisi paikkaa. | Hahmo näkyy lavalla. Täysi lava hylkää uuden hahmon. Irtoesineitä ei sijoiteta lavalle. |
| S2 | Yleisöpenkit `bench`, `bench2` | Ihminen | Yksi henkilö penkkiä kohti. | Hahmo istuu yleisössä. Kissat ja irtoesineet hylätään. |
| S3 | Vaaterekki `rack` | Irtoesine | Kuusi esinettä. | Esine piiloutuu rekkiin. Napauta rekkiä ilman valintaa ja valitse esine noutaaksesi sen. |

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
