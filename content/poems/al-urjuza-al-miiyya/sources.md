# الأرجوزة الميئية في ذكر حال أشرف البرية

## Recording and extent

[Khalid al-Sharafi](https://www.youtube.com/watch?v=wRLvKliMkWk) performs **all 100 bayts / 200 halves** once. Keep original **19.35–783.38 s**, duration **764.03 s**, removing the spoken title and death-date introduction. The first word starts at original **19.89 s**; the final rhyme tail ends at **782.37 s**, leaving **0.54 / 1.01 s**. A plain **−6.1 dB** gain produces **−20 LUFS / −5.9 dBTP**, without compression, limiting, pitch or speed changes. Per-half rhyme tails were measured with 20 ms RMS windows at 10 ms hops and checked against the following word's onset.

The two printed halves of **68 are performed in reverse order**, matching the studio's card. The text retains printed bayt order, while the timeline plays **68.2 then 68.1**. No verse is omitted or repeated. The last bayt's final vowel is retained in full; the decoder's terminal h is not an extra word.

Direct playback was unavailable. Review used scanned printed texts, the recording's changing cards, two full transcriptions, 200 separately transcribed halves, 200 widened Audar clips, word comparisons and unconstrained phoneme traces. This is instrumental and textual verification, not a claimed human listening pass.

## Sources

1. Abd al-Razzaq al-Badr, *Sharh al-Urjuza al-mi'iyya fi dhikr hal ashraf al-bariyya*, **1431 AH**, complete matn **pp. 11–15**, commentary **pp. 16–104**, editorial introduction **pp. 7–10**. [PDF](https://islamcontent.com/storage/contents/59325/ar_syarh_urjuzah_alme3yah.pdf) · [Mirror](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf). Printed page numbers are one lower than PDF positions. All five matn pages and the entire commentary were read photographically; extracted OCR is garbled and was not used as authority. The introduction describes comparison of three manuscripts, using an Egyptian Ibn Tulun copy as base with Turkish and Damascus witnesses. We inspected this editor's apparatus, not those manuscripts themselves.
2. Sunna College / معهد السنة, series **22**, first version **1442 AH**, complete matn **pp. 2–6** (PDF pp. 3–7), [PDF](https://d1.islamhouse.com/data/ar/ih_books/single_010/ar-alarjouzah.pdf). All printed verse pages and notes were inspected. This is a second modern scholarly presentation of the same transmitted work, not a claim of wholly independent early attestation. Both witnesses have **100 bayts**; Badr supplies `abyat_in_full`.
3. Ahmad al-Wanis, *Sharh al-Urjuza al-mi'iyya*, first lesson, **p. 7**, [PDF](https://d-a-alwanis.com/storage/contents/dalil/ZKYTBAmc1AXCoGnyKB9Ig2qyeATCsx7bQPDLvMDC.pdf), discusses manuscript القديم versus printed القدير. This lesson supports the opening variant only; it is not cited as a complete second text.
4. Umm Mariya al-Athariyya, *Sharh al-Urjuza al-mi'iyya*, **p. 217**, [PDF](https://ommaria.com/book/download/94), independently checked for the interpretation of رافعه: removal of the harm, agreeing with Badr **p. 97**. The larger download was a locator/reference, not a claim that all its pages were collated.
5. Al-Zirikli, *Al-A'lam*, **IV, p. 313**, [biography](https://shamela.ws/book/12286/3904), with the continuation saved locally, supplies Ali ibn Ali ibn Muhammad ibn Abi al-Izz and **731–792 AH (1331–1390 CE)**. Badr's introduction also identifies his commentary on al-Tahawiyya. The new bilingual profile does not invent details of imprisonment or reinstatement.

Both complete matns are transcribed in `media/research/al-urjuza-al-miiyya` and collated with `scripts/collate.py`. A second photographic pass corrected working-copy omissions at Badr **68.2 غزو**, **73.1 بخلف** and the printed **100.2 أصحابه** before the final comparison. The reciter's cards are supporting performance witnesses, not independent critical editions.

## Metre and editorial choices

**Rajaz**, in separately rhyming couplets; consequently no single `rawiy` is assigned. The opening sadr divides الحَمْدُ لِلْ / لاهِلْقَدي / رِلْباري: **مستفعلن / مستفعلن / مستفعلْ**. The recorded 50.1 divides مِنْ بَعْدِ ذَلْ / عُشَيْرُ يا / إِخْواني: **مستفعلن / متفعلن / مستفعلْ**. These are phonetic scansion divisions, not written verse spellings. Poetic tanwin of the place-names at **39.1 طيبةٍ** and **81.1 مؤتةٍ** is retained; the latter is recovered by narrow Cohere, despite a hallucinated widened output.

The language layers explain the poem's adopted chronology without treating disputed dates as settled. In particular: Badr accepts the core Bahira account but questions additions (**pp. 29–30**); the ordering of the daughters is disputed (**p. 33**); the mission's month is debated (**pp. 38–39**); the nine years before Abu Talib's death receive differing chronological interpretations (**p. 44**); the qibla date and the order of the early expeditions are distinguished (**pp. 62–63**). Rayhana's status follows the poem's marriage account, while the alternative concubinage account is stated (**pp. 85, 88, 101**). At **83**, استقراره is the temporary stay at al-Ji'irrana (**p. 94**). At **87**, رافعه means removing the harm, not the mosque's builder (**p. 97**). At **98**, two fifths and a third plus a fifth are alternative durations of twelve and sixteen days (**p. 103**).

Principal performance variants are **1.1 القدير**, **12.1 وذاك بعد عامه الثاني عشر**, **19.1 ذاق**, **26.1 أربع**, **41.2 كملت**, **50.1 من بعد ذا العشير**, **61.1 فالخمر**, **69.1 قيل**, and **79.1 محرم** without the first article. All have exact paired cards. At 19.1 the word score supports singular ذاق by **6.15**, together with the full and widened transcriptions; the card and print have the plural. At 50.1 Badr's ذي العشير refers backwards to the first Badr expedition, while the performed ذا العشير and the Sunna College text introduce al-Ushayr as the following event. The translation follows the performed construction, and both explanations state the difference.

The two material sound limits remain explicit in both language layers: **74.2 الردية** retains the meaningful printed reading against an apparent w-like card/performance error, and **100.2 صحابه** follows the card where automated transcriptions cannot reliably settle the opening form or vowel length. The joined **20.2 أن دثر** and **44.2 هذي** are also qualified. The house checker prompts about **عام** at 19.2 and 28.1; its long alif deliberately has no preceding short-vowel mark under the house spelling rule.

## Final verification

Release **`baf7d90995c95e43`** matches the current Arabic, manifest, timeline and word alignment. All **200 narrow and 200 widened** PCM clips match their source master byte for byte. The revision reused all 400 identical audio crops; only the comparison text changed. There are **25 final flagged halves**, with **29 distinct halves** flagged across the initial and final passes. The table includes all 29, including the four cleared flags.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 2.1 | وَبَعْدُهَا كَسِيرَةَ الرَّسُولِ | وبعدها كثيرة الرسول منظور | Cohere joins وبعد هاك and then redivides سيرة. The widened reading and independent phones recover the imperative and the biography; retain the printed words. |
| 3.1 | مولده في عاشر الفضيلة | مولده في عاشر الفضيل ربي | The final syllable is lengthened in rhyme; Cohere writes an extra feminine ending. Both printed witnesses and the widened clip retain الفضيل, describing the month. |
| 4.1 | لكن ما المشهور ثاني عشره | لكن ما المشهور ثاني عشره في | A word-boundary split of لكنما into لكن ما. No performed word or timeline address is missing. |
| 7.2 | وَالْأَرْضِ وَالْأَرْضِ | بها لأهلها كما أرادت فبعثت | The narrow decoder loops an unrelated الأرض phrase. Widened Audar, the complete transcripts and independent /b...li...hliha...kama...aradat/ recover the actual half. |
| 8.1 | فبعد شهرين شقاق بطنه | فبعد شهرين انشقاق بطنه وقذف | Cohere drops the beginning of انشقاق. The full sources and wider clip identify the chest-opening episode; independent phones are noisy here and are not claimed as an exact recovery. |
| 20.2 | بنيان بيت الله لما اندثر | ضرب يانبيت الله لما أندثر | Both clips merge أن دثر as اندثر. The printed separation and studio card remain; connected pronunciation is ambiguous, disclosed in both cards. |
| 23.2 | وسورة اقرأول المنزل | وسرت قرأ أول المنزل ثم | Cohere joins اقرأ أول. The source text and widened reading preserve both words; the Quran reference is to the opening of al-Alaq. |
| 24.1 | ثم الوضوء والصلاة على مهجع | ثم الوضوء والصلاة علما جبريل | Cohere divides علّمه into علي مهجع. The widened clip and independent /...s...lat...l...ma.../ support the teaching construction with Gabriel as the following subject. |
| 37.2 | [21] من أهل طيبتا كما قد ذكرا | من أهل طيبته كما قد ذكر | Cohere writes طيبتا for connected Taybata. The place-name and its final case vowel are retained, supported by the independent trace and the next words. |
| 41.2 | عشر سنين كملت نحكيها | عشر سنين كملت نحكيها | Earlier flag cleared after كملت replaced كُمّلاً. Full and clipped transcripts, studio 339 s and the independent final t support the verb; equal-window scores are effectively tied and do not decide it. |
| 44.2 | ثم أتى من بعد في هذه السنة | منه ثم أتى من بعد في هذه السنة أقرضت | Both decoders normalise هذي to هذه. The printed text and studio card retain هذي; its word score leads by 4.68, while independent phones lack a clear extra h. Retain the printed short form with a qualified card. |
| 56.1 | وَقَيْنُ قَاعُ غَزُوْهُمْ فِي الْإِسْرِيمِ | وقيل قاع غزوهم في الإثريب | The narrow clip splits Qaynuqa and misdivides الإثر at the edge. Widened Audar and independent phones recover the tribal name and the following phrase. |
| 60.1 | 5] وزينبا ثم غزائل أحد | وزينب ثم غزا إلى أحد في شمس | Cohere merges غزا إلى. The same words are separately recovered by the widened clip and the two complete transcriptions. |
| 62.2 | بَنِ النَّظِيرِ فِي رَبِيعٍ أَوَّلاً | لا بن نضير في ربيع أولى | Cohere substitutes ظ for ض in al-Nadir. Widened Audar and the printed tribal name resolve the spelling; the phone decoder is less reliable on this emphatic consonant. |
| 65.1 | ثُمَّ بَنِي قُرَيْضَةٍ وَفِيهِمَا | ثم بني قريضة وفيهما خلفان | Cohere writes قريضة. Widened Audar and the unconstrained dental fricative support Qurayza, as in both editions; no distinct tribal name is implied. |
| 67.2 | ومولد السبت الرضا الحسيني | اللهم أعز الإسلام والمسلمين | Cohere substitutes السبت for السبط; widened Audar hallucinates an unrelated formula. Independent /s...i.../ followed by رضا الحسين, both full transcripts and the studio card recover the grandson construction. |
| 68.2 | الإفك في غزو بني المصطلق | الإفك في غزو بني المصطلق وكان | Earlier flag cleared after غزو replaced غزوة. Badr p. 14 and p. 83, the studio card, both decoders, phones and an 8.83-point score gap support غزو. The recording performs this half before 68.1; the plan preserves it. |
| 69.1 | وَدُومَةُ الْجَنْدَلِ قِيلَا وَحَصَىٰ الْعَـ | ودومة الجندل قيلا وحصل عقد | قيل is confirmed by the studio card, both decoders, phones and a 9.11-point score gap against printed قبل. The final حصل is recovered by the widened clip and phones; Cohere misdivides it with the following onset. |
| 70.2 | وَالْأَرْضِ اللَّهُ عَلَيْهِ وَالْأَرْضِ اللَّهُ عَلَيْهِ وَالْأَرْضِ | ثم بنوا لحيانا بدء السادسة وبعثت | Cohere loops an unrelated religious phrase. Audar and the independent trace recover Banu Lihyan and the start of the sixth year. |
| 71.1 | وَبَعْدَهُ اسْتِسْقَاؤُهُ وَذُوقَ رَدُّهُ | وبعده استسقاه وذوق رده | Cohere joins ذو قرد as ذوق رده. The full name and sequence are supported by the widened clip and independent phones. |
| 73.1 | وَفُرِضَ الْحَجُّ بِخُلْفٍ فَاسْمَعَهُ | وفرض الحج بخلف فاسمعه | Earlier flag cleared after بخلف replaced خلف. Badr p. 14 and p. 88 and the studio card print the b. The independent /b...x...f/ also supports it; the opposite 3.07-point score preference is not treated as decisive. |
| 74.2 | فِيهَا وَمُتْعَةٍ نِسَرَّوِيَّةٌ | من يهفيها ومتعة سروية | The printed الردية means bad or corrupt. The studio appears to show الروية and both decoders merge or distort the phrase; the score favours w by 5.26 but the independent consonant is unclear. The apparent performed/card error does not supply a convincing adjective in this context. Retain printed d, disclose the likely w-like reading and instrumental limit in both cards. |
| 77.2 | وَعَقْدُ مَيْمُونَ تَكَانَ الْآخِرَةَ | وأعد ميمون تكال آخره وقبله | Cohere merges Maymuna's final t with كان and feminises the closing rhyme. The widened clip and independent trace recover the proper name and the sequence. |
| 79.1 | وَالرُّسْلُ فِي مُحَرَّمِ الْمُحَرَّمِ | والرسل في محرم المحرم أرسل | Earlier flag cleared after removing the first article. Both full and clipped transcripts, the studio card, independent phones and a 9.52-point score gap support the shorter recorded wording; both printed texts have the first article. |
| 79.2 | وَالْأَرْضِ وَالْأَرْضِ أَرْسَلَهُمْ إِلَى الْمُلُوكِ فَاعْلَمِ | أرسلهم إلى الملوك فاعلمي وأوحينا | The narrow decoder prefixes a loop of الأرض. Widened Audar and the independent full phrase recover the envoys being sent to rulers; no such repeated words occur in the plan. |
| 82.1 | [2] وبعده قد أوردوا ما كان فيه | وبعده قد أوردوا مكان في يوم | Cohere supplies ه after the half-final في. The construction continues directly into يوم حنين at 82.2; the wider text and editions show that the preposition belongs at this half's close. |
| 89.1 | أَنْ لَا يَحُجَّ مُشْرِكٌ بَعْدُ وَلَا يَحْجَّ مُشْرِكٌ بَعْدُ | وأتم ألا يحج مشركون بعد ولا يطو | Cohere repeats يحج مشرك بعد. Widened Audar and the independent trace give one occurrence, with the contraction ألّا; no repeat is added. |
| 89.2 | [21] لا يطوف عارذا بأمر فعلا | لا يطوف عارذا بأمر فعلا | Cohere carries the preceding لا into the crop and joins عار ذا. Widened Audar and independent phones support the separate words and their normal syntax. |
| 100.2 | أصحابه وآله ومن تلاه | صحبه وآله ومن تلاه | The transcribers vary between أصحابه and صحبه and attach a final h to تلا. The studio has صحابه; candidate scores do not resolve vowel length, and the unconstrained first word is indistinct. Retain the card's صحابه with the printed أصحابه disclosed; تلا is the verb “followed”, with its complete prolonged vowel tail preserved. |

All 200 widened results were reviewed, including the outputs that did not trigger a narrow flag. Widened Audar hallucinates unrelated religious phrases at **14.2, 26.2, 29.2, 45.2, 60.2, 67.2, 81.1 and 93.1**; independent phoneme passes and the corresponding full/narrow transcriptions recover the intended text. At **62.1** it also adds an unrelated phrase around the year/campaign notice, which narrow Cohere preserves. Other widened errors include **10.2 ثمانيين**, **25.2 فأرمى**, **30.1 وهم** for وهن, the extra phrase at **46.2**, the altered **52.1** ending, repetition at **76.2**, **85.2 سعودية**, and invented closing formulae at **94.2 and 99.2**. None is silently promoted to a performed repeat or addition. The complete corresponding narrow clips and the written sequence resolve them; all actual recorded words keep non-empty alignment intervals.

The edge notices were checked against continuous transcriptions, the independent widened clips and the ordered word times. **3.2 في**, **30.2 وقد**, **37.1 من**, **69.2 و**, **82.2 في** and **89.2 لا** concern connected speech or adjacent-half onsets, not omitted lines. **18.1 والطاهر**, **33.1 جنه**, **61.1 عنها**, **62.1 بغداد**, **84.1 ماتت**, **89.1 ان** and **91.2 وما** are duplicated, misdivided or invented decoder edge text. The timeline already owns the actual words at their proper addresses; none is moved solely to satisfy an ASR edge warning. At **89.1–2** ألّا remains contracted and ولا leads into يطوف, explaining the decoders' alternate division. At **100.2** the acoustic tail extends beyond the aligner's last lexical token and is explicitly retained by the RMS audit.

## Equal-window comparisons

All candidates within a group use the same interval plus 0.30 s margins. Values are model scores, not probabilities. The comparisons cannot by themselves decide vowel length, and a missing phonetic segment can attract an artificial score advantage.

| Half | Edited interval (s) | Candidate | Score |
| --- | --- | --- | ---: |
| 19.1 | 140.94–141.36 | ذاقَ | -17.19 |
| 19.1 | 140.94–141.36 | ذاقوا | -23.34 |
| 41.2 | 318.58–319.24 | كَمُلَت | -17.17 |
| 41.2 | 318.58–319.24 | كُمَّلاً | -17.37 |
| 44.2 | 340.56–340.92 | هَذي | -17.76 |
| 44.2 | 340.56–340.92 | هَذِهِ | -22.44 |
| 68.2 | 513.32–513.78 | غَزوِ | -14.67 |
| 68.2 | 513.32–513.78 | غَزوَةِ | -23.50 |
| 69.1 | 521.72–522.52 | قيلَ | -15.46 |
| 69.1 | 521.72–522.52 | قَبلُ | -24.57 |
| 73.1 | 551.78–552.24 | خُلفٌ | -15.34 |
| 73.1 | 551.78–552.24 | بِخُلفٍ | -18.41 |
| 79.1 | 593.98–595.08 | مُحَرَّمِ | -16.60 |
| 79.1 | 593.98–595.08 | المُحَرَّمِ | -26.12 |
| 100.2 | 757.16–758.18 | صَحبِهِ | -21.38 |
| 100.2 | 757.16–758.18 | صِحابِهِ | -23.84 |
| 100.2 | 757.16–758.18 | أَصحابِهِ | -24.96 |
| 74.2 | 562.68–563.84 | الرَّوِيَّة | -24.84 |
| 74.2 | 562.68–563.84 | الرَّدِيَّة | -30.10 |

The edition contains **100 bilingual explanations, 200 translated halves and 196 exact paired word cards**. Publication is handled with the batch.

### Birth, family and the rebuilding of the Kaba, 1–21

The poet presents the tenth and twelfth as two accounts in 3–4. [Al-Badr, Sharh al-Urjuza, printed p. 11](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=12)

The second half of 19 makes Fatima the exception. The same page separates «أن دثر» at 20. [Al-Badr, Sharh al-Urjuza, printed p. 12](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=13)

### The mission, the pledges and the migration, 22–41

The Night Journey verse pairs the five prayers with the reward of fifty. The next group ends with the age on arrival. [Al-Badr, Sharh al-Urjuza, printed p. 12](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=13)

The arrival on Monday introduces the ten years in Medina. The complete span is the same in the two forms of the word at 41. [Al-Badr, Sharh al-Urjuza, printed p. 13](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=14)

### The first years in Medina, 42–67

Verse 42 dates the completion of the resident’s prayer to the first year. The demonstrative in 44 points back to that year. [Al-Badr, Sharh al-Urjuza, printed p. 13](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=14)

The pronoun in 65 refers back to the Confederates named in 64 as well as Banu Qurayza. [Al-Badr, Sharh al-Urjuza, printed p. 14](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=15)

### The final years and the length of the last illness, 87–100

At 98 the alternative durations refer to the last illness. The final blessing includes the companions. [Al-Badr, Sharh al-Urjuza, printed p. 15](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=16)

Al-Badr’s commentary on 87 takes the last word as removing the harm for which the mosque was built. [Al-Badr, Sharh al-Urjuza, printed p. 97](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=98)

### The fifth through eighth Medinan years, 68–86

The disagreement in 73 concerns the year when pilgrimage was prescribed. This page prints the adjective with dal at 74 and names the Negus as paying the dower at 75. [Al-Badr, Sharh al-Urjuza, printed p. 14](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=15)

Al-Badr derives the adjective at 74 from the root ر د أ. The recited form lightens its hamza. [Al-Badr, Sharh al-Urjuza, printed p. 89](https://d1.islamhouse.com/data/ar/ih_books/single4/ar_syarh_urjuzah_alme3yah.pdf#page=90)
