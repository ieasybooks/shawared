# تُعَيِّرُني أُمّي رِجالٌ وَلَن تَرى — المتلمس

## Recording and extent

- [Abd al-Rahman al-Sa’eed’s recording](https://www.youtube.com/watch?v=u9NgKxmolwM).
- Original clock: **52.93–202.66 s**. The leading silence and spoken account of Amr ibn Hind and Harith ibn al-Taw’am are excluded; the verse audio is continuous, with no internal edits or repetitions. The first aligned word begins at original53.45, after the measured introductory silence ends53.435. The retained ending includes the final rhyme and its trailing silence.
- **18 bayts / 36 performed halves**, app duration149.73s. The studio’s numbers reach17: both the lineage verse and the following tyrant verse are labelled8 (frames113s and120s). This is a numbering error, not a missing recited bayt.
- Mastering uses a plain −6.6dB gain, AAC96kbps mono. Before: −13.4LUFS /0dBTP; after: **−20LUFS /−5.8dBTP**. Source screening’s peak notice is preserved; gain does not repair any clipping already present in the source.
- `audio.json`, `edition.json`, word alignment, full transcriptions, source frames and acoustic comparisons are retained under `media/work/u9NgKxmolwM` and `media/research/tuayyiruni-ummi`.
- **No direct playback was available.** Review used photographed editions, studio text, two full transcriptions, both clipped backends, independent unconstrained phone traces and acoustic comparisons. Model agreement is not represented as listening.

## Textual witnesses

1. **Hasan Kamil al-Sayrafi, Dīwān shiʿr al-Mutalammis al-Dubaʿi**, transmission of al-Athram and Abu Ubayda from al-Asma’i, Institute of Arabic Manuscripts,1390AH/1970CE. Poem1, **pp14–40**, notes through41; occasion pp12–14. [Title leaf](https://archive.org/details/Mutalammis/page/n1/mode/1up); [opening, p14](https://archive.org/details/Mutalammis/page/n83/mode/1up); [ending, p40](https://archive.org/details/Mutalammis/page/n109/mode/1up). Every verse page and its commentary were inspected as images. It prints19 bayts, in a different order, and often records the performed alternatives in its apparatus.
2. **Muhammad Nabil Turayfi, al-Asmaʿiyyat**, Dar Sadir, second edition1425AH/2005CE, poem17, **pp243–246**, actual verse text244–246. [Imprint](https://archive.org/details/asmaiyyat/page/n3/mode/1up); [p244](https://archive.org/details/asmaiyyat/page/n243/mode/1up); [p245](https://archive.org/details/asmaiyyat/page/n244/mode/1up); [p246](https://archive.org/details/asmaiyyat/page/n245/mode/1up). This edition numbers19, adding a bracketed verse after no12. Its commentary makes its dependence on older Asma’iyyat editions, the diwan and Ibn al-Shajari explicit; it is a second editorial witness, not an independent ancient transmission.
3. **Egyptian Asmaʿiyyat**, ed.Ahmad Muhammad Shakir and Abd al-Salam Harun, poem92, **pp244–246**, digital comparison [Shamela6905/228–230](https://shamela.ws/book/6905/228). Its18-verse order matches the recording. This digital text supplements the photographs and does not substitute for them.
4. **Ibn al-Sid al-Batalyawsi, al-Iqtidab**, **III262**, [Shamela17681/775](https://shamela.ws/book/17681/775), supplies the occasion and explains the opening: honour comes from a person’s own conduct, not merely ancestors. The full poem commentary draws primarily on the photographed diwan and Turayfi’s notes. The names given to the elderly judge behind the staff proverb differ; the reader is not given one conjectural identity as a fact.
5. **Al-Zirikli, al-Aʿlam**, **II119**, [Shamela12286/1280](https://shamela.ws/book/12286/1280), supplies the poet’s names, affiliation, escape story and approximate death around569CE, fifty years before the Hijra. The optional exact death-year field is omitted because this is an estimate. The letter story is attributed to the source in both biographies.

The complete text files `sayrafi.txt`, `turayfi.txt` and `egyptian-digital.txt` are collated with `scripts/collate.py`; the output and photographed pages remain in the research directory. The printed witnesses were read rather than inferred from OCR.

### Verse map and omission

App1–18 correspond to al-Sayrafi **1,2,10,3,4,5,8,6,7,9,11,12,14,19,18,15,16,17**. They correspond to Turayfi **1–12,14–19** and the Egyptian18 consecutively.

Both photographed editions include the unperformed bayt **يداه أصابت هذه حتف هذه / فلم تجد الأخرى عليها مقدما** (al-Sayrafi13 p33; Turayfi’s bracketed13 p246). It is not silently inserted into the app or audio plan. `abyat_in_full=19` refers to the two photographed editions, while the introduction also states that the Egyptian recension has18.

## Metre, rhyme and division

Manual scansion confirms **tawil**, rawiy **mim**, with a final long a. The following are phonetic divisions, not alterations to the spelling:

- Opening sadr: **تُعَيِّـ / رُنِي أُمِّي / رِجَالُنْ / وَلَنْ تَرَى** = فعولُ / مفاعيلن / فعولن / مفاعلن.
- Opening ajuz: **أَخَا كَـ / رَمِنْ إِلْلَا / بِأَنْ يَـ / تَكَرْرَمَا** = فعولُ / مفاعيلن / فعولُ / مفاعلن.
- Middle bayt11 sadr: **وَمَا كُنْـ / تُ إِلْلَا مِثْـ / لَ قَاطِـ / عِ كَفْفِهِي** = فعولن / مفاعيلن / فعولُ / مفاعلن.
- Its ajuz: **بِكَفْفِنْ / لَهُو أُخْرَى / فَأَصْبَـ / حَ أَجْذَمَا** = فعولن / مفاعيلن / فعولُ / مفاعلن.
- The final feet **يُصَلْلَمَا**, **تَجَذْذَمَا**, **يُفَهْهَمَا** require the internal short vowel and doubled consonant. The initial draft’s ungeminated6.2 was corrected before sign-off. The phone trace at48.333–48.853 supports s-a-l-l-a; narrow Cohere independently writes «يُصَلَّما».
- Both simple **كَتَبتَهُ** and performed **كَتَّبتَهُ** at14.2 can fit tawil (qabḍ in the former). Metre alone does not decide the doubling.

## Editorial decisions and limits

- **1.1** «تُعَيِّرُني … وَلَن تَرى» follows both full ASRs, the card and narrow clips. The diwan’s main text has «يعيّرني … ولا أرى». The phrase score gap0.88 is indecisive; the independent phones recover w-a-l-a-n-t-a-r-a.
- **3.2** «لَها اِبنَما» is connected in speech; hamzat al-wasl is not pronounced after the preceding word. The merged transcript spelling does not make the mother masculine. Both editions and the full-recording context support the text.
- **4.1** «تُساطُ» with sin is supported by both ASRs and the card; al-Sayrafi’s main text has shin and records sin in its apparatus. Sin leads by2.77, useful support rather than decisive proof on its own.
- **4.2** «تَزايَلنَ» has feminine plural n referring to blood. Full ASRs sometimes write «تزايلنا». The scorer returns identical values for these spellings and «تزيّلن»; it cannot decide the length or gemination. The phone trace n-a at29.133–29.193 is followed by h at29.333, while the print and card support the feminine plural.
- **5.1** «أَمُنتَفِلاً» leads «منتقلاً» by6.22 and «منتفياً» by5.15; the phone sequence m-u-n-t-a-f-i-l also supports f. «من نصر بهثة» follows the recording and Asma’iyyat against the diwan’s main «من آل بهثة».
- **6.2** «يُصَلَّما» is supported by syntax, metre and independent phones, while the score gap0.07 against the ungeminated form is not evidence. The first full Cohere transcript’s «يسلما» and widened Audar’s unrelated religious sentence are documented model failures; narrow Cohere, full Audar and the source card recover the nose-cutting image.
- **7.2** «لِيَعلَما» is active “so that he learns”; it leads the passive «ليُعلما» by5.09. The preceding «عُلِّم» is passive “is taught”. The two verbs are not translated as the same voice.
- **8.2** «يقتنون المزنما» is supported by the full recordings and narrow Cohere. One widened clip gives «يقتلون»; the repeated n in the text has acoustic support and the critical commentary explicitly explains possession of fine camels. Al-Sayrafi pp22–23 distinguishes the prized ear-marked camel from «الزنيم», an attached outsider.
- **12.2** «تَبينا» has a dual subject, the hands. The two candidates score identically; the decision comes from syntax and both printed witnesses, with the clipped speech compatible. The commentary treats «استقاد» as seeking retaliation, explaining why the man can then refrain rather than absurdly recover already-severed hands.
- **14.1** «البِلى» is wear/decay. Both clips wrongly append d and write «البلاد», blending the following t of «تفرى» across the boundary. Both photographed verses, the explicit wear/leather commentary and the studio card establish the reading; the preceding full transcripts have البلى/البلا. No extra d is introduced into the metre.
- **14.2** «كَتَّبتَهُ» follows the studio’s166s card and the unconstrained t events at113.012 and113.192, without a vowel between them. Both inspected printed texts vowel the simple «كَتَبتَهُ»; the card tells the reader this. The root means sewing leather (al-Sayrafi p41; also Ibn Abbad, al-Muhit VI228, [Shamela83/2603](https://shamela.ws/book/83/2603)), not writing. The ordinary scorer collapses these candidates and gives the same score, so it is not cited as deciding gemination.
- **15.2** «تَجَذَّما», with the shortened doubled-initial-ta form, is recovered by narrow Cohere, fits the last foot and leads «تُجَذَّما» by5.66. The sense is the rope’s strands breaking. The lexical meaning «تجذم: تقطع» is also explicit in al-Muʿjam al-Wasit I113, [Shamela7028/113](https://shamela.ws/book/7028/113).
- **16.1** «وَقَد» is supported by the printed text, studio card and full/widened Audar; both full/narrow Cohere give «فقد». Wa leads by3.39. The phone trace fails to resolve the brief initial connective independently: **the remaining uncertainty is disclosed in both word layers**.
- **16.2** final **«أُحرِزتُ»** follows the photographed studio182s card, u-h-r-i-z-t-u phones129.433–130.113 and a3.48 lead over active «أَحرَزتُ». The initial draft’s active vowel was corrected. The performed «زعيماً» and «أحرزت» differ from the diwan’s «زنيماً» and «أجررت», with both alternatives explained. Translation keeps “leader” in the second half, where it belongs.
- **17.2** «يُفَهَّما» agrees with Asma’iyyat, the narrow vocalised transcript and metre. The score lead0.73 over «يفهما» is weak; the phone recogniser also reduces the cluster. The two printed recensions have different clauses here, and the recording follows Asma’iyyat.
- **18.1** the name «عُصم» is explained in al-Sayrafi p39 and Turayfi p246. «دائباً» follows both full ASRs and the clips despite an indecisive0.51 scoring preference for the diwan’s «دانياً». It means persevering, not simply near.
- **18.2** «تعذلني» is recovered by both full ASRs and widened Audar, while narrow Cohere writes d. The scorer’s known dental blind spot is not used to settle dh/d. «فبئسما» may be separated by ASR without a spoken change.

## Timing and release verification

Release **`50f5060d116efe91d2d2221e0b7a11ef92232d1a9920bed5baf9ae5c62983789`**. The plan, Arabic, alignment, recitation and verifier snapshots are stored together. Both full backends cover the complete poem and introduction. Every half has narrow Cohere and widened Audar, including the unflagged halves.

The five corrected starts use independent phone events rather than swallowing the preceding rhyme:1.2=4.14,3.2=19.96,5.1=32.74,5.2=36.46,6.1=41.10s on the app clock. The timeline retains the rhyme tails to the first60ms below−40dBFS, with20ms windows and10ms hops, bounded before the next onset. Eight narrow and eight widened PCM clips changed after the final text/timing pass and were retranscribed; the other28 in each set were byte-identical and reused.

Final automatic flags: **1.2, 14.1, 16.1, 18.2, 3.2, 6.1**. The initial «أين ما» at5.2 and invented «كانوا يعرضون» at6.1 were cleared by the refreshed timings; the earlier erroneous «جاءب» at3.2 changed to the correct opening after recutting. Four edge observations remain:2.2 begins with invented «قل» (absent from widened/full text);12.1 includes a sliver of following «له»;15.1 includes following «فـ»;16.1 appends distorted «زوف» from following «زعيماً». Their source intervals and adjacent cue starts are preserved; these are not added words or omitted halves.

### Every-half comparison

These are the actual final outputs, including failures. Extra words at a widened edge are not part of the edited half. Audar produces unrelated sentences at6.2,10.2,11.2 and16.2; those are checked against the other backend, both complete transcriptions, word alignment and printed/video witnesses rather than accepted as alternative verse.

| Half | App interval (s) | Narrow Cohere | Widened Audar | Editorial decision |
|---|---:|---|---|---|
| 1.1 | 0.52–4.12 | تعيرني أمي رجال ولن ترى | تعيرني أمي رجال ولن ترى أخاك | Keep performed feminine verb and ولن ترى; both full models and phone sequence agree. |
| 1.2 | 4.14–7.82 | وَأَخَاكَ رَمِنْ إِلَّا بِأَنْ يَتَكَرَّمَا | لا أخاكر من إلا بأن يتكرم | Joined أخا كرم is missegmented in both clips. Both full ASRs, the independent a-x-a k-a-r-a-m-i-n sequence and both editions identify the phrase; no added initial و. |
| 2.1 | 8.10–11.78 | وَمَنْ يَكُ ذَا عِرْضٍ كَرِيمٍ فَلَمْ يَصُنْ | ومن يكذب عرض كريم فلم يصن له | Cohere matches; Audar joins يك ذا into يكذب. Preserve the two words. |
| 2.2 | 11.80–15.82 | (قَلْ لَهُ حَسَبًا كَانَ اللَّئِيمَ الْمُذَمَّمَّا) | له حسب كان اللئيم المذمما | Initial قل is unsupported; widened and full text recover له حسبا. Cue begins at the aligned l. |
| 3.1 | 16.12–19.94 | وَهَلْ لِيَ أُمٌّ غَيْرُهَا إِنْ تَرَكْتُهَا | وهل لي أم غيرها إن تركتها أبا الله | Text matches; widened ending spills into أبى الله. |
| 3.2 | 19.96–24.08 | [21] أَبَا اللَّهُ إِلَّا أَنْ أَكُونَ لَهَبْنَمَا | لا أبلى الله إلا أن أكون له بنما | Keep feminine لها and ابنما; ordinary connected speech accounts for the fusion. Independent phones and editions agree. |
| 4.1 | 24.32–28.28 | أَحَارِثُ إِنَّا لَوْ تُسَاطُ دِمَاؤُنَا | أحارث إنا لو تساط دمائنا تزاح | Keep sin; widened ending includes the next word’s onset. |
| 4.2 | 28.30–32.46 | (1) تزايلن حتى لا يمس دم دما | ما تزايلن حتى لا يمس دم دما | Keep feminine plural تزايلن; no first-person plural نا. See duration limitation above. |
| 5.1 | 32.74–36.44 | (أَمُنْتَفِلاً مِّن نَّصْرِ بُهْثَةَ خِلْتَنِيَاً) | أمنتفلا من نصر بهتة خلتني ألا | Keep منتفلا and بهثة; widened بهتة is dental confusion. Full forms, phones and scored f support the text. |
| 5.2 | 36.46–40.87 | أَلاَ إِنَّنِي مِنْهُمْ وَإِنْ كُنْتُ أَيْنَمَا | ألا إنني منهم وإن كنت أينما | Both refreshed clips recover أينما; initial split-word flag cleared. |
| 6.1 | 41.10–44.86 | عَلَا إِنَّنِي مِنْهُمْ وَعِرْضِيَ عِرْضُهُمْ | ألا إنني منهم وعرضي عرضهم كذب | Cohere علا is a spelling error for ألا; widened, full text and independent initial a-l-a agree. Its earlier added sentence disappeared. |
| 6.2 | 44.88–49.49 | [21] كَذِي الْأَنْفِ يَحْمِي أَنْفَهُ أَنْ يُصَلَّمَا | ومن يحب أنفسه يحب الله ويخشى ربه | Cohere and phones recover the text; Audar invents unrelated prose. Gemination is required and independently supported. |
| 7.1 | 49.82–53.66 | لِذِي الحِلْمِ قَبْلَ الْيَوْمِ مَا تُقْرَعُ الْعَصَا | لذي الحلم قبل اليوم ما تقرع العصا وما | Text recovered; widened وما begins the next half. |
| 7.2 | 53.68–57.96 | وَمَا عُلِّمَ الْإِنْسَانُ إِلَّا لِيَعْلَمَ | وما علم الإنسان إلا ليعلمه | Keep taught/learn voice contrast; five-point comparison supports active learn. |
| 8.1 | 58.18–62.10 | فَإِنَّ نِصَابِي إِنْ سَأَلْتَ وَمَنْصِبِي | فإن نصابي إن سألت ومنصبي من النعم | Text recovered; widened ending is an attempted continuation into من الناس. |
| 8.2 | 62.12–66.55 | [21] من الناس قوم يقتنون المزنما | في من الناس قوم يقتلون المزنما | Cohere and both full transcripts support يقتنون; reject widened يقتلون. Camel sense supported by printed commentary. |
| 9.1 | 66.82–70.22 | وَكُنَّا إِذَا الْجَبَّارُ صَعَّرَ خَدَّهُ | وكنا إذا الجبار صعر خده | Both clips agree. |
| 9.2 | 70.24–74.72 | [21] أقمنا له من ميله فتقوما | أقمنا له من ميله فتقوم فلما | Both recover the verse; widened فلما is an inaccurate attempt at the next onset. |
| 10.1 | 74.92–78.86 | فَلَوْ غَيْرُ أَخْوَالِي أَرَادُوا نَقِيصَتِي | فلو غير أخوالي أرادوا نقيصتي جعل | Both recover the verse; widened جعل spills into the next half. |
| 10.2 | 78.88–83.15 | (1) جعلت لهم فوق العرانين ميسما | اللهم إني أعوذ بك من شرور أنفسنا | Cohere and both full ASRs recover جعلت ... ميسما; widened Audar hallucinates a prayer. Both photographed editions and studio support the verse. |
| 11.1 | 83.42–87.08 | وَمَا كُنْتُ إِلَّا مِثْلَ قَاطِعِ كَفِّهِ | وما كنت إلا مثل قاطع كفه بكفه | Both recover the text; widened بكفه begins a premature next-half continuation. |
| 11.2 | 87.10–91.12 | بكف له أخرى فأصبح أجذما | فمن أصابه الكف أصابه الله بالكف الآخر | Cohere and full ASRs match the two-hand image; widened Audar invents a sentence about God. Keep the attested verse. |
| 12.1 | 91.32–95.26 | فَلَمَّا اسْتَقَادَ الْكَفَّ بِالْكَفِّ لَمْ يَجِدْ لَهُ | فلما استقى الكف بالكف لم يجد له | Both recover الكف بالكف; Audar truncates استقاد and both include following له at the edge. No missing verse. |
| 12.2 | 95.28–99.41 | [21] له دركا في أن تبين فأحجما | فأوجد له دركا في أن تبين فأحجما | Keep dual تبينا from both editions and syntax; ASR spelling omits its final alif. |
| 13.1 | 99.62–103.24 | فأطرق إطراق الشجاع ولو يرى | فأطرق إطراء الشجاع ولو يرى مساه | Cohere matches; widened shortens إطراق and reaches مساغا. |
| 13.2 | 103.26–107.35 | مساغا لنابيه الشجاع لصمما | قام ساغا لنبه الشجاع لصمما | Cohere and full ASRs recover مساغا لنابيه; widened misdivides it. Keep both fangs as printed. |
| 14.1 | 107.60–111.42 | إذا ما أديم القوم أنهجه البلاد | إذا ما أديم القوم أنهجه البلاد فر | Both clips blend the next t into البلاد. Full context, source card and two photographed texts establish البلى. |
| 14.2 | 111.44–115.67 | تفرَّى ولو كتبته وتخرَّمَا | لا تفر ولو كتبته وتخرما إذا | Both recover the words; doubled t follows the card and independent phones, with printed simple form disclosed. |
| 15.1 | 115.94–119.70 | إذا لم يزل حبل القرينين يلتوي فـ | إذا لم يزل حبل القرينين يلتو فلابد | Both recover the verse; following فلا بد appears at the edge. |
| 15.2 | 119.72–123.95 | فَلَا بُدَّ يَوْمًا لِلْقُوَىٰ أَنْ تَجَذَّمَا | فلا بد يوما للقوى أن تجذب | Cohere recovers تجذما; widened final b is a decoding error. Foot, phone structure and clear vowel comparison support the text. |
| 16.1 | 124.18–127.96 | فَقَدْ كُنْتُ أَرْجُو أَنْ أَكُونَ لِخَلْفِكُمْ زُوْفٌ | وقد كنت أرجو أن أكون لخلفكم زعيما | Retain وقد with qualified connective uncertainty; widened زعيما belongs to the next half, Cohere distorts it as زوف. |
| 16.2 | 127.98–132.04 | زعيما فما احرزت ان اتكلما | ثم أخذني الله في قبره وجعلني أتكلم | Cohere and full text recover the words; widened Audar invents unrelated prose. Studio and phones establish passive أحرزت. |
| 17.1 | 132.32–136.44 | لِأُورِثَ بَعْدِي سُنَّةً يُهْتَدَى بِهَا | لأورث بعدي سنة يهتدى بها وأجر | Both recover the verse; widened وأجر begins a distorted next-half continuation. |
| 17.2 | 136.46–140.66 | وَأَجْلُوَ عَن ذِي شُبْهَةٍ أَنْ يُفَهَّمَا | وأجل وعن ذي شبهة أن يفهم | Keep يفهّما from print, narrow vocalisation and metre; score and phones alone do not settle the doubled consonant. |
| 18.1 | 140.92–144.72 | أرى عصما في نصر بهثة دائبا | أراعوا صما في نصر بهتة دائبا وتعزبا | Cohere and full ASRs identify Usam and دائبا; widened splits the name. Its score against دانيا is indecisive. |
| 18.2 | 144.74–149.08 | وَتَعْدُلُنِي فِي نَصْرِ زَيْدٍ فَبِئْسَ مَا | وتعذلني في نصر زيد فبئسما | Both full ASRs and widened Audar support ذ; narrow d and the separated بئس ما are documented decoding differences. |

### Scored comparisons

All use the same app audio and fixed word/phrase windows; log scores are comparative, not probabilities. Candidates whose romanisation collapses to the same sequence are explicitly non-evidence for vowel length or gemination.

| Address | Window (s) | Candidates and scores |
|---|---:|---|
| 1.1 | 2.76–3.72 | «وَلَن تَرى» -13.64; «وَلا أَرى» -14.52 |
| 4.1 | 25.98–26.66 | «تُساطُ» -13.93; «تُشاطُ» -16.70 |
| 4.2 | 28.30–29.22 | «تَزايَلنَ» -15.27; «تَزايَلنا» -15.27; «تَزَيَّلنَ» -15.27 |
| 5.1 | 32.12–33.68 | «أَمُنتَفِلاً» -10.26; «أَمُنتَفِياً» -15.41; «أَمُنتَقِلاً» -16.48 |
| 6.2 | 48.04–49.49 | «يُصلَما» -11.41; «يُصَلَّما» -11.48; «يَسلَما» -12.59; «يُكشَما» -22.83 |
| 7.2 | 56.70–57.96 | «لِيَعلَما» -15.31; «لِيُعلَما» -20.40; «لِيُعَلَّما» -20.78; «لِيُعلِما» -24.80 |
| 8.2 | 63.88–64.98 | «يَقتَنونَ» -22.83; «يَفتَنونَ» -26.81 |
| 12.2 | 97.22–97.94 | «تَبينا» -14.92; «تَبينَ» -14.92 |
| 14.2 | 112.80–113.84 | «كَتَّبتَهُ» -17.37; «كَتَبتَهُ» -17.37 |
| 15.2 | 122.62–123.95 | «تَجَذَّما» -16.13; «تُجَذَّما» -21.79; «تُجذَما» -22.04 |
| 16.1 | 124.18–124.50 | «وَقَد» -11.46; «فَقَد» -14.85 |
| 16.2 | 129.42–130.14 | «أُحرِزتُ» -20.35; «أَحرَزتَ» -23.31; «أَحرَزتُ» -23.83; «أَحرَزتِ» -25.95; «أَجرَرتَ» -27.28; «أَجرَرتُ» -27.81 |
| 17.2 | 139.30–140.66 | «يُفَهَّما» -13.30; «يَفهَما» -14.03; «يُفهِما» -17.38; «تَوَهَّما» -21.78 |
| 18.1 | 143.56–144.72 | «دانِياً» -21.96; «دائِباً» -22.47 |

## Coverage

18 individual Arabic explanations,18 English explanations and36 half-by-half translations;53 paired lexical cards with exact live spans. Scoped house-style and content checks pass, apart from the expected pending-upload warning. The release audit checks every aligned word, the plan and all36 narrow and36 widened clips against the master PCM.

## Bilingual editorial review

Ibn al-Sid’s Iqtidab, III, p. 262, relates «فسأل عمرو بن هند الحارث اليشكري … فادعاه» and explains the opening as «شرف الإنسان بنفسه». Turayfi’s Asma’iyyat p. 244 gives «يعرف هذا من هذا» for the mingled blood and «أينما كنت» for the end of 5. P. 245 records the staff as a reminder and several proposed names for the judge. At 11 it identifies the loss when a man attacks his own kin. P. 246 glosses the stitching «الكتب الخرز», the strands as «القوى جمع قُوّة», and contrasts «زعيماً» with the Diwan’s «زنيماً». The opening connective at 16 retains its genuine uncertainty. The scope and printed order are recorded in the collation above. [p. 244](https://archive.org/details/asmaiyyat/page/n243/mode/1up) · [p. 245](https://archive.org/details/asmaiyyat/page/n244/mode/1up) · [p. 246](https://archive.org/details/asmaiyyat/page/n245/mode/1up) · [Iqtidab, III, p. 262](https://shamela.ws/book/17681/775) · [Sayrafi, p. 40](https://archive.org/details/Mutalammis/page/n109/mode/1up)
