# Dizajnový sprievodca

Táto referencia vychádza zo screenshotu webu cukrárne MŇAM. Uvedené farby sú približné odhady zo screenshotu; presné hodnoty ani pôvodné názvy písiem nie sú známe.

## Vizuálny smer

Romantický vintage štýl cukrárne: výrazná typografia s historizujúcim nádychom, jemné ružové pozadie, sýta čerešňová červená a tmavá bordová. Fotografie tort a čerešní sú hlavnou vizuálnou atrakciou. Celok pôsobí slávnostne, žensky a nostalgicky, no vďaka jednoduchému rozloženiu zostáva prehľadný.

## Farebná paleta

| Použitie | Odhad farby | Približný HEX |
| --- | --- | --- |
| Hlavné pozadie a svetlé plochy | svetlá púdrová ružová | `#F5DAD6` |
| Sekundárne ružové akcenty | jemná cukríková ružová | `#F3A5A5` |
| Veľká tmavá plocha a výrazný text | hlboká bordová | `#690500` |
| Odkazy a drobné zvýraznenia | tlmená malinová | `#D86B70` |
| Čerešne na fotografiách | sýta červená | `#F3211B` |
| Krémové detaily | teplá slonovinová | `#FFF8E9` |
| Bežný tmavý text | takmer čierna bordová | `#3B100E` |

Tmavú bordovú používaj ako dominantný kontrast k svetloružovým plochám. Sýtu červenú a krémovú nechaj najmä na fotografiách a malých akcentoch, aby stránka nepôsobila príliš krikľavo.

## Typografia

Typografia kombinuje jemný redakčný serif s rukopisným akcentom a čistým bezpätkovým písmom. Hlavný nadpis je centrovaný a vysádzaný elegantným, kontrastným pätkovým písmom; krátky rukopisný akcent používaj striedmo, nie na dlhý text. Zachovaj jasnú hierarchiu a kontrast bordového textu na svetlom podklade.

Rozdelenie fontov:

- **Playfair Display** používaj na hlavný nadpis a výrazné nadpisy sekcií; zachová elegantný vintage charakter.
- **Caveat** používaj iba na krátke akcenty a prednadpisy, napríklad „Portfólio“ alebo „Ponúkame“. Nepoužívaj ho na odseky ani dôležité pokyny.
- **Montserrat** používaj na bežné texty, menšie nadpisy, navigáciu, pätu aj všetky tlačidlá. Jeho jednoduchý tvar pomáha čitateľnosti a odlišuje ovládacie prvky od dekoratívnych nadpisov.

Čitateľnosť má prednosť pred drobnými popiskami. Odporúčaná typografická mierka:

| Prvok | Veľkosť |
| --- | --- |
| Bežný text a popisy | 16 px (1 rem), riadkovanie 1,5–1,65 |
| Sekundárny text, navigácia a päta | 14 px (0,875 rem) minimum |
| Tlačidlá a interaktívne prvky | 16 px; klikateľná plocha aspoň 44 × 44 px |
| Menší nadpis | 20–24 px |
| Nadpis sekcie | 28–36 px |
| Hlavný nadpis | 36–56 px, responzívne zmenšený na mobile, nikdy pod 28 px |

Text menší než 14 px nepoužívaj na obsah, ktorý treba čítať alebo ovládať. Fonty zadaj cez CSS `font-family` s lokálnymi systémovými náhradami (serif pre Playfair Display, kurzívny/ručný rez pre Caveat, bezpätkové písmo pre Montserrat). Nevyžaduj načítanie fontov z internetu; všetky texty musia zachovať slovenskú diakritiku aj pri použití náhradného písma.

## Tlačidlá a odkazy

Hlavné tlačidlo „Objednať“ je široké a horizontálne centrované. Má svetloružovú výplň, tmavý tenký obrys a výrazne zaoblené konce; text používa Montserrat s veľkosťou aspoň 16 px. Zachovaj jasný kontrast a klikateľnú plochu aspoň 44 × 44 px. Navigačné odkazy používajú Montserrat a majú aspoň 14 px; aktuálna položka môže byť zvýraznená ružovou.

## Rozloženie a obrazový štýl

- Úzka horná navigácia: logotyp po ľavej strane, odkazy a malé vyhľadávanie po pravej.
- Úvodná sekcia má fotografiu torty cez celú plochu pod hlavičkou, s centrovaným dvojriadkovým nadpisom a výzvou na akciu nad fotografiou.
- Nasleduje plnošírka tmavobordová sekcia s fotografiou torty naľavo a textovým blokom napravo.
- Fotografie sú svetlé, detailné a zamerané na torty, ovocie, krém a dekorácie. Uprednostni prirodzený vzhľad pred filtrami alebo ilustráciami.

Na menších obrazovkách zachovaj poradie obsahu, zmenši nadpis a prelož dvojstĺpcovú sekciu do jedného stĺpca. Tlačidlo aj text musia zostať čitateľné a nesmú zakrývať dôležité časti fotografie.