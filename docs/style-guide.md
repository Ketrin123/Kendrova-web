# Dizajnový sprievodca

Táto referencia vychádza zo screenshotu webu cukrárne MŇAM. Používaj iba farby uvedené v palete nižšie.

## Vizuálny smer

Romantický vintage štýl cukrárne: výrazná typografia s historizujúcim nádychom, ružové a bordové plochy. Fotografie tort a čerešní sú hlavnou vizuálnou atrakciou. Celok pôsobí slávnostne, žensky a nostalgicky, no vďaka jednoduchému rozloženiu zostáva prehľadný.

## Farebná paleta

| Použitie | Farba | HEX |
| --- | --- | --- |
| Ružové plochy a akcenty | ružová | `#F5BABA` |
| Bordové plochy, text a obrysy | bordová | `#570301` |
| Hlavička a päta | teplá béžovoružová | `#EFE1DC` |
| Biele plochy a text na tmavom pozadí | biela | `#FFFFFF` |

Nepoužívaj ďalšie farby. Priehľadné okraje a prekrytia môžu byť vytvorené z uvedených farieb s priehľadnosťou.

## Typografia

Typografia kombinuje jemný redakčný serif s rukopisným akcentom a čistým bezpätkovým písmom. Hlavný nadpis je centrovaný a vysádzaný elegantným, kontrastným pätkovým písmom; krátky rukopisný akcent používaj striedmo, nie na dlhý text. Zachovaj jasnú hierarchiu a kontrast bordového textu na svetlom podklade.

Rozdelenie fontov:

- **Times New Roman** používaj na hlavný nadpis a výrazné nadpisy sekcií; zachová elegantný vintage charakter.
- **Caveat** používaj iba na krátke akcenty a prednadpisy, napríklad „Portfólio“ alebo „Ponúkame“. Nepoužívaj ho na odseky ani dôležité pokyny.
- **Montserrat** používaj na bežné texty, menšie nadpisy, navigáciu, pätu aj všetky tlačidlá. Výnimkou sú tri názvy ponuky na úvodnej stránke („Svadobné torty“, „Klasické vintage torty“, „Bento tortičky“), ktoré používajú Times New Roman kurzívou a bez tučného rezu. Jeho jednoduchý tvar pomáha čitateľnosti a odlišuje ovládacie prvky od dekoratívnych nadpisov.

Čitateľnosť a jednotnosť majú prednosť pred drobnými popiskami. Rovnaké úrovne nadpisov a bežné texty používajú rovnakú veľkosť na celej stránke; nemenia sa podľa sekcie ani zariadenia, s výnimkou uvedeného responzívneho zmenšenia.

| Prvok | Veľkosť |
| --- | --- |
| Bežný text, popisy a text v päte | 16 px, riadkovanie 1,5–1,65 |
| Navigácia a pomocné ovládacie texty | 14 px |
| Tlačidlá | 16 px; klikateľná plocha aspoň 44 × 44 px |
| Menší nadpis | 18 px |
| Nadpisy kategórií ponuky | 24 px, na mobile 22 px |
| Nadpisy sekcií | 28–32 px, jednotne pre všetky sekcie |
| Hlavný nadpis | 36–52 px, responzívne zmenšený na mobile, nikdy pod 28 px |
| Dekoratívny prednadpis | 22 px |

Text menší než 14 px nepoužívaj na obsah, ktorý treba čítať alebo ovládať. Fonty zadaj cez CSS `font-family` s lokálnymi systémovými náhradami (Times New Roman s pätkovou náhradou, kurzívny/ručný rez pre Caveat, bezpätkové písmo pre Montserrat). Nevyžaduj načítanie fontov z internetu; všetky texty musia zachovať slovenskú diakritiku aj pri použití náhradného písma.

## Tlačidlá a odkazy

Všetky hlavné akčné tlačidlá používajú jednotný tvar a typografiu: Montserrat 16 px, tučné písmo, výška aspoň 44 px a výrazne zaoblené konce. Tlačidlo pri hero sekcii a v sekcii ponuky majú šírku 220 px; ostatné hlavné tlačidlá majú šírku 260 px. Na úzkych obrazovkách sa šírka môže zmenšiť tak, aby tlačidlo ostalo vnútri displeja. Výplň tlačidiel používa iba ružovú alebo bordovú farbu. Pri prejdení kurzorom sa ružová a bordová výplň vzájomne vymenia a zobrazí sa tenký obrys opačnej farby: pri ružovej výplni bordový, pri bordovej výplni ružový. V základnom stave tlačidlá obrys nemajú. Text zostáva kontrastný: bordový na ružovom pozadí a ružový na bordovom. Ikonové ovládacie prvky, ako šípky galérie či vyhľadávanie, si ponechávajú vlastný kompaktný štýl, ale musia mať jasný stav pri prechode myšou a viditeľné zameranie. Navigačné odkazy používajú Montserrat a majú aspoň 14 px; aktuálna položka môže byť zvýraznená ružovou.

## Rozloženie a obrazový štýl

- Úzka horná navigácia: logotyp po ľavej strane, odkazy a malé vyhľadávanie po pravej.
- Úvodná sekcia má fotografiu torty cez celú plochu pod hlavičkou, s centrovaným dvojriadkovým nadpisom a výzvou na akciu nad fotografiou.
- Nasleduje plnošírka tmavobordová sekcia s fotografiou torty naľavo a textovým blokom napravo.
- Fotografie sú svetlé, detailné a zamerané na torty, ovocie, krém a dekorácie. Uprednostni prirodzený vzhľad pred filtrami alebo ilustráciami.

Na menších obrazovkách zachovaj poradie obsahu, zmenši nadpis a prelož dvojstĺpcovú sekciu do jedného stĺpca. Tlačidlo aj text musia zostať čitateľné a nesmú zakrývať dôležité časti fotografie.