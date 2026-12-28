# Keittiö

Napauta uunia, tehosekoitinta tai juomalaitetta avataksesi ohjeen suoraan pelialueella. Ohje kertoo, mitä pitää etsiä ja mistä. Raaka-aineita ei voi lisätä tai poistaa ohjeen painikkeilla: vedä tavara itse laitteeseen. Pelkkä tavaran ja laitteen napauttaminen ei lisää tavaraa. Kaakaojauhe, lasi, muki ja lautanen näkyvät tarvikehyllyllä. Maito, mansikka ja taikina ovat jääkaapissa uuden pelin alussa sekä **Täydennä tarvikkeet** -toiminnon jälkeen. Jääkaappi avaa tavarat näkyville, ja niistä voi vetää tarvittavan suoraan laitteeseen. Puhdas, tyhjä astia kuuluu reseptiin. Valmistuspainike tulee näkyviin, kun kaikki tavarat ovat paikallaan. Kun annos valmistuu, resepti-ikkuna kertoo neljän sekunnin ajan, mikä valmistui ja löytyykö se työtasolta vai lattialta. Ikkuna sulkeutuu sen jälkeen automaattisesti. Tarjoa ihmiselle tai siirrä mukaan. Tähtikeksejä voi tarjota myös kissoille. Tarjoilusta jäljelle jää sama astia likaisena.

Matto ja näkyvä vapaa lattia hyväksyvät irtoesineen, kissan tai vieraan. Seinäpudotus, varattu paikka ja vedon peruminen säilyttävät lähtöpaikan. Lumin voi silittää, ja leluhiiri säilyy leikissä. [Yhteiset säännöt](README.md) kuvaavat Ellan liikkumisen ja muut yhteiset toiminnot.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| K1 | Jääkaappi `fridge` | Irtoesine | Kuusi esinettä. Maito, mansikka ja taikina ovat aluksi kaapissa. Moppi ja siivousliina hylätään. | Napauta kaappia ja vedä näkyvä tavara suoraan kohteeseen. Varattu noutopaikka jättää tavaran kaappiin. |
| K2 | Tehosekoitin `blender` | Maito, mansikka ja lasi | Yksi kutakin. Käytä tyhjää puhdasta lasia. | **Sekoita smoothie** täyttää lasin mansikkasmoothiella ja siirtää sen vapaaseen paikkaan. |
| K3 | Uuni `oven` | Taikina ja lautanen | Yksi kumpaakin. Käytä tyhjää puhdasta lautasta. | **Paista keksit** siirtää keksilautasen vapaaseen paikkaan. Maito ja muut vieraat ainekset hylätään. |
| K4 | Juomalaite `brewer` | Maito, kaakaojauhe ja muki | Yksi kutakin. Käytä tyhjää puhdasta mukia. | **Tee kaakao** täyttää mukin ja siirtää sen vapaaseen paikkaan. |
| K5 | Pesuallas `sink` | Ihminen, tyhjä likainen astia tai puhdas tyhjä lasi | Ella tai ihmisvieras voi pestä kätensä. Täyttä astiaa ei oteta vastaan. | Ihminen siirtyy altaan luo taaemmalle tasolle ja näyttää kuplat. Roskiin heitetty paperimytty ilmestyy takaisin lähtöpaikalleen. **Pese** puhdistaa astian ja laskee sen altaan viereen. **Täytä vedellä** täyttää lasin. Jos lasi oli hyllyllä, kaapissa tai laitteessa, se siirtyy altaan viereen. |
| K6 | Roskis `bin` | Paperiroska | Ei ota muita esineitä. | Paperiroska poistuu. |
| K7 | Työtaso `worktop` | Irtoesine tai siivousliina | Neljä näkyvää paikkaa. Murut voi pyyhkiä myös täydeltä työtasolta. | Esine asettuu lähimpään vapaaseen paikkaan. Täysi työtaso säilyttää lähtöpaikan. Siivousliina poistaa murut ja palaa kaappitasolle. |
| K8 | Tarvikehylly `pantry` | Kaakaojauhe ja astiat | Neljä omaa paikkaa. | **Täydennä tarvikkeet** täydentää kaakaojauheen ja astiat hyllylle sekä maidon, mansikan ja taikinan jääkaappiin. Tavaran voi vetää hyllyltä suoraan laitteeseen. |
| K9 | Lattialätäkkö | Moppi | Yksi lätäkkö kerrallaan. Siivousliina hylätään. | Moppi poistaa lätäkön ja palaa kaappitasolle. |

