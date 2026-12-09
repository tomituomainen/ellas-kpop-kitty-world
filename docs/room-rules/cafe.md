# Kissakahvila

[Yhteiset säännöt](README.md) kattavat myös tarjoilun, kissan ruokinnan ja leikin sekä sotkun siivoamisen. Kahvilan avaaminen ja vieraan kutsuminen löytyvät huoneen ohjaimista. Vitriinin täydennys tuo saataville kahvia, muffinssia, kakkua, kissanruokaa, mukeja ja lautasia.

Ella istuu tuoliin etualan ✓-merkistä. Taaemmalle tasolle pääsee pöydän kummaltakin puolelta. Ylätasolla pöytä katkaisee kävelyreitin. Kävele vitriinin kohdalle noutaaksesi säilytetyn esineen.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| C1 | Tuolit `chair`, `chair2` | Ihminen | Yksi henkilö tuolia kohti. | Hahmo istuu tuolissa. Kissa ja irtoesineet hylätään. |
| C2 | Pöytä `table` | Irtoesine | Neljä esinettä. | Esine jää näkyviin pöydälle ja voidaan vetää pois. Täysi pöytä hylkää uuden esineen. |
| C3 | Vitriini `counter` | Irtoesine | Kuusi esinettä. | Esine piiloutuu vitriiniin. Avaa vitriini Ellan toimintomerkistä ja valitse esine noutaaksesi sen. |
| C4 | Kiipeilypuu `tree` | Kissa | Yksi kissa. | Kissa asettuu puuhun. Ihmiset ja irtoesineet hylätään. |
| C5 | Kissanpeti `petbed` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. Ihmiset ja irtoesineet hylätään. |
| C6 | Ovi `door` | Ei sijoituksia | Napauta ilman valintaa. | Aava tulee kahvilaan tai lähtee kotiin, jos hän on jo kahvilassa. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| C1 | - | ella > chair | kyllä | {"ella":{"parent":"chair","pose":"sit"}} |
| C1 | - | ella > chair2 | kyllä | {"ella":{"parent":"chair2","pose":"sit"}} |
| C1 | - | luna > chair | ei | - |
| C1 | aava saapuu; aava > chair | ella > chair | ei | - |
| C2 | - | coffee > table | kyllä | {"coffee":{"parent":"table","link":"surface"}} |
| C2 | coffee > table; cup > table; plate > table; apron > table | cake > table | ei | - |
| C3 | - | cup > counter | kyllä | {"cup":{"parent":"counter","link":"store"}} |
| C3 | coffee > counter; cup > counter; plate > counter; apron > counter; cake > counter; muffin > counter | yarn > counter | ei | - |
| C4 | - | luna > tree | kyllä | {"luna":{"parent":"tree","pose":"sit"}} |
| C4 | luna > tree | mango > tree | ei | - |
| C5 | - | luna > petbed | kyllä | {"luna":{"parent":"petbed","pose":"sleep"}} |
| C5 | luna > petbed | mango > petbed | ei | - |
| C6 | - | ella > door | ei | - |
