# Ellan koti

Huoneen leikit löytyvät kuvista. Korostus ja ✓ näyttävät sopivat kohteet kävellessä tai hahmoa siirrettäessä. Sänky ja jumppamatto käytetään etualalta. Kuvakirja, puhelin, renkaat, risti-nolla, vaatekaappi ja pesunurkkaus löytyvät taaemmalta kävelylinjalta. Sängyn kohdalla ei voi siirtyä taaemmas. Leikit voi avata myös suoraan kuvasta. Kellosta voi aloittaa aamun.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| H1 | Ellan sänky `bed` | Ihminen tai kissa | Yksi nukkuja. Sotku ei estä nukkumista. | Hahmo nukkuu sängyssä. Sängyn napautus herättää Ellan samana päivänä. Kellosta voi aloittaa uuden aamun. Varattu sänky pitää hahmot paikoillaan. |
| H2 | Kissanpeti `petbed2` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. |
| H3 | Vaatekaappi `cabinet` | Irtoesine | Kolme kodin asua ja kuusi muuta tavaraa. | Napauta pyjamaa, jumppa-asua tai mekkoa, niin Ella pukee sen ja asu pysyy valikoimassa. Muut tavarat voi noutaa. |
| H4 | Pesunurkkaus `bath` | Ella | Muut hahmot ja esineet hylätään. | Ella peseytyy ja altaalta kohoaa pieni saippuakupla. Pesu muuttaa asentoa ja pitää sijainnin ennallaan. |
| H5 | Syntymäpäivälahja `gift` | Ei sijoituksia | Napauta lahjaa huoneen oikeassa laidassa tai käytä ✓-merkkiä etualalla. | Syntymäpäiväjuhla aukeaa ja sen voi toistaa. |
| H6 | Yövalo `secret` | Ei sijoituksia | Napauta ilman valintaa. | Tähtikissan salaisuus paljastuu. |
| H7 | Kuvakirja `home-book` | Ei sijoituksia | Ella käyttää kirjaa yhdellä lukupaikalla. | Ella istuu lukemaan. Uusi napautus kääntää sivua, ja kävely tai huoneenvaihto sulkee kirjan. Katsottu sivu tallentuu. |
| H8 | Jumppamatto `home-mat` ja renkaat `home-rings` | Ei sijoituksia | Yksi Ella kerrallaan. Varattu leikkipaikka antaa palautteen. | Ella käy käsillään tai keinuu. Kävely ja huoneenvaihto päättävät tempun. Ladattaessa Ella on jaloillaan. |
| H9 | Puhelin `home-phone` ja kotiovi `home-door` | Vain kotiovelle vieras tai kissa | Puhelin valitsee ensimmäisen kodin ulkopuolella olevan ystävän Aavan, Sumin ja Novan joukosta. | Ystävän kasvot ja puhekupla näkyvät hetkeksi, ja kaikki hahmot pysyvät paikoillaan. Oveen pudotettu vieras tai kissa siirtyy kahvilaan kannettavineen. Ella jää kotiin. |
| H10 | Risti-nolla `home-tic` | Ei sijoituksia | Pelaaja käyttää ristiä, tietokone ympyrää. Varattuun ruutuun ei voi pelata. | Kolme merkkiä peräkkäin päättää pelin voittoon. Täysi lauta ilman kolmea on tasapeli. Peli tallentaa keskeneräisen kierroksen ja tarjoaa uuden pelin. |
| H11 | Hammasharja | Hammastahna | Tahnan ja harjan voi yhdistää kummassa järjestyksessä tahansa. | Tahna näkyy harjassa. Kun hampaat pestään, harja jää Ellan käteen ja tahnatuubi palaa altaan viereen. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| H1 | @ella | ella > bed | kyllä | {"ella":{"parent":"bed","pose":"sleep"},"$":{"slept":true}} |
| H1 | - | mochi > bed | kyllä | {"mochi":{"parent":"bed","pose":"sleep"}} |
| H1 | mochi > bed; @ella | ella > bed | ei | - |
| H2 | - | mochi > petbed2 | kyllä | {"mochi":{"parent":"petbed2","pose":"sleep"}} |
| H2 | mochi > petbed2; @helmi | helmi > petbed2 | ei | - |
| H3 | - | brush > cabinet | kyllä | {"brush":{"parent":"cabinet","link":"store"}} |
| H3 | - | mochi > cabinet | ei | - |
| H4 | @ella | ella > bath | kyllä | {"ella":{"pose":"wash","parent":null,"x":10,"y":70}} |
| H4 | @sumi | sumi > bath | ei | - |
| H5 | - | brush > gift | ei | - |
| H6 | - | mochi > secret | ei | - |
| H7 | - | brush > home-book | ei | - |
| H8 | - | mochi > home-mat | ei | - |
| H8 | @sumi | sumi > home-rings | ei | - |
| H9 | - | brush > home-phone | ei | - |
| H9 | - | mochi > home-door | kyllä | {"mochi":{"room":"cafe"}} |
| H9 | @sumi | sumi > home-door | kyllä | {"sumi":{"room":"cafe"}} |
| H9 | @ella | ella > home-door | ei | - |
| H10 | - | brush > home-tic | ei | - |
| H11 | - | toothpaste > brush | kyllä | {"brush":{"pasted":true}} |
