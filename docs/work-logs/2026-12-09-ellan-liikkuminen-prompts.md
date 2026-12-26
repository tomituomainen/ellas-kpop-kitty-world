# Istunnon promptit — 2026-12-09 — Ellan liikkuminen

- Lähde on tämän istunnon saatavilla oleva käyttäjän viestihistoria. Mukana on päätösvaiheen valinta.
- Kattavuus ulottuu käytettävissä olevaan keskusteluun. Työtilaohjeet ja automaattinen ympäristökonteksti on rajattu pois. Käyttäjän varsinaisia viestejä ei ole redaktoitu.

## 1

tee story, joka muuttaa pelin liikkumista.&#x20;



- Päähenkilö Ella on aina valittuna.
- Ella voi kulkea sivuttain huoneesta toiseen (nuolinäppäimet tai kosketusnäyttö).&#x20;
- Ylöspäin voi siirtyä yhden tason kauemmas, ei vapaata liikkumista. Eri huoneissa näyttäisi olevan tähän tilaa: kahvilassa tiskin tasolle, keittiössä lähemmäs kodinkoneita, keikkasalilla lavalle, kodissa altaan tasolle.
- Kun kuljetaan toiminnon kohdalle, syttyy nykyinen valintamerkki. Tällöin klikkaamalla voi käynnistää toiminnon esimerkiksi nukkuminen.



Arvioi vapaan liikkumisen toteutuskelpoisuus. Kaikki huonekaluja ei tarvitse väistellä, mutta liikkuminen pitäisi olla luontavaa pelissä. Voit ehdottaa myös parannusta tähän logiikkaan.

## 2

Toteuta story. Jos liikkumisen testaus on hankalaa, voit jättää minulle erikseen manuaalitestauspohjan, johon voin merkata testauksessa havaitut epäloogisuudet.

## 3

Siirtymä ylätasolle vain tietysssä paikassa näyttöä tuntuu pelatessa vaikealle. tee muutos, jossa ylätasolle pääsee aina, paitsi kahvilassa pöytä blokkaa ylätasolla liikkeen/siirtymisen, keikkasalissa voi siirtyä vain lavan kohdalla ja kodissa sänky blokkaa liikkeen ylätasolla. 

## 4

Piirrä alatasolle viivat huoneeseen josta voi siirtyä seuraavaan, eli kahvilassa alatasolla oikealle nuoli ja ellan kodissa alatasolle vasemmalle nuoli ja muihin huoneisiin molempiin suuntiin nuolet. Tämä ohjaa käyttäjä siirtymään nimenomaan alemmalle tasolle päästääkseen eteenpäin.

## 5

Näppäimistöllä tietokoneella pelatessa toiminto vaatii ilmeisesti hiiren kliksautuksen. Kun mahdollinen toiminto on korostettuna, salli aktivointi enter tai välilyöntiä painamalla. Tarkista myös korostukset, ainakin jääkaappi ja vaaterekki eivät näytä korostusta vaikka niitä voi klikata.

## 6

pienennä vielä hieman alatason nuolia, 50 % lyhyempi viiva ja 30 % pienempi nuolenpää

## 7

end session

## 8 — Valinta

Kyllä, myös promptit
