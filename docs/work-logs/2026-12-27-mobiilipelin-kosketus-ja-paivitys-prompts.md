# 27.12.2026 · Mobiilipelin kosketus ja päivitys · promptit

Arkistossa ovat tämän istunnon saatavilla olleet käyttäjän tehtävä- ja tarkennusviestit järjestyksessä. Alun projektin AGENTS-ohjeistus ja ympäristötiedot on jätetty pois. Promptit on säilytetty sanatarkasti; peittoja ei tarvittu.

## 1. Mobiilitestin palaute

```text
Mobiilitestissä havaittua:

- käyttöliittymä ei päivity refreshillä, voiko web-resurssit nimetä siten että ei tarvita hard-refreshiä / uutta ikkunaa?
- kun valitsee henkilön tulee ruudun alle teksti "henkilön nimi" peru valinta. Poista tämä teksti.
- Kun painaa ruuudn alalaidasta nuolen kohdalta pitkään, Ella ei siirry eikä ruutu vaihdu. Pitäisi toimi siten, että Ella kävelee ruudun toiseen reunaan ja näyttö vaihtuu., Jos Ella on jo reunassa, näyttö voi jäädä jumiin, eikä pääse vaihtamaan.
- kun ruutua painaa pitkään, Ella voisi aina kävellä sormen suuntaan. Pitkä painallus pohjassa ei siis koskaan valitse toista hahmoa/esinettä.
- Vaakanäytöllä huone+teksti mahtuisi hyvin ylimmälle riville ja pelialue voisi kasvaa tämän verran ylöspäin. Optimoidaan tämä, koska vaakatila on kuitenkin ensisijainen pelitila.
```

## 2. Toteutuspyyntö

```text
Toteuta korjaukset.
```

## 3. Otsikon siirto

```text
Siirrä otsikko ja statusteksti siis aivan näytön yläosaan painikeriville, vaakatilassa ei tarvita kuin yksi rivi.
```

## 4. Testauksen rajaaminen

```text
Älä aja testejä, jätä testaus minulle, tee vain pieni käyttöliittymämuutos, jonka testaan manuaalisesti.
```

## 5. Vedon ja päällekkäisyyden täsmennys

```text
Korjaa vielä:
Tavaroitua ei voi  nyt drag/dropata, koska Ellan liike ajaa yli. Palautetaan kuitenkin logiikka: jos hahmo/tavara valitaan klikkauksella, painikkeen päällä pitäminen kohdistuu siihen. Ellan liikuttaminen  painike pohjasa pidettynä vaatii tyhjää tilaa.

Tarkista ja muuta hahmojen päällekkäisyys normaalissa liikkeessä:
Ella on aina päällimmäisin tavaroiden ja muiden hahmojen päällä.
Ihmiset ovat kissojen ja tavaroiden päällä
Kissat ovat tavaroiden päällä
Poikkeuksena tavaran kuljettaminen, jolloin se on päällimmäisenä (tämä toimii jo).
```

## 6. Istunnon päättäminen

```text
end session. kirjaa promptit.
```

## 7. Manuaalitestauksen tilan kirjaus

```text
Kirjaa että manuaalitestaus suoritettu.
```
