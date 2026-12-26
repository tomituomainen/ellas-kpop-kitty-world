# 23.12.2026 · Huoneiden toimintojen yhtenäistäminen

## Tavoite ja tulos

Suunniteltiin sama tapa löytää ja käyttää toimintoja kaikissa neljässä huoneessa. Suunnitelma siirtää sivupalkin komennot huoneen kohteisiin, yhtenäistää toimintojen korostukset ja tuo huonevalinnan Ellan puhelimeen lattiareittien rinnalle.

- [Story 17 · Ellan liikkuminen ja vierailut](../stories/17-ellan-liikkuminen-ja-vierailut.md) määrittelee Ellan kävelyn, vedon ja napautusvalinnan, puhelimesta kutsuttavat ystävät ja kissat sekä saapumisen ja poistumisen huoneen reunoilta. Automaattinen liike odottaa, kun pelaaja käyttää hahmoa tai valikkoa.
- [Story 18 · Vuorokausi, tallennus ja varmennus](../stories/18-vuorokausi-tallennus-ja-varmennus.md) määrittelee 12 minuutin vuorokauden, vapaaehtoisen oikotien aamuun sängystä, vanhojen kellovaiheiden muunnoksen sekä paikallisen tallennuksen ja offline-varmennuksen.

Käyttäjä pyysi kaksi storya ja siirsi toteutuksen myöhempään istuntoon. Kohdevalikoiden ja korostusten yhteinen toteutus on vielä suunnitelmassa. Story 17 kuvaa sen riippuvuuden, ja story 18 jatkaa storyn 17 jälkeen.

## Tarkistukset ja jatko

- Verrattiin suunnitelmaa nykyisiin huonesääntöihin, liikkumis- ja tallennuskoodiin sekä selaintestien kattavuuteen. PowerShellin `Test-Path` vahvisti molempien uusien storyjen dokumenttilinkit.
- Gitin HEAD oli `47bf759`. Työpuussa oli jo aiempia muutoksia, jotka jätettiin ennalleen. Tämän istunnon storyja ja lokeja ei ole commitoitu.
- Pelitestejä ja selainvarmennusta ei ajettu dokumentointivaiheessa. Toteutuksen käynnistyttyä yhteiset kohdevalikot ja korostukset sovitetaan storyn 17 ohjaukseen. Story 18:n jälkeen tarkistetaan kokonaisuus tuotantokoosteella, offline-tilassa ja Androidin pysty- ja vaakasuunnassa. Fyysinen laitekokeilu kirjataan omana varmennuksenaan.

## Harness-havainnot

- Gitin tavallinen `git status --short` pysähtyi omistajuusvirheeseen `detected dubious ownership`. Komentokohtainen `git -c safe.directory='<projektin polku>' status --short` mahdollisti lukutarkistuksen ilman pysyvää asetusta. Havainto koski tämän istunnon Windows-työtilaa.
- `docs/stories/` sisältää sekä `11-ellan-liikkuminen.md`- että `11-manuaalitestaus.md`-tiedoston. Kun storyjen riippuvuuksia kirjattiin, pelkkä numero 11 ei yksilöinyt lähdettä. Suorat tiedostolinkit täsmentävät, onko kyse toteutuksesta vai manuaalitestipohjasta.

[Istunnon käyttäjäpromptit](2026-12-23-huoneiden-toimintonavigaatio-prompts.md)
