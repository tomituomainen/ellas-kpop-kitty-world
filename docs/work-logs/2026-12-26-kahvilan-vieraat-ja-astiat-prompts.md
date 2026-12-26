# 26.12.2026 · Kahvilan vieraat ja astiat · promptiarkisto

Kattavuus on kaikki tämän istunnon seitsemän saatavilla olevaa käyttäjän työ- ja päättöviestiä aikajärjestyksessä. Ei peittoja.

## 1

```text
MIkä on Avaa kahvila toiminnon tarkoitus? Tekeekö se muuta kuin kirjoittaa tekstin Kahvila on auki!
```

## 2

```text
Tuleeko vieraita ja poistuuko niitä automaattisesti vai vaatiiko se aina puhelun  ja manuaalisen drag&dropin poistamiseen?
```

## 3

```text
Tehdään story Kahvilan avaamisesta ja vieraista.

1) Poistetaan vieraiden automaattinen  tulo ja poistuminen oletuksena.
2) Kun kahvila on auki, avataan ovi ja yksi vieras tulee heti ja sen jälkeen minuutin välein istumaan vapaille tuoleille.Jos tuoleja ei ole vapaana, vieraita ei tule.&#x20;
3) Lisää yksi tuoli pöydän taakse. Siirrä pöytää myös  hieman vasempaan pois Vitriinin edestä.
4) Vieraat odottavat yhden minuutin tarjoilua. Jos vieras ei saa pöydälle tai suoraan suuhun syötävää tai juotavaa, vieras poistuu ja tulostetaan teksti  "Huonoa palvelua!".&#x20;
5) Jos vieras saa minuutin sisällä palvelua, tulostetaan teksti "Hyvää palvelua!". Pöydällä oleva vieraan ruoka/juoma häviää murusiksi. Vieras istuu vielä minuutin ja poistuu sitten: "Heippa Ella!"
6) &#x20;Murut pitää pyyhkiä pois vitriinissä olevalla liinalla ennen kuin uusi vieras voi saapua. Paikka on siis  varattuna jos sillä on muruja. Tulostetaan teksti: "Pöytä kaipaa siivousta".
7) Kun kahvila suljetaan, kaikki vieraat poistuvat riippumatta siitä, onko  heitä palveltu.
8) Kahvila voi olla myös yöllä auki, jos pelaaja niin haluaa. Nukkuessa kahvila laitetaan automaattisesti kiinni.
```

## 4

```text
Toteuta story. 
```

## 5

```text
Kun vieras tulee kahvilaan, pöydälle tulee lautanen ja kahvimuki. Jomman kumman täyttäminen riittää, vieras juo kahvia ja/tai syö leivonnaisen. 

Tee vitriinin alahyllylle astianpesukone. Likaisen lautasen voi laittaa asianpesukoneeseen. Astian pesukoneen toimintoja ovat: laita päälle, tyhjennä kone. Laita päälle tuottaa kuplaefektin ja äänen. Tyhjennä kone ilmoittaa "kone tyhjä!" ja yksi lautanen ja kuppi ilmestyy virtriiniin, jos vitriinissä on tilaa.

Laita Vitriinin alimmalle hyllylle kuvat kasatuista lautasista ja kupeista. Näillä ei ole toimintoja, mutta indikoivat mistä uudet lautaset ja kupit tulevat. 

Lisää ovelle toiminto vieraan poistumiseen, eli vieraan voi siirtää ovesta ulos samoin kuin ruudun alakulmasta.
```

## 6

```text
Siirrä pesukone oikeaan laitaan vitriiniä, se on nyt hahmon päällä. Siirrä lautaset ja kupit toiseen laitaan, ne jäävät mahdollisen hahmon alle. Tee vain muutokset, älä aja testejä.
```

## 7

```text
end session. Kirjaa promptit ja tee harness huomiot. Tämä kierros vei paljon credittejä. Onko  kaikkia testejä pakko ajaa aina? Onko agents.md ja story linkit järkevästi rakennettu? Paisuuko konteksti liikaa?
```
