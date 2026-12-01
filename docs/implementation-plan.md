# Toteutussuunnitelma

P0 etenee siivuittain. Jokaisessa vaiheessa pelitila pysyy riippumattomana käyttöliittymästä.

1. Kahvilan ensimmäinen pelisilmukka, osoitinohjaus, tallennus ja kehitysympäristö.
2. Neljä huonetta, hahmot ja kissojen hoito, vuorokausi sekä huonesiirrot.
3. Kahvila ja keittiö, reseptit, tarjoilu ja astiat.
4. Konsertti, koti, siivous ja syntymäpäivä.
5. Palvelutyöntekijä, tuotantotestit, laitteen asennusohje ja paikallinen paketti.

TypeScript määrittelee pelitilan, katalogin ja säännöt. Vite kokoaa staattisen sovelluksen. HTML-painikkeet ja SVG-piirroskerrokset jakavat saman koordinaatiston. Valinta poikkeaa Phaser-oletuksesta, koska peli tarvitsee kohdistettavia esineitä ja mukautuvan käyttöliittymän, mutta ei fysiikkaa eikä ruutusilmukkaa. Web Audio syntetisoi äänet paikallisesti. Palvelutyöntekijä esilataa saman julkaisuversion tiedostot. P1 ja P2 odottavat P0:n laitehyväksyntää.
