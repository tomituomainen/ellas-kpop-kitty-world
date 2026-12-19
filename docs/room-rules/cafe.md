# Kissakahvila

[Yhteiset säännöt](README.md) kattavat tarjoilun, kissan ruokinnan ja leikin sekä sotkun siivoamisen. **Avaa kahvila** ja **Kutsu vieras** löytyvät huoneen ohjaimista. Vie likainen astia keittiön pesualtaalle pestäväksi.

Ella istuu tuoliin etualan ✓-merkistä. Taaemmalle tasolle pääsee pöydän kummaltakin puolelta. Ylätasolla pöytä katkaisee kävelyreitin. Kävele vitriinin tai WC:n kohdalle saadaksesi Ellan toimintomerkin.

Irtoesineen, vieraan tai kissan voi laskea näkyvälle lattialle, myös maton reunaan ja pöydän jalkojen väliin. Vedossa sijoitusmerkki seuraa esineen pohjaa tai hahmon jalkoja. ✓, näkyvä toimintokohta tai vapaa lattia hyväksyy pudotuksen. Hylkäys näkyy ristinä ja huoneen palautetekstinä. Seinän napautus peruu valinnan. Seinälle, yli huoneen rajan tai varattuun kalustepaikkaan pudotettu olio jää lähtöpaikkaan. Sama sijoittelu toimii valinnan jälkeen napauttamalla. Ellaa ohjataan nuolilla.

| Sääntö | Kohde | Siirrettävä | Ehto ja kapasiteetti | Tulos tai hylkäys |
| --- | --- | --- | --- | --- |
| C1 | Tuolit `chair`, `chair2` | Ihminen | Yksi henkilö tuolia kohti. | Hahmo istuu tuolissa. Kissa ja irtoesineet hylätään. |
| C2 | Pöytä `table` | Irtoesine | Neljä paikkaa. | Esine asettuu lähimpään vapaaseen paikkaan. Kakkulautanen vie yhden paikan. Täysi pöytä hylkää uuden esineen. |
| C3 | Vitriini `counter` | Irtoesine tai kissa | Kuusi omaa säilytyspaikkaa, kahdeksan näkyvää tarjoilupaikkaa. | Esine jää säilytykseen ja sen saa valikon kautta. Kissa palaa vitriinin viereen. Herkut poistuvat vitriinistä, omat astiat jäävät likaisina ja muut tavarat säilyvät. |
| C4 | Kiipeilypuu `tree` | Kissa | Kolme kissaa, yksi kullakin tasolla. | Kissa asettuu lähimpään vapaaseen paikkaan. Täysi puu hylkää pudotuksen. |
| C5 | Kissanpeti `petbed` | Kissa | Yksi kissa. | Kissa nukkuu pedissä. Ihmiset ja irtoesineet hylätään. |
| C6 | WC `door` | Ella tai vieras | Ellan lähitoiminto, vieraan ✓ tai veto ovelle. | Hahmo palaa hetkessä oven viereen, ja paluupaikka tallentuu. |
| C7 | Ulos `exit` | Vieras | Valitse vieras ja **Ulos**, käytä ✓-merkkiä tai vedä vieras merkille. | Vieras siirtyy kotiin kannettavineen. Ella jää kahvilaan. |
| C8 | Lautanen tai maistaja | Kakkupala tai kakkulautanen | Yksi pala puhtaalle lautaselle. Pala käy kissalle ja ihmiselle. | Kakku ja lautanen kulkevat yhdessä tai palan voi irrottaa. Annos kuluu kerran ja jäljelle jää likainen lautanen. |
| C9 | Muki tai juoja | Kahvikannu tai täysi muki | Kannu täyttää tyhjän ja puhtaan mukin. Ihminen juo täydestä mukista. | Kannu säilyy, muki täyttyy paikallaan ja jää tarjoilun jälkeen likaiseksi pöydälle tai juojan vierelle. |
| C10 | Kissan ruokakuppi | Kissa | Täysi kuppi on lattialla. | Kissa asettuu kupin viereen ja sama kuppi jää tyhjänä ja likaisena. Täyden kupin voi myös tarjota kissalle. |

**Täydennä vitriini** täyttää vapaat tarjoilupaikat kakkupalalla, muffinssilla, kissanruoalla, kannulla, mukilla, lautasella, ruokakupilla ja valmiilla kahvilla. Kahvilassa täydennetään kerrallaan yksi kannu. Näkyviä tuotteita voi vetää suoraan lasin edustalta tai noutaa samasta valikosta kuin säilytysesineet. Vitriinissä käyvä kissa syö vain vitriinin tarjoilu- ja säilytyspaikoilla olevat herkut.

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
| C3 | muffin > table; cake > plate; plate > counter; apron > counter | luna > counter | kyllä | {"coffee":null,"cake":null,"plate":{"dirty":true,"parent":"counter"},"apron":{"parent":"counter"},"muffin":{"parent":"table"},"luna":{"parent":null,"x":89,"y":58}} |
| C4 | - | luna > tree | kyllä | {"luna":{"parent":"tree","pose":"sit"}} |
| C4 | luna > tree | mango > tree | kyllä | {"mango":{"parent":"tree","pose":"sit","slot":1}} |
| C4 | @mochi; luna > tree; mango > tree; noki > tree | mochi > tree | ei | - |
| C5 | - | luna > petbed | kyllä | {"luna":{"parent":"petbed","pose":"sleep"}} |
| C5 | luna > petbed | mango > petbed | ei | - |
| C6 | - | ella > door | kyllä | {"ella":{"x":12,"y":72}} |
| C6 | aava saapuu | aava > door | kyllä | {"aava":{"x":12,"y":72}} |
| C6 | - | luna > door | ei | - |
| C7 | aava saapuu; luna > aava | aava > exit | kyllä | {"aava":{"room":"home"},"luna":{"room":"home","parent":"aava"},"ella":{"room":"cafe"},"$":{"room":"cafe"}} |
| C7 | - | ella > exit | ei | - |
| C8 | - | cake > plate | kyllä | {"cake":{"parent":"plate","link":"topping"}} |
| C8 | cake > plate; plate > table | plate > luna | kyllä | {"cake":null,"plate":{"parent":"table","dirty":true}} |
| C8 | dirty plate | cake > plate | ei | - |
| C9 | - | pot > cup | kyllä | {"cup":{"fill":"coffee"},"pot":{"parent":"counter"}} |
| C9 | cup > table; pot > cup | cup > ella | kyllä | {"cup":{"fill":null,"dirty":true,"parent":"table"}} |
| C9 | pot > cup | pot > cup | ei | - |
| C9 | dirty cup | pot > cup | ei | - |
| C10 | catfood > bowl | luna > bowl | ei | - |
| C10 | @bowl; catfood > bowl | luna > bowl | kyllä | {"bowl":{"fill":null,"dirty":true},"luna":{"x":6,"y":72}} |
| C10 | catfood > bowl | bowl > luna | kyllä | {"bowl":{"fill":null,"dirty":true}} |
