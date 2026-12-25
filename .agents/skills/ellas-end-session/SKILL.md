---
name: ellas-end-session
description: Päätä Ella's K-Pop Kitty World -projektin istunto, kun käyttäjä pyytää esimerkiksi "end session", "end-session" tai "päätä sessio". Kirjaa suomenkielinen työloki ja erilliset harness-havainnot. Arkistoi sanatarkat promptit vain käyttäjän valitessa sen tälle istunnolle.
---

# Päätä Ella's K-Pop Kitty World -istunto

## 1. Selvitä promptien tallennustapa

- Käytä istunnon päättävän pyynnön nimenomaista valintaa. `--prompts=all`, ”tallenna kaikki promptit” tai ”kirjaa promptit” tarkoittaa yhteenvetoa ja erillistä promptiarkistoa. `--prompts=summary` tai ”vain yhteenveto” tarkoittaa pelkkää työlokia.
- Jos valintaa ei ole, kysy ”Tallennetaanko myös kaikki tämän istunnon saatavilla olevat käyttäjäpromptit sanatarkasti erilliseen tiedostoon?” Odota vastausta ennen lokien kirjoittamista. Aiemman istunnon vastaus koskee sitä istuntoa.

## 2. Kirjaa työn tulos

- Luo tai päivitä `docs/work-logs/VVVV-KK-PP-<aihe>.md` paikallisen päivämäärän mukaan. Tarkista olemassa olevat lokit, jotta sama istunto saa yhden yhteenvedon. Säilytä muiden istuntojen lokit.
- Kirjaa suomeksi tavoite, olennaiset muutokset ja päätökset, oikeasti ajetut tarkistukset tuloksineen sekä esteet ja seuraava askel. Lisää storytunniste ja tiedostopolut, kun ne helpottavat jatkamista. Käytä tämän projektin saatavilla olevaa keskustelua, Git-tilaa ja tarvittaessa rajattua diffiä. Merkitse Gitin HEAD nykyiseksi commitiksi, jos se on hyödyllinen. Kirjaa mallit, käytetyt skillit tai krediitit vain, jos tieto on helposti saatavilla ja varmennettavissa.
- Tiivistä käyttäjän tarkoitus omin sanoin. Peitä salaisuudet, henkilötiedot ja muu arkaluonteinen sisältö ennen tiedostoihin kirjoittamista.

## 3. Kirjaa harness-havainnot erikseen

Lisää saman työlokin loppuun oma `## Harness-havainnot` -osio. Pidä projektin ohjeisiin ja työskentelytapaan liittyvät havainnot erillään pelin vioista ja avoimista storytehtävistä.

- Kirjaa istunnossa havaitut tarpeettomilta vaikuttavat dokumentit, päällekkäiset tai ristiriitaiset tiedot sekä puuttuvat tai vaikeasti löydettävät ohjeet. Tarkastele myös `AGENTS.md`:tä, projektin skillejä, työkalukomentoja ja testausohjeita siltä osin kuin ne tulivat työssä vastaan.
- Kuvaa kustakin havainnosta kohde tai polku, konkreettinen esimerkki ja vaikutus työskentelyyn. Merkitse mahdollinen parannusehdotus ehdotukseksi. Esimerkiksi kahdessa dokumentissa eri tavalla kuvattu sääntö kannattaa kirjata molempine polkuineen ja kertoa, missä työvaiheessa ristiriita tuli vastaan.
- Kirjaa vain tämän istunnon perusteella tunnistetut havainnot. Jos niitä ei ilmennyt, merkitse ”Ei uusia havaintoja”. Kerää aineisto myöhempää yhteistä arviointia varten. Muuta harnessia vasta, kun käyttäjä pyytää muutosta erikseen.

## 4. Arkistoi promptit vain käyttäjän valinnalla

Jos käyttäjä valitsi kaikki promptit, kirjoita lisäksi `docs/work-logs/VVVV-KK-PP-<aihe>-prompts.md`. Kirjaa saatavilla olevat käyttäjän omat viestit järjestyksessä, myös tarkennukset ja korjaukset. Jätä projekti- ja ympäristöohjeet, järjestelmä- ja kehittäjäviestit, agentin viestit ja muiden istuntojen sisältö arkiston ulkopuolelle.

Merkitse arkistoon kattavuus ja mahdolliset peitot. Korvaa arkaluonteinen kohta merkinnällä `[REDACTED]`. Jos koko historiaa ei ole saatavilla, merkitse arkisto osittaiseksi ja kerro miksi. Tallenna vain saatavilla olevat viestit.

## 5. Tarkista ja raportoi

- Päivitä `CHANGELOG.md` vain, jos projektissa on sellainen ja istunnon muutos kuuluu sen käyttötarkoitukseen. Päivitä työloki-indeksi vain, jos projektissa ylläpidetään sellaista.
- Tarkista polut, testitulokset, avoimet kohdat ja arkaluonteisten tietojen peitot. Vie muutokset Gitin indeksiin, committiin tai etärepoon vain käyttäjän nimenomaisesta pyynnöstä.
- Kerro käyttäjälle työlokin polku, mahdollisen promptiarkiston polku ja kattavuus sekä merkittävät todentamisaukot. Mainitse harness-havaintojen osio, jos siihen kertyi havaintoja.
