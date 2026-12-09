# Ellan koti

Pyjama, hammasharja ja pyyhe käytetään Ellaan [yhteisten sääntöjen](README.md) mukaisesti. Moppi ja siivousliina toimivat murusiin myös kotona. Sotku ei estä nukkumista. Nukkumaan meneminen ei vielä vaihda päivää. **Aloita aamu** vaihtaa päivän ja herättää sängyssä nukkuvan Ellan. Sama jo alkanut aamu ei ala toista kertaa.

Pesunurkkaus on taaemmalla tasolla ja sänkyä käytetään etualalta. Sänky estää omalla kohdallaan tasonvaihdon ylöspäin ja katkaisee ylätason kävelyreitin. Kävele kohteen luo ja valitse ✓-merkistä **Peseydy** tai **Nukkumaan**.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| H1 | Ellan sänky `bed` | Ihminen | Yksi henkilö. | Hahmo nukkuu sängyssä. Jos nukkuja on Ella, seuraavan aamun voi aloittaa kellosta. |
| H2 | Kissanpeti `petbed2` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. |
| H3 | Vaatekaappi `cabinet` | Irtoesine | Kuusi esinettä. | Esine piiloutuu kaappiin. Napauta kaappia ilman valintaa ja valitse esine noutaaksesi sen. |
| H4 | Pesunurkkaus `bath` | Ella | Muut hahmot ja esineet hylätään. | Ella peseytyy. Pesu muuttaa asentoa ja pitää sijainnin ennallaan. |
| H5 | Syntymäpäivälahja `gift` | Ei sijoituksia | Napauta ilman valintaa. | Syntymäpäiväjuhla aukeaa ja sen voi toistaa. |
| H6 | Yövalo `secret` | Ei sijoituksia | Napauta ilman valintaa. | Tähtikissan salaisuus paljastuu. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| H1 | @ella | ella > bed | kyllä | {"ella":{"parent":"bed","pose":"sleep"},"$":{"slept":true}} |
| H1 | - | mochi > bed | ei | - |
| H2 | - | mochi > petbed2 | kyllä | {"mochi":{"parent":"petbed2","pose":"sleep"}} |
| H2 | mochi > petbed2 | helmi > petbed2 | ei | - |
| H3 | - | pajamas > cabinet | kyllä | {"pajamas":{"parent":"cabinet","link":"store"}} |
| H3 | - | mochi > cabinet | ei | - |
| H4 | @ella | ella > bath | kyllä | {"ella":{"pose":"wash","parent":null,"x":10,"y":70}} |
| H4 | @sumi | sumi > bath | ei | - |
| H5 | - | pajamas > gift | ei | - |
| H6 | - | mochi > secret | ei | - |
