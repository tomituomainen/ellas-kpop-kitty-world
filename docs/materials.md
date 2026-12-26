# Materiaalit

Kuvallinen ilme kertoo neljästä huoneesta värein ja muodoilla. Kahvila käyttää vaaleanpunaista ja liilaa, keittiö minttua, keikkasali violettia sekä koti persikkaa. Piirrokset ja äänitehosteet tehtiin tätä peliä varten. Lahjan antaja toimitti pelissä soivat kappaleet.

| Tärkeys | Erä | Lähde ja kohdistus |
|---|---|---|
| 1 | Neljä huonetta | `src/art.ts`, tausta 1000 × 560. Huoneen sisustusesineiden paikat ovat `src/content.ts`-tiedostossa. |
| 1 | Ella, ystävät ja yhdeksän kissaa | `src/art.ts`, yhteiset 100 × 100 -pohjat ja asuvärit. Hahmon keskikohta on (50, 58). |
| 2 | Laitteet, esineet, kalusteet ja juhlakakku | `src/art.ts`, erilliset vektorikerrokset ja yhdeksän kynttilää. |
| 2 | Kissakahvilan kahvikannu, WC, Ulos-kyltti ja täytetyt astiat | `src/art.ts`, peliä varten piirretyt SVG-kuvat. `src/content.ts` määrittelee kalusteiden kannattelupisteet. |
| 2 | Keittiön hyllyt, jääkaapin sisus, täytetyt astiat, keksimurut ja paperimytty | `src/art.ts`, omat SVG-piirrokset. Työtaso käyttää pöydän kuvaa mintun sävyssä. `src/content.ts` määrittelee hyllyjen paikat. |
| 2 | Keikkasalin asut, hatut, Felicia-maski ja -lasit, poistumisovi, katkaisin ja tehosteet | `src/art.ts` ja `src/style.css`, omat SVG-piirrokset, konfettisade sekä savu-, liekki- ja hahmoanimaatiot. |
| 2 | Kodin kuvakirja, puhelin, jumppamatto, renkaat ja risti-nolla | `src/art.ts` ja `src/style.css`, omat SVG-piirrokset ja CSS-animaatiot. Puhelu ja kuvakirja käyttävät pelin omia hahmoja. |
| 2 | Kodin vaatteet, hammastahna ja kotiovi | `src/art.ts`, peliä varten piirretyt asujen merkit (kuu, paino ja kukka), tahnatuubi ja oven nuoli. |
| 2 | Kissan mikrofonilaulu | `src/audio.ts`, paikallinen Web Audio -synteesi. |
| 2 | Syntymäpäiväkappale ja neljä keikkakappaletta | `public/assets/music/`, lahjan antajan toimittamat Suno-kappaleet. |
| 3 | Sovelluskuvakkeet | `public/assets/icon.svg`, PNG-versiot 192 ja 512 pikseliä. Uusinta tarvittaessa `python scripts/icons.py` Pillow-asennuksella. |

Koneellinen luettelo ja suomenkieliset kuvapromptit ovat tiedostossa `public/assets/manifest.json`. Jos jokin erä vaihdetaan, käytä saman ryhmän referenssinä nykyistä piirrosta tai selaimen kuvakaappausta. Säilytä kuvasuhde, läpinäkyvyys ja kiinnityspiste. Sovita uusi väri huoneen palettiin ja testaa pudotuskohde myös puhelinkoossa. Materiaali on julkaisuehdokkaan omaperäinen kuvitus. Lopullisen ilmeen hyväksyntä kuuluu lahjan antajalle.

Toimintokohtaiset äänitehosteet ovat paikallisia WAV-tiedostoja. OpenAI Soundilla luodut leikkeet rajattiin pelikäyttöön ja tasattiin. Tehosteet kuuluvat tuotantoversion offline-välimuistiin. [Äänikohtaiset lähdetiedot](../public/assets/manifest.json)

Lahjan musiikki on `synttari-mid.mp3`. Keikan valikoima sisältää tiedostot `halloween-mid.mp3`, `kesäloma-mid.mp3`, `kultaa-mid.mp3` ja `meow-mid.mp3`. Pelissä käytetään toimitettuja MP3-tiedostoja sellaisinaan. Julkisen jakelun ehdot tarkistetaan julkaisustoryssa. [Sunon käyttöehdot](https://suno.com/terms)

## GitHub Pages -jakeluoikeudet

Pages-kooste sisältää ladattavat MP3-tiedostot. Julkinen jakelu osana peliä vahvistetaan kappalekohtaisesti ennen julkaisua. Suno kuvaa ohjeissaan erikseen ilmaisella ja maksullisella tilillä tehtyjen kappaleiden käyttöoikeudet. [Suno · ilmainen tili](https://help.suno.com/en/articles/9601601) · [Suno · maksullinen tilaus](https://help.suno.com/en/articles/9601665)

| Tiedosto | Julkinen jakelu osana peliä |
| --- | --- |
| `synttari-mid.mp3` | Käyttäjä vahvisti 26.12.2026 maksullisen tilin tai erillisen luvan. |
| `halloween-mid.mp3` | Käyttäjä vahvisti 26.12.2026 maksullisen tilin tai erillisen luvan. |
| `kesäloma-mid.mp3` | Käyttäjä vahvisti 26.12.2026 maksullisen tilin tai erillisen luvan. |
| `kultaa-mid.mp3` | Käyttäjä vahvisti 26.12.2026 maksullisen tilin tai erillisen luvan. |
| `meow-mid.mp3` | Käyttäjä vahvisti 26.12.2026 maksullisen tilin tai erillisen luvan. |

Käyttäjä vahvisti 26.12.2026, että kaikkien viiden kappaleen syötemateriaalit ovat luvallisia, ja hyväksyi MP3-tiedostojen julkisen jakelun pelin osana.
