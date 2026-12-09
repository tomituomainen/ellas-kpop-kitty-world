# Keittiö

[Yhteiset säännöt](README.md) pätevät myös keittiössä. **Täydennä ainekset** tuo tarjolle maitoa, mansikkaa, taikinaa ja kaakaojauhetta. Laitteeseen laitettu aines jää näkyviin ja voidaan vetää pois. Kävele taaemmalle tasolle laitteen eteen ja napauta ✓. Oikeat ainekset kuluvat ja valmis annos ilmestyy laitteen viereen. Ylimääräinen, puuttuva tai väärä aines estää valmistuksen ja säilyttää kaikki ainekset. Aineksen lisäämisellä ja laitteen käynnistämisellä on omat ehtonsa. Esimerkiksi maito käy uunin ainespaikkaan, mutta siitä ei synny keksejä.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| K1 | Jääkaappi `fridge` | Irtoesine | Kuusi esinettä. | Esine piiloutuu kaappiin. Napauta jääkaappia ilman valintaa ja valitse esine noutaaksesi sen. |
| K2 | Tehosekoitin `blender` | Raaka-aine | Kaksi ainespaikkaa. | Maito ja mansikka tuottavat mansikkasmoothien. |
| K3 | Uuni `oven` | Raaka-aine | Kaksi ainespaikkaa. | Tasan yksi taikina tuottaa tähtikeksit. |
| K4 | Juomalaite `brewer` | Raaka-aine | Kaksi ainespaikkaa. | Maito ja kaakaojauhe tuottavat kuumaa kaakaota. |
| K5 | Pesuallas `sink` | Likainen astia | Puhdasta astiaa tai muuta esinettä ei oteta vastaan. | Puhdas astia ilmestyy altaan eteen. |
| K6 | Roskis `bin` | Paperiroska | Ei ota muita esineitä. | Paperiroska poistuu pelistä. |

## Testitapaukset

| Sääntö | Valmistelu | Toiminto | Sijoitus onnistuu | Tulos |
| --- | --- | --- | --- | --- |
| K1 | - | glass > fridge | kyllä | {"glass":{"parent":"fridge","link":"store"}} |
| K1 | - | lumi > fridge | ei | - |
| K2 | - | milk > blender | kyllä | {"milk":{"parent":"blender","link":"input"}} |
| K2 | berry > blender; milk > blender | cocoa > blender | ei | - |
| K2 | berry > blender; milk > blender | cook blender | kyllä | {"berry":null,"milk":null,"item-1":{"def":"smoothie","parent":null}} |
| K3 | - | milk > oven | kyllä | {"milk":{"parent":"oven","link":"input"}} |
| K3 | milk > oven | cook oven | ei | - |
| K3 | dough > oven | cook oven | kyllä | {"dough":null,"item-1":{"def":"cookies","parent":null}} |
| K4 | - | cocoa > brewer | kyllä | {"cocoa":{"parent":"brewer","link":"input"}} |
| K4 | - | glass > brewer | ei | - |
| K4 | milk > brewer; cocoa > brewer | cook brewer | kyllä | {"milk":null,"cocoa":null,"item-1":{"def":"chocolate","parent":null}} |
| K5 | dirty glass | glass > sink | kyllä | {"glass":{"dirty":null,"parent":null,"x":88,"y":58}} |
| K5 | - | glass > sink | ei | - |
| K6 | - | wrapper > bin | kyllä | {"wrapper":null} |
| K6 | - | glass > bin | ei | - |
