# Ellan koti

Pyjama, hammasharja ja pyyhe käytetään Ellaan [yhteisten sääntöjen](README.md) mukaisesti. Moppi ja siivousliina toimivat murusiin myös kotona. Sotku ei estä nukkumista. **Herää** nostaa Ellan sängyn viereen, ja sama päivä jatkuu. Kellon **Aloita aamu** vaihtaa päivän ja herättää sängyssä nukkuvan Ellan. Sama jo alkanut aamu ei ala toista kertaa.

Pesunurkkaus on taaemmalla tasolla ja sänkyä käytetään etualalta. Sänky estää omalla kohdallaan tasonvaihdon ylöspäin ja katkaisee ylätason kävelyreitin. Kävele kohteen luo ja valitse ✓-merkistä **Peseydy** tai **Nukkumaan**. Voit myös napauttaa sängyn omaa **Nukkumaan**-painiketta ja Ella käy suoraan nukkumaan.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| H1 | Ellan sänky `bed` | Ihminen | Yksi henkilö. | Hahmo nukkuu sängyssä. Jos nukkuja on Ella, seuraavan aamun voi aloittaa kellosta. |
| H2 | Kissanpeti `petbed2` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. |
| H3 | Vaatekaappi `cabinet` | Irtoesine | Kuusi esinettä. | Esine piiloutuu kaappiin. Napauta kaappia ilman valintaa ja valitse esine noutaaksesi sen. |
| H4 | Pesunurkkaus `bath` | Ella | Muut hahmot ja esineet hylätään. | Ella peseytyy. Pesu muuttaa asentoa ja pitää sijainnin ennallaan. |
| H5 | Syntymäpäivälahja `gift` | Ei sijoituksia | Napauta ilman valintaa. | Syntymäpäiväjuhla aukeaa ja sen voi toistaa. |
| H6 | Yövalo `secret` | Ei sijoituksia | Napauta ilman valintaa. | Tähtikissan salaisuus paljastuu. |
| H7 | Kuvakirja `home-book` | Ei sijoituksia | Ella käyttää kirjaa yhdellä lukupaikalla. | Ella istuu lukemaan. **Käännä sivua** vaihtaa kuvaa ja **Lopeta lukeminen** sulkee kirjan. Katsottu sivu tallentuu. |
| H8 | Jumppamatto `home-mat` ja renkaat `home-rings` | Ei sijoituksia | Yksi Ella kerrallaan. Jos molemmat toimintopaikat ovat varattuja, näkyy ”Tee vähän tilaa”. | Ella käy käsillään tai keinuu. Kävely ja huoneenvaihto päättävät tempun. Ladattaessa Ella on jaloillaan. |
| H9 | Puhelin `home-phone` ja kotiovi `home-door` | Ei sijoituksia | Puhelimessa **Soita Aavalle** kutsuu yhden Aavan. | Aava tulee oven luo tai jää paikalleen, jos hän on jo kylässä. **Sano heipat Aavalle** vie Aavan ja hänen kantamansa tavaran kahvilaan. Huonesiirto tallentuu. |
| H10 | Dominolaatikko `home-domino` | Ei sijoituksia | Matolla on 12 ruutua ja yhtä monta palaa. Rakentaminen toimii napauttamalla tai siirtämällä palaa vetäen. | Varattu tai maton ulkopuolinen ruutu säilyttää palan lähtöpaikassa. **Kaada rata** kaataa valitun palan ja sen sivuihin liittyvän pystyradan. **Nosta palat** nostaa palat samoihin ruutuihin. Ruutujen tila tallentuu. |

Kirja, jumppamatto ja renkaat toimivat myös Ellan lähimerkistä. Uuden leikin voi aloittaa suoraan kohdetta napauttamalla. Lukeminen, käsilläseisonta ja keinuminen päättyvät, kun Ella aloittaa toisen oman leikin, kävelee tai vaihtaa huonetta.

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| H1 | @ella | ella > bed | kyllä | {"ella":{"parent":"bed","pose":"sleep"},"$":{"slept":true}} |
| H1 | - | mochi > bed | ei | - |
| H1 | nova > bed; @ella | ella > bed | ei | - |
| H2 | - | mochi > petbed2 | kyllä | {"mochi":{"parent":"petbed2","pose":"sleep"}} |
| H2 | mochi > petbed2 | helmi > petbed2 | ei | - |
| H3 | - | pajamas > cabinet | kyllä | {"pajamas":{"parent":"cabinet","link":"store"}} |
| H3 | - | mochi > cabinet | ei | - |
| H4 | @ella | ella > bath | kyllä | {"ella":{"pose":"wash","parent":null,"x":10,"y":70}} |
| H4 | @sumi | sumi > bath | ei | - |
| H5 | - | pajamas > gift | ei | - |
| H6 | - | mochi > secret | ei | - |
| H7 | - | pajamas > home-book | ei | - |
| H8 | - | mochi > home-mat | ei | - |
| H8 | @sumi | sumi > home-rings | ei | - |
| H9 | - | pajamas > home-phone | ei | - |
| H9 | - | mochi > home-door | ei | - |
| H10 | - | pajamas > home-domino | ei | - |
