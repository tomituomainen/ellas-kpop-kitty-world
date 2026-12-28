# Story 24 · Kahvilan astiat ja poistumisovi

**Tila** · Toteutettu. [Varmennukset](../progress.md#26122026--kahvilan-astiat-ja-poistumisovi)

## Hyväksymiskriteerit

1. Asiakkaan saapuessa hänen pöytäpaikallaan on puhdas lautanen ja kahvimuki. Leivonnaisen laittaminen lautaselle tai kahvin kaataminen mukiin tarjoilee sen heti asiakkaalle. Yksi annos riittää hyvään palveluun. Molemmat voi tarjoilla saman vierailun aikana, ja tarjoilu jättää käytetyn astian likaiseksi. Puhdas tyhjä astia voidaan käyttää uudelleen seuraavalle asiakkaalle. Aiemmat astiat ja annokset säilyvät myös paikkaa katettaessa.
2. Vitriinin alaosaan tulee astianpesukone. Koneeseen voi laittaa yhden likaisen lautasen ja yhden likaisen mukin. **Laita päälle** pesee astiakuorman ja näyttää kuplat sekä soittaa pesuäänen. **Tyhjennä kone** näyttää **kone tyhjä!** ja siirtää vitriiniin yhden puhtaan lautasen ja mukin, kun molemmille on paikka. Jos tilaa on alle kahdelle, puhtaat astiat jäävät odottamaan koneeseen. Tyhjästä koneesta ei ilmesty astioita.
3. Lautas- ja mukipinot näkyvät vitriinin alimmalla hyllyllä osana kuvitusta.
4. Vieraan voi siirtää kahvilan ovesta ulos vetämällä tai valitsemalla vieraan ja napauttamalla ovea tai kohdemerkkiä. Vieras poistuu kannettavineen huoneiden ulkopuolelle, kuten reunanuolesta. Kahvila pysyy ennallaan. Ovi avaa ja sulkee kahvilan, kun vierasta ei ole valittu. [Story 23:n pelipalaute](23-kahvilan-avaaminen-ja-vieraat.md#pelipalaute--vieraat-saapuvat-kutsusta) määrittelee vieraiden saapumisen ja poistumisen.
5. Astioiden paikat, astianpesukoneen sisältö ja puhtaus säilyvät tallennuksessa. Vanhat tallenteet saavat uuden koneen ja käynnissä olevan asiakasvierailun astiat.
6. Puhtaan tarjoilupaikan tunnistaa kattauksesta. Sopivan annoksen valinta tai veto näyttää tarjoilupaikan ✓-merkin. Murut näkyvät siivoukseen asti.

## Riippuvuudet ja testit

[Story 23](23-kahvilan-avaaminen-ja-vieraat.md) kattaa asiakaspaikat ja ajastuksen. Varmenna tilatesteillä molemmat tarjoilujärjestykset, likaiset astiat, astioiden pesu ja tilan puute vitriinissä, tallennus sekä oven poistumisreitti. Tarkista selaimessa astioiden kohdistus, pesun kuva ja ääni, poistuminen ovesta ja offline-tallennus. Tarkista kalusteiden sijoittelu myös Androidin pysty- ja vaakasuunnassa.