Jos työtaso ja lattian annospaikat ovat täynnä, resepti jää auki ja ainekset sekä astia pysyvät laitteessa. Jos pelaaja yrittää lisätä väärän, jo lisätyn tai likaisen tavaran, se pysyy lähtöpaikassa. Ohjeen voi sulkea ja avata uudelleen. Korostus ja palaute näyttävät, mitä pelaaja voi seuraavaksi tehdä. Ohjepaneelin teksti on vihje; raaka-aineen tai astian lisääminen tapahtuu pelialueella tavaraa siirtämällä.

Moppi ja siivousliina löytyvät uuden pelin alussa altaan yläpuoliselta kaappitasolta. Väline palaa omalle paikalleen keittiössä käytön jälkeen. Moppi kuivaa lattialätäkön. Siivousliinalla voi pyyhkiä murut suoraan tai työtasoa napauttamalla. Uusi lasillinen vettä voi tuoda lätäkön takaisin, ja uusi keksierä jättää taas murusia. Kumpaakin sotkua syntyy kerrallaan yksi. Käsienpesu palauttaa yhden paperimytyn vain, jos se on heitetty roskiin. Siivoaminen on vapaaehtoista. Vanhan tallenteen alkuperäisillä lattiapaikoilla tai jääkaapissa olevat siivousvälineet siirtyvät kaappitasolle.

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| K1 | - | glass > fridge | kyllä | {"glass":{"parent":"fridge","link":"store"}} |
| K1 | - | lumi > fridge | ei | - |
| K1 | - | mop > fridge | ei | - |
| K1 | - | cloth > fridge | ei | - |
| K2 | - | milk > blender | kyllä | {"milk":{"parent":"blender","link":"input"}} |
| K2 | - | cocoa > blender | ei | - |
| K2 | berry > blender; milk > blender | cook blender | ei | - |
| K2 | berry > blender; milk > blender; glass > blender | cook blender | kyllä | {"berry":null,"milk":null,"glass":{"def":"glass","fill":"smoothie","parent":"worktop","link":"surface"}} |
| K3 | - | milk > oven | ei | - |
| K3 | - | dough > oven | kyllä | {"dough":{"parent":"oven","link":"input"}} |
| K3 | dirty kitchen-plate | kitchen-plate > oven | ei | - |
| K3 | dough > oven; kitchen-plate > oven | cook oven | kyllä | {"dough":null,"kitchen-plate":{"def":"plate","fill":"cookies","parent":"worktop","link":"surface"}} |
| K4 | - | cocoa > brewer | kyllä | {"cocoa":{"parent":"brewer","link":"input"}} |
| K4 | - | glass > brewer | ei | - |
| K4 | milk > brewer; cocoa > brewer; kitchen-cup > brewer | cook brewer | kyllä | {"milk":null,"cocoa":null,"kitchen-cup":{"def":"cup","fill":"chocolate","parent":"worktop","link":"surface"}} |
| K4 | milk > brewer; cocoa > brewer; kitchen-cup > brewer; cook brewer | cook brewer | ei | - |
| K5 | dirty glass | glass > sink | kyllä | {"glass":{"dirty":null,"parent":null,"x":88,"y":58}} |
| K5 | - | glass > sink | kyllä | {"glass":{"fill":"water","parent":null,"x":88,"y":58}} |
| K5 | glass > sink | glass > sink | ei | - |
| K5 | @ella | ella > sink | kyllä | {"ella":{"pose":"wash"}} |
| K5 | @aava | aava > sink | kyllä | {"aava":{"pose":"wash"}} |
| K5 | @mochi | mochi > sink | ei | - |
| K5 | wrapper > bin; @ella | ella > sink | kyllä | {"wrapper":{"def":"wrapper","room":"kitchen","x":54,"y":87},"ella":{"pose":"wash"}} |
| K6 | - | wrapper > bin | kyllä | {"wrapper":null} |
| K6 | - | glass > bin | ei | - |
| K7 | - | glass > worktop | kyllä | {"glass":{"parent":"worktop","link":"surface","slot":0}} |
| K7 | glass > worktop; milk > worktop; berry > worktop; dough > worktop | cocoa > worktop | ei | - |
| K7 | @cloth | cloth > worktop | kyllä | {"kitchen-crumbs":null,"cloth":{"parent":null,"x":85,"y":19.5}} |
| K7 | - | mop > kitchen-crumbs | ei | - |
| K8 | - | wrapper > pantry | ei | - |
| K9 | @mop | mop > kitchen-spill | kyllä | {"kitchen-spill":null,"mop":{"parent":null,"x":94.5,"y":19.5}} |
| K9 | - | cloth > kitchen-spill | ei | - |
