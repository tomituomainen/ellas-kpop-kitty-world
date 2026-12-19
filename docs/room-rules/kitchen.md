# Keittiö

Valitse **Tee herkkuja** tai napauta uunia, tehosekoitinta tai juomalaitetta. Myös Ellan lähitoiminto avaa ohjeen. Ohje näyttää tarpeet ja laitteella olevan seuraavan vaiheen. Voit lisätä tavaran nimetyllä painikkeella, vetämällä tai napauttamalla tavaraa ja kohdetta. Puhdas, tyhjä astia kuuluu reseptiin. Valmista annos nimetyllä painikkeella. Ainekset kuluvat, ja sama astia tulee täytenä laitteen ottopaikalle. Tarjoa ihmiselle tai siirrä mukaan. Tarjoilusta jäljelle jää sama astia likaisena.

Matto ja näkyvä vapaa lattia hyväksyvät irtoesineen, kissan tai vieraan. Seinäpudotus, varattu paikka ja vedon peruminen säilyttävät lähtöpaikan. Ellaa ohjataan nuolilla. Lumin voi silittää, ja leluhiiri säilyy leikissä. [Yhteiset säännöt](README.md) kuvaavat muut yhteiset toiminnot.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| K1 | Jääkaappi `fridge` | Irtoesine | Kuusi esinettä. | Napauta kaappia, vedä näkyvä tavara suoraan kohteeseen tai valitse **Ota**. Varattu noutopaikka jättää tavaran kaappiin. |
| K2 | Tehosekoitin `blender` | Maito, mansikka ja lasi | Yksi kutakin. Käytä tyhjää puhdasta lasia. | **Sekoita smoothie** täyttää lasin mansikkasmoothiella sille varatulle ottopaikalle. |
| K3 | Uuni `oven` | Taikina ja lautanen | Yksi kumpaakin. Käytä tyhjää puhdasta lautasta. | **Paista keksit** siirtää keksilautasen ottopaikalle. Maito ja muut vieraat ainekset hylätään. |
| K4 | Juomalaite `brewer` | Maito, kaakaojauhe ja muki | Yksi kutakin. Käytä tyhjää puhdasta mukia. | **Tee kaakao** täyttää mukin ottopaikalle. Varattu ottopaikka estää valmistuksen ja säilyttää kaikki ainekset. |
| K5 | Pesuallas `sink` | Tyhjä likainen astia tai puhdas tyhjä lasi | Täyttä astiaa tai muuta esinettä ei oteta vastaan. | **Pese** puhdistaa astian ja laskee sen altaan viereen. **Täytä vedellä** täyttää lasin. Jos lasi oli hyllyllä, kaapissa tai laitteessa, se siirtyy altaan viereen. |
| K6 | Roskis `bin` | Paperiroska | Ei ota muita esineitä. | Paperiroska poistuu. |
| K7 | Työtaso `worktop` | Irtoesine | Neljä näkyvää paikkaa. | Esine asettuu lähimpään vapaaseen paikkaan. Täysi työtaso säilyttää lähtöpaikan. |
| K8 | Tarvikehylly `pantry` | Tarvikkeiden nouto | Seitsemän omaa paikkaa raaka-aineille ja astioille. | **Täydennä tarvikkeet** täyttää vain tyhjät paikat. Hyllyltä voi ottaa tavaran. Omille tavaroille on työtaso tai jääkaappi. |

Valmistettaessa jokaisen laitteen ottopaikan on oltava vapaa. Jos pelaaja yrittää lisätä väärän, jo lisätyn tai likaisen tavaran, se pysyy lähtöpaikassa. Ohjeen voi sulkea ja avata uudelleen. Korostus ja palaute näyttävät, mitä pelaaja voi seuraavaksi tehdä.

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| K1 | - | glass > fridge | kyllä | {"glass":{"parent":"fridge","link":"store"}} |
| K1 | - | lumi > fridge | ei | - |
| K2 | - | milk > blender | kyllä | {"milk":{"parent":"blender","link":"input"}} |
| K2 | - | cocoa > blender | ei | - |
| K2 | berry > blender; milk > blender | cook blender | ei | - |
| K2 | berry > blender; milk > blender; glass > blender | cook blender | kyllä | {"berry":null,"milk":null,"glass":{"def":"glass","fill":"smoothie","parent":"blender","link":"output"}} |
| K3 | - | milk > oven | ei | - |
| K3 | - | dough > oven | kyllä | {"dough":{"parent":"oven","link":"input"}} |
| K3 | dirty kitchen-plate | kitchen-plate > oven | ei | - |
| K3 | dough > oven; kitchen-plate > oven | cook oven | kyllä | {"dough":null,"kitchen-plate":{"def":"plate","fill":"cookies","parent":"oven","link":"output"}} |
| K4 | - | cocoa > brewer | kyllä | {"cocoa":{"parent":"brewer","link":"input"}} |
| K4 | - | glass > brewer | ei | - |
| K4 | milk > brewer; cocoa > brewer; kitchen-cup > brewer | cook brewer | kyllä | {"milk":null,"cocoa":null,"kitchen-cup":{"def":"cup","fill":"chocolate","parent":"brewer","link":"output"}} |
| K4 | milk > brewer; cocoa > brewer; kitchen-cup > brewer; cook brewer | cook brewer | ei | - |
| K5 | dirty glass | glass > sink | kyllä | {"glass":{"dirty":null,"parent":null,"x":88,"y":58}} |
| K5 | - | glass > sink | kyllä | {"glass":{"fill":"water","parent":null,"x":88,"y":58}} |
| K5 | glass > sink | glass > sink | ei | - |
| K6 | - | wrapper > bin | kyllä | {"wrapper":null} |
| K6 | - | glass > bin | ei | - |
| K7 | - | glass > worktop | kyllä | {"glass":{"parent":"worktop","link":"surface","slot":0}} |
| K7 | glass > worktop; milk > worktop; berry > worktop; dough > worktop | cocoa > worktop | ei | - |
| K8 | - | wrapper > pantry | ei | - |
