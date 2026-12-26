# 23.12.2026 · Huoneiden toimintonavigaation käyttäjäpromptit

Arkisto sisältää kaikki kolme tässä istunnossa saatavilla olevaa käyttäjän tehtäväviestiä aikajärjestyksessä. Peittoja ei tarvittu.

## 1. Huoneiden toimintonavigaation suunnittelu

```text
Pelin eri huoneiden toiminnot eivät nyt ole yhdenmukaisia. Suurimmat epäselvyydet:

- toimintoja on vaihtuvissa sivupalkin painikkeissa, korostetuissa esineissä ja osa toiminnoista ei korostu mutta niitä voi klikata
- hahmoja voi drag&drop toimintoihin, Ellaa pitää liikuttaa sopivaan kohti
- hahmoja voi tuoda huoneeseen, mutta niiden poistumisreitti vaihtelee eri ovissa



Suunnittele huoneille yhdenmukainen toimintonavigaatio. Esimerkiksi:

- OIkea sivupalkki ja vaihtuvat painikkeeet poistetaan, kaikki valikoat avauvat esineen päälle (kuten nyt vaaterekki)&#x20;
- Ellaa voi kävellä tietokoneella tai kosketusnäytöllä sivuttain/ylös/alas, mutta myös drag&drop on mahdollista eri paikkoihin tai toimintoihin kuten muiden hahmojen
- Uusia hahmoja tulee ja poistuu itsestään muutaman minuutin välein.  Hahmot liikkuvat huoneessa välillä ja poistuvat oikealta tai vasemmalta. Erillistä ovea ei tarvita. Ellalla on kännykkä koko ajan, jolla hän voi soittaa haluamansa hahmon huoneeseen.
- Yläpalkista voisi poistaa huonepainikkeet.
- Lisää kaikkii toimintoihin korostus, nyt niitä puuttuu kahvilan tiskiltä ja keikkasalin valoilta. Roskis tms. johon siirretään tavaraa ei tarvitse korostua ennen kuin sopiva tavara valitaan.
- Päivänkulku ja kellon aika on epäselvä, miten se vaikuttaa peliin. Suunnittele päivälle joku funktio, kulkeeko kello itsestään, pitääkö Ellan mennä nukkumaan tms.?
```

## 2. Storyjen kirjoittaminen

> Tee erilliset storyt "Ellan liikkuminen ja vierailut" sekä "Vuorokausi, tallennus ja varmennus" kohdista. Älä vielä toteuta mitään.

## 3. Istunnon päättäminen

> end session. Kirjaa promptit.
