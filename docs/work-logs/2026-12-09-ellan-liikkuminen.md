# 2026-12-09 — Ellan liikkuminen

- Projekti Ella's K-Pop Kitty World, story 11. Git HEAD `0ac81ed`.
- Promptit tallennettu käyttäjän pyynnöstä [erilliseen tiedostoon](2026-12-09-ellan-liikkuminen-prompts.md).

## Tavoite ja päätökset

Ella on aina ohjattava hahmo. Pelaaja kävelee sivuttain huoneesta toiseen ja siirtyy yhden tason taaemmas. Nykyinen ✓ näyttää lähitoiminnon, kuten nukkumaanmenon. Huonekohtaiset kävelyalueet riittävät nykyiseen kuvitukseen ja pitävät ohjauksen yksinkertaisena.

Pelikokeilussa yksittäisen tasonvaihtokohdan löytäminen tuntui vaikealta. Tasonvaihto muutettiin toimimaan Ellan kohdalta. Kahvilan pöytä ja kodin sänky katkaisevat ylätason kävelyreitin. Keikkasalissa ylätaso vastaa lavan aluetta. Etualan reittinuolet näyttävät, mihin suuntaan pääsee seuraavaan huoneeseen.

## Toteutus

- `53fd87b` toteutti kävelyn, huonerajat, kaksi tasoa, lähitoiminnot ja vanhan tallenteen Ellan sijainnin sovittamisen. [Story 11](../stories/11-ellan-liikkuminen.md)
- `c5866d4` muutti tasonvaihdon Ellan kohdalle ja lisäsi pöydän, lavan ja sängyn kulkurajat.
- `bc70d69` lisäsi etualan reittinuolet. `0ac81ed` lyhensi niiden viivoja 50 prosenttia ja pienensi nuolenpäiden leveyttä ja korkeutta 30 prosenttia.
- `ce7361e` toi Enterin ja välilyönnin Ellan lähitoimintoihin sekä korostukset jääkaappiin, vaaterekkiin ja vaatekaappiin.

## Tarkistukset

- Laajin koonti tasonvaihtomuutoksen jälkeen kattoi lintin, 78 tila-, sääntö- ja materiaalitestiä, TypeScriptin, tuotantokoosteen ja 18 selain­skenaariota. Palvelutyöntekijän päivitystesti läpäisi erillisessä uusinnassa.
- Näppäimistömuutoksen jälkeen 78 testiä ja 10 kohdennettua selaintestiä läpäisivät. Viimeisen ulkoasumuutoksen jälkeen tuotantokooste ja kolme kohdennettua selaintestiä läpäisivät. Offline-toimintaa ja asetteluja tarkistettiin työpöydällä sekä Android-emulaation pysty- ja vaakanäkymässä.
- [Edistymisraportissa](../progress.md) ovat ajokomennot, kuvat ja tarkisteet. Viimeisin [paikallinen ZIP](../../release/ellas-kpop-kitty-world.zip) vastasi tuotantokoostetta. SHA-256 `4661ed71ce0f713b46911df85f7b3eea5301c6769fe2dcc4bd0e6c7f9f0a7cd1`. Istuntoa päätettäessä ei ajettu uusia testejä.

## Seuraava vaihe

Kokeile tavoitetason löytämistä, reittinuolten luettavuutta ja kosketusohjauksen tuntumaa varsinaisella Android-laitteella. [Manuaalitestauspohja](../stories/11-manuaalitestaus.md)

- Istunnon päättämiseen käytettiin end-session-skilliä.
