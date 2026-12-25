# Materiaalit

Kuvallinen ilme kertoo neljästä huoneesta värein ja muodoilla. Kahvila käyttää vaaleanpunaista ja liilaa, keittiö minttua, keikkasali violettia sekä koti persikkaa. Kaikki piirrokset ja sävelet tehtiin tätä peliä varten.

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
| 2 | Kuunvalon pop, kissan mikrofonilaulu ja äänitehosteet | `src/audio.ts`, paikallinen Web Audio -synteesi. |
| 3 | Sovelluskuvakkeet | `public/assets/icon.svg`, PNG-versiot 192 ja 512 pikseliä. Uusinta tarvittaessa `python scripts/icons.py` Pillow-asennuksella. |

Koneellinen luettelo ja suomenkieliset kuvapromptit ovat tiedostossa `public/assets/manifest.json`. Jos jokin erä vaihdetaan, käytä saman ryhmän referenssinä nykyistä piirrosta tai selaimen kuvakaappausta. Säilytä kuvasuhde, läpinäkyvyys ja kiinnityspiste. Sovita uusi väri huoneen palettiin ja testaa pudotuskohde myös puhelinkoossa. Materiaali on julkaisuehdokkaan omaperäinen kuvitus. Lopullisen ilmeen hyväksyntä kuuluu lahjan antajalle.

Toimintokohtaiset äänitehosteet ovat paikallisia WAV-tiedostoja. OpenAI Soundilla luodut leikkeet rajattiin pelikäyttöön ja tasattiin. Tehosteet kuuluvat tuotantoversion offline-välimuistiin. [Äänikohtaiset lähdetiedot](../public/assets/manifest.json)
