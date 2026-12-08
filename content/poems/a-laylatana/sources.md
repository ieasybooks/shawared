# أليلتنا بذي حسم أنيري

## Recording and extent

Abd al-Rahman al-Saeed, [recording](https://www.youtube.com/watch?v=YFzjMEqeW6U), published by موقع الشنكبوتية on **14 June 2013**. Source duration **127.454 s**, SHA-256 `0ef51bdd330130eb3fb039aafd447a21ba6e635bff5f7266224e516b7de581c4`; the approved source bytes were checked before reusing the full Cohere transcript, with a separate fresh full Audar pass.

Keep **24.95–112.50 original seconds**: remove the spoken introduction and the closing studio material, with no internal cut. Export **87.55 s**, gain **−1 dB**, **−20.1 LUFS / −5.8 dBTP**. App timeline **0.52–86.34 s**, eighteen half occurrences, no repetition.

The recording contains **all nine bayts of selection 53 in the Asma'iyyat**. The `abyat_in_full: 9` count refers to that anthology selection, not the whole surviving ode. Both reader introductions explicitly explain the longer version in the collected diwan. Harb's printing numbers 1–37 but skips 32: thirty-six actual bayts on the inspected pages. The performed order maps to Harb 1, 2, 7, 8, 9, 12, absent, 33, 30. The missing الوخوم bayt is independently present in the Asma'iyyat and Dayf.

## Written sources and collation

1. **Al-Asma'iyyat**, edited and explained by **Ahmad Muhammad Shakir and Abd al-Salam Harun**, **Dar al-Ma'arif, Egypt, third edition**, selection **53**, printed **154–155**, [first page](https://archive.org/details/Alasmaeyat/page/n151/mode/1up), [second page](https://archive.org/details/Alasmaeyat/page/n152/mode/1up). The title leaf at [n0](https://archive.org/details/Alasmaeyat/page/n0/mode/1up) confirms the editors, publisher and edition. No year is assigned from this undated leaf. The separate margin numbers 173–174 refer to a different pagination. The scan, rather than the imperfect [Shamela transcription](https://shamela.ws/book/6905/140), settles passive يُبكى, the two-damma حُسُم, and the grammar of فَيُخبَرَ. The next page begins selection 54. These two pages and their notes provide the main text and commentary.
2. **Talal Harb, Diwan Muhalhil ibn Rabi'a**, **al-Dar al-Alamiyya**, poem **13**, **pp. 38–42**, [scanned volume](https://archive.org/details/ar107diwan38). The longer recension and its notes were inspected. Our local `harb-selected.txt` contains only the eight corresponding bayts, explicitly labelled and mapped to their printed numbers; it is not a transcription of the entire longer text. Differences include أبكي at 2, فيعلم at 3, وإني at 5, غداة كأننا / بجنب at 8, and من بحجر / تقرع at 9. The Asma'iyyat sequence and the recorded words are followed. Harb's heading labels the metre الطويل incorrectly; the actual scan is wafir.
3. **Shawqi Dayf, Tarikh al-adab al-Arabi, I, p. 367**, [electronic text](https://shamela.ws/book/11996/363). It quotes our last five bayts and explains the sites, vultures, two millstones and swords. It explicitly cites the Asma'iyyat and al-Aghani; it is supporting scholarship, not an independent manuscript witness. Its وإني and يقرع differ from this recording.

The independent Asma'iyyat transcription and corresponding Harb passages were collated with `scripts/collate.py`. Studio cards at original 52, 79, 89 and 109 s were inspected at 720p. They support passive فيخبر, القشعمان, feminine-plural يدافعن, and يقدع with d. The sharh follows the Asma'iyyat explanations: زير repeats Kulayb's taunt; the conditional in 3 reaches its answer in 4; 8 admits injury to both related sides; 9 is deliberate hyperbole. The two warriors behind الشعثمين are not assigned a disputed genealogy in the reader.

## Acoustic and grammatical decisions

Direct playback was unavailable. Full and narrow Cohere, independent full and widened Audar, aligned words, unconstrained phone decoding, same-word-count fits, printed pages and studio cards were compared.

- **2.2 يُبكى**: passive fit −10.27 versus active −12.19. The print and phones favour the passive. A happy person's short night can also cause tears when it ends.
- **3.2 فَيُخبَرَ**: passive −19.81 versus active −23.85. The Asma'iyyat note explains the subjunctive after the wish-like لو; the subject learns what sort of زير his brother has become.
- **6.1 هَمّامَ**: accusative −11.91, genitive −14.25, nominative −16.03; an object of تركنا. Conventional بنَ between two names intentionally lacks an initial alif and is the sole house-check notice.
- **6.2 القَشعَمانِ**: kasra on the dual ending −27.84, fatha −30.02, damma −30.41. The nominative dual forms a circumstantial nominal clause عليه القشعمان; its final n takes kasra. The commentary reads the dual collectively.
- **7.2 يدافعن**: the feminine plural is printed and on the card. Narrow Cohere preserves it; wider Audar divides its connected sounds incorrectly. Translation gives the exposed enemy throats without inventing women absent from the context.
- **9.2 يُقدَعُ**: d −18.27 versus r −23.49, a 5.22 lead. Both narrow and wide outputs, the Asma'iyyat and studio card support d. Both lexical notes disclose the other editions' يقرع.
- **Metre:** wafir, rawiy ر. Opening أليلتنا / بذيحسمٍ / أنيري scans **⏑ – ⏑ ⏑ – / ⏑ – ⏑ ⏑ – / ⏑ – –**. At 5.1 فإنيقد / تركتبوا / رداتن scans **⏑ – – – / ⏑ – ⏑ ⏑ – / ⏑ – –**, with the regular contracted first foot.

## Final verification

Release `2293e01045c89cd93acc6c96d6e030a722813afc7041ccff119c43ba901afd39`. **18 narrow clips, zero differences**; eight additional widened checks. Every clip was compared byte for byte with the export PCM.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 1.1 | [21] أَلَيْلَتَنَا بِذِي حُسُمٍ أَنِيرٍ | الليلة ناب ذي حسم أنير | Extra opening check. Narrow recovers the complete opening. Widened joins أليلتنا incorrectly and shortens أنيري; the card and print support the retained text. بذي has low .196 confidence but occupies its expected window. |
| 2.2 | فَقَدِي بَكَا مِنَ اللَّيْلِ الْقَصِيرِ | فقد يبكى من الليل القصير | Extra passive check; both clipped outputs preserve the phrase, with the vowel decided from print, fit and phones. |
| 3.1 | فَلَوْ نُبِشَ الْمَقَابِرُ عَنْ كُلَيْبٍ | فلونبش المقابر عن كلاب | Extra passive and name check. Widened substitutes كلاب for كليب; narrow and both printed sources preserve Kulayb. |
| 3.2 | فيخبر بالذنائب أي يزير | فيخبر بالذنائب أي يزير | Extra passive check; widened separates the final أي زير incorrectly. Print, studio card and phones support the retained clause. |
| 6.1 | وَهَمَّامَ بْنَ مُرَّةَ قَدْ تَرَكْنَا | وهما مابن مرت قد تركنا | Extra name and case check. Widened joins همام بن; narrow and the independent phones preserve Hammam and the accusative ending. |
| 6.2 | (عَلَيْهِ الْقَشْعَمَانِ مِنَ النُّسُورِ) | ما عليه القشع من النسور | Extra dual check. Widened loses part of القشعمان and prefixes preceding material. Narrow, card, print and phone sequence q-a-sh-a-m-aa-n-i support the dual. |
| 7.2 | (يُدَافِعْنَا الْأَسِنَّةَ بِالنُّحُورِ) | من يدافع عن السنة بالنحور | Extra inflection check. Widened يدافع عن السنة misdivides يدافعن الأسنة; narrow, studio card and Asma’iyyat agree. |
| 9.2 | صليل البيض يقدع بالذكور | من صليل البيض يقدع بالذكور | Extra consonant check. Both clipped outputs retain يقدع; the wider prefix is the preceding حجر tail. |

Nine individual explanations in each language, eighteen English half-translations and **28 paired exact-span word notes** were checked. Content, card-span, alignment and typesetting checks pass; the two rendered proofs were inspected without wraps or collisions. Notices concern conventional بنَ and the audio upload pending the batch export. Local research, collation, cards and acoustic evidence remain under `media/research/a-laylatana/` and `media/work/YFzjMEqeW6U/`.

## Editorial reading, verses 1–9

Shakir and Harun quote al-Qali’s account of the taunt «إنما أنت زير نساء» and supply the missing «أنا» in 3. Kulayb is the one who would hear. Al-Muhalhil answers to his old name, and the conditional finds its answer in «لقرّ» in 4. The first note glosses «أنيري» as «أسفري عن صبحك». On the short night the editors cite «فقد أبكى على السرور، لأنها قصيرة». Their citation of a thirty-verse recension also distinguishes the anthology selection from the longer ode. [Al-Asma'iyyat, no. 53, p. 154](https://archive.org/details/Alasmaeyat/page/n151/mode/1up)

Verse 5 has «تركتُ» and 6 has «تركنا». The gloss on the saffron in the perfume and the collective sense of «القشعمان» both stand on the same page. On al-Sha'thamayn the editors report al-Qali’s place-name and al-Bakri’s two men. In 9 the note gives «يقدع، بالدال: أي يضرب». Dayf identifies the struck objects as helmets and explains that turning the millstones in 8 wears down each of them. [Al-Asma'iyyat, p. 155](https://archive.org/details/Alasmaeyat/page/n152/mode/1up) · [Dayf, I, p. 367, notes 5–6](https://shamela.ws/book/11996/363)
