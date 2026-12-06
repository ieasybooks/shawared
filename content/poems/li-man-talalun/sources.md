# لمن طلل أسائله — أبو العتاهية

## Recording and extent

[Osama al-Waaedh, credited repost on al-Harith’s channel](https://www.youtube.com/watch?v=MXXNXcYIZfs), uploaded **10 June 2023**. Original **202.048 s**, source SHA-256 `cb22cf7d51024ea456a2ba40b7caa4bd0f0f2f5db9ad6df4a06562a30f433238`. The approved screening source was copied only after a byte-hash comparison. It has some original saturation; lowering gain does not restore information already clipped.

Keep original **3.00–199.37 s**. App duration **196.370 s**; plain gain **−7.7 dB**, export **−20.1 LUFS / −7.5 dBTP**. Only leading/trailing silence is removed. All **39 bayts** are continuous in printed order; the closing bayt is performed twice, giving **80 half occurrences** and **255 aligned tokens**. No narration or internal bayts are omitted.

Final signature **`8ecd465a1a931eee8ea95a4591bfa92634a6540ed326ba30c76da45f6248cbdc`**. The working manifest, source transcript, alignment, release snapshot and integrity digest are in `media/work/MXXNXcYIZfs/`. Full Cohere and Audar, individual-half Cohere, widened Audar, comparative fits, independent phones and video cards inform this audit. **Direct listening was unavailable.**

## Written witnesses

1. **Shukri Faisal, *Abu al-Atahiya: ash'aruhu wa-akhbaruhu*, Damascus University Press, 1384 AH / 1965**, poem **334**, printed **pp. 327–329**. [327](https://archive.org/details/0017pdf_202002/page/n367/mode/1up), [328](https://archive.org/details/0017pdf_202002/page/n368/mode/1up), [329](https://archive.org/details/0017pdf_202002/page/n369/mode/1up). [Title and imprint](https://archive.org/details/0017pdf_202002/page/n1/mode/1up). All three photographs and the apparatus were read. The numbered poem ends after 39; this establishes `abyat_in_full`. The apparatus preserves variant words and an omission of bayt 28 in one witness.
2. ***Diwan Abi al-Atahiya*, Dar Beirut lil-tiba'a wal-nashr, Beirut, 1406 AH / 1986**, printed **pp. 363–365**, heading «الحق لا يخفى». [Title](https://archive.org/details/3192pdf_202001/page/n1/mode/1up); [dated copyright leaf](https://archive.org/details/3192pdf_202001/page/n2/mode/1up); [363](https://archive.org/details/3192pdf_202001/page/n362/mode/1up), [364](https://archive.org/details/3192pdf_202001/page/n363/mode/1up), [365](https://archive.org/details/3192pdf_202001/page/n364/mode/1up). All 39 bayts, same order; the inspected title names no individual editor. Its glossary explains كلكل, قنابل and السياق. This is an annotated printed witness, not a claim of an independent manuscript recension.
3. **Al-Maqqari, *Nafh al-tib*, ed. Ihsan Abbas, VI, pp. 328–330**, electronic transcription: [328](https://shamela.ws/book/1002/3500), [329](https://shamela.ws/book/1002/3501), [330](https://shamela.ws/book/1002/3502). Quoted in the passage from Ibn al-Khatib’s admonitory writing. This transmission omits bayts and differs materially: مناهله, قبائله, حلائله and the بالأمس إخواناً verse. It is used for transmission and comparison, not silently counted as an identical complete text. Its electronic typography has errors; the photographed diwans anchor the edition.

The manual `faisal.txt`/`beirut.txt` transcriptions and `collation.txt` preserve actual printed differences, including differing typographical half divisions. Principal recorded choices are: 5 وما من مسلك; 10 يحف به قنابله; 12 وتعجبه; 18 غلائله; 32 نزايله; 33 بلا مين / أحاييناً; 38 ليعلم ... عمل; 39 فائزٍ. Some variants are semantically significant, particularly garments against wives at 18 and leaving against associating at 32. They are explained rather than conflated.

The explanations use the diwans’ notes and the lexical senses of نضل (outshoot), اعتساف (ruthless treatment), شاحط (distant), مين (falsehood) and صرم (cut). For سلب and mourning clothes, compare [Ibn Manzur, *Lisan al-Arab*, سلب](https://www.islamweb.net/ar/library/content/122/3915/سلب). No occasion or named king is invented. Primary purpose: zuhd.

## Metre and divided words

Manual scansion confirms **majzu' wafir**, two feet per half, rawiy **ل**; the following h is the pronoun/wasl. Opening 1.1 divides `لِمَنْ طَلَلُنْ / أُسائِلُهُو`: مفاعلتن twice. At 27.1, `وَمَنْ كُنّا / نُعاشِرُهُو` gives مفاعيلن (asb) then مفاعلتن. The same two-foot structure requires the internal word divisions at 4, 13, 14, 21, 22, 24, 25, 34, 35, 37 and 39. No ornamental tatweel is stored. Notes identify the complete words; the English remains readable across the halves.

Independent phones corroborate the difficult r boundaries at 37 and both closing repetitions, within 0.02 s of their stored starts. A low forced-alignment score is not treated as proof that those consonants are missing.

## Every flagged clip and additional comparison

The verifier reports **27 flagged occurrences**, representing **25 distinct half addresses** because both halves of 39 repeat. The widened review contains **38 clips**, including the 33.2 edge observation and the additional textual comparisons below. Each row quotes the saved actual decoder output; the daggered repetitions have separate clip indices.

| Clip · half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 001_1.2 · extra | معطلة منازله | معطلة ننازله | Retain منازله, printed in both diwans and on the card. Full Cohere and narrow Cohere recover it; full and widened Audar lose the first syllable. The alternative مناهله scores only 1.72 lower, so print and context, not a decisive acoustic margin, support the retained reading. |
| 002_2.1 · flag | وَغَدَاتَ رَأَيْتُهُ تَنْعَا | غدا ترانيته تنعى | Retain غداة رأيته تنعى. Narrow Cohere adds w; Audar misdivides رأيته. Full Cohere, both printed witnesses and the card support the words, with no separate conjunction before غداة. |
| 003_2.2 · flag | (( أعاليه أسافنه) | تنعى أعاليه أسافنه | Qualified editorial retention of أسافله: both clips and independent phones have an n-like consonant; the isolated n candidate scores −16.87 against l −20.37. Both diwans and the studio card have l, and أسافنه does not supply the required word for the lower walls. Both full transcriptions recover l. The exact-span bilingual card discloses the probable consonant slip/uncertainty rather than claiming l is acoustically settled. |
| 006_4.1 · flag | وكل لاعتساف الدهر | وكل لاعتساف الدهر معت | The final r of الدهر belongs metrically to 4.2. Both clips complete the word; widened Audar also catches the beginning of معرضة. The joined wording matches both full transcripts and print. |
| 007_4.2 · flag | (الجزر معرضة نقاتلهم ) | زهر معرضة نقاتله | The opening ر is the end of الدهر from 4.1. Isolating it makes the decoders invent الجزر/زهر; the two full transcripts have معرضة مقاتله and both diwans agree. The initial m in مقاتله is retained against narrow/widened n substitutions. |
| 008_5.1 · extra | وما من مسلك إلا | وما من مسلك إلا وصل | Both full and clipped transcriptions give وما من مسلك إلا, matching Faisal. Beirut has وما متملك إلا. No missing-word score is used because the phrases have different word counts; the actual individual words are aligned. |
| 010_6.1 · flag | سوف يصرع من يصارعه | فيصرع من يصارعه | Widened Audar and both full transcripts recover فيصرع. Narrow Cohere expands the opening to سوف يصرع, unsupported by print or continuous speech. Retain the one-word verb. |
| 011_6.2 · extra | وَيَنْضُلُ مَنْ يُنَاضِلُهُ | وينضل من يناضل هو | Retain ينضل, supported by the full and widened words and both diwans. Its isolated score −15.88 leads the apparatus ينصل −21.00. The final هو in the widened result is the decoder separating the pronoun. |
| 015_8.2 · flag | وتارات يعاجلهم | وترى يعجله | Narrow Cohere gives the plural تارات correctly but adds final m to يعاجله; Audar compresses تارات to ترى. Full Cohere and both diwans support the retained plural, and the words have their own aligned spans. |
| 017_9.2 · flag | ( | على قومك لا كلهم | Narrow Cohere loops and returns an empty result. Widened Audar recovers على قومك لا كلهم, a misdivision of على قوم كلاكله. Full Cohere and the printed gloss, chest of a camel, support the retained text. |
| 019_10.2 · extra | يحف به قنابله | يحف به قنابل | Retain يحف به قنابله: both full and both clipped results agree, and Faisal prints it. Beirut has تحف; the verb fit favours y by 3.36. قنابله leads apparatus قبائله by 12.85. |
| 023_12.2 · extra | وتعجبه شمائله | وتعجبه شمائله | Retain وتعجبه, matching both full and clipped decoders and the main text of both diwans. It leads the apparatus ويعجبه by 3.62. |
| 025_13.2 · flag | تولى عنه باطنه | حق ولا عنه باطله | Opening ق completes the doubled q of الحق from 13.1. Narrow Cohere merges it with ولى and gives باطنه; widened Audar recovers حق and باطله. The full transcripts and editions give the intact phrase. |
| 026_14.1 · flag | فَغَمَّضَ عَيْنَهُ لِلْمَوْتِ | فغمض عينه للموت | The transcribers complete للموت across its metrical division; the final t is written at 14.2. This is a divided word, not an omitted or added word. |
| 027_14.2 · flag | (وَاسْتَرَخَتْ مَفَاصِلُهُ) | فأوتي واسترخت مفاصله | Opening ت completes للموت. Widened Audar catches the preceding end and invents فأوتي; both full transcripts and the narrow remainder give واسترخت مفاصله, matching print. |
| 033_17.2 · flag | مفجعة فواكله | مفعمة فجعة ثواكله | Narrow Cohere has فواكله, but widened Audar and both full transcripts recover ثواكله. Both printed editions agree. The added widened مفـ fragment is not an extra spoken word. |
| 035_18.2 · extra | مسلبة غلائله | وأعطاه مسلبة غلائله | Retain غلائله, printed by both diwans and recovered in both full and clipped transcripts. The initial consonant remains acoustically uncertain: single-word fit favours حلائله by 2.91, two-word context by only 0.89, and phones give an r-like fricative. Nafh al-tib transmits حلائله, wives; the recorded/diwan word means tunics. Both layers distinguish the meanings and qualify the sound. |
| 040_21.1 · flag | (ألا فانظر لنفسك أين ) | ألا فانظر لنفسك أن يزكى | أيّ is divided between two y sounds: أي at 21.1 and يَ at 21.2. The clips reinterpret the split as أين or أن يزكى. Both full transcripts and print support أي زاد, and the card identifies the complete word. |
| 041_21.2 · flag | أي زاد أنت حامله | لا أين يزاد أن تحامله | The initial y completes أيّ, not a separate word. Narrow Cohere restores the complete أي زاد أنت حامله; Audar redistributes the boundaries. No additional أين is printed. |
| 042_22.1 · flag | لمنزل وحدة بين | لمنزل وحدة بين المقامات | ال is the article of المقابر, divided at the caesura. The narrow clip drops it and Audar anticipates the next half. The complete sequence is preserved in both full transcriptions and print. |
| 043_22.2 · flag | المقابر أنت نازله | من المقابر أنت نازله قصير | Both clips restore the article from 22.1; Audar also catches قصير from the following half. These are clip-edge completions, not extra text. |
| 044_23.1 · extra | قصير السمك قد رصت | هو قصير السمك قد رصدت عليه | Retain genitive قصير, modifying منزل at 22, as in Faisal’s main reading. The fit leads nominative by 1.95 and phones end i; the linked syntax supports it. The widened بداية and ending belong to neighbouring halves. |
| 045_23.2 · flag | فَعَلَيْكَ بِهِ جَنَادِلُهُ | وقدت عليك به جنادله | Narrow Cohere adds f to عليك; widened Audar catches قد رصت from 23.1 before the correct phrase. Both full transcripts and editions give عليك به جنادله without f. |
| 046_24.1 · extra | بعيد تزاور الجيران | بعيد تزاور الجيران | Retain genitive بعيد, describing منزل, and the split الجيرا / ن. Both full transcripts recover the phrase; the fit leads nominative by 3.16 and phones support i. The widened clip completes الجيران across the division. |
| 047_24.2 · flag | (1) ضيقة مداخله | في رمضان ضيقة مداخله | Initial ن completes الجيران. Widened Audar invents في رمضان from that edge; narrow Cohere gets ضيقة مداخله. ضيقة is genitive, linked to منزل; u/i fits tie because the romanizer removes the ending, while independent phones support an i-like ending. Both printed texts give the genitive reading. |
| 049_25.2 · flag | [2] من كنا ننازله | إليك من كنا ننازله | Initial ك completes فيك from 25.1. Audar interprets that edge as إليك; narrow Cohere recovers the remainder. Both full transcripts and print establish فيك من كنا ننازله. |
| 063_32.2 · extra | قليلا ما نزايله | فإن قليلا ما نزايله | Retain نزايله, leave him, matching Faisal and all four relevant transcriptions. Beirut prints نزاوله. The score gap is only 1.62; the transcript agreement and coherent sense carry more weight. |
| 065_33.2 · extra | إن أحيينا نواصله | حين أحينا نواصله | Retain أحاييناً نواصله, matching Faisal and the full Cohere. Widened Audar shortens the word; narrow Cohere adds an initial أن from the preceding tanwin. Phones show the final a/n sequence, supporting poetic declension of the otherwise diptote plural. Beirut’s alternative entire bayt is disclosed in the note. |
| 067_34.2 · flag | ( | حلها صرمت حبائله | The initial ل completes حلّها across the division. Narrow Cohere loops and returns no text; widened Audar gives the complete حلها صرمت حبائله, agreeing with both full transcripts and editions. |
| 069_35.2 · flag | ( | منهل والخلق ناهله | هل completes منهل from 35.1. Narrow Cohere loops and gives no text. Widened Audar recovers the complete منهل والخلق ناهله, confirmed by both full transcripts and print. |
| 072_37.1 · flag | لَعَمْرُكَ مَا اسْتَوَا فِي الْأَمْرِ | لعمرك ما استوى في الأمر | Final الأمر is divided before r. The decoder completes the word across the half-line boundary. The low confidence on ما reflects connected ما استوى; phones have m a s t a w a and both full transcriptions agree. |
| 073_37.2 · flag | عالمه وجاهله | الأمر عالمه وجاهله | Initial ر completes الأمر. Narrow Cohere omits the isolated consonant; widened Audar restores the whole word. Phones place r at 178.052 and i at 178.112, confirming the stored 178.06 start despite its low alignment confidence. |
| 074_38.1 · extra | [2] ليعلم كل ذي عمل | ليعلم كل ذي عمل | Retain ليعلم كل ذي عمل, matching both full and clipped transcriptions. Same-word fits favour ليعلم over ليعمل by 5.49 and عمل over علم by 4.22; both diwans print the retained words. |
| 075_38.2 · flag | لأن الله سائله | لأن الله سائله | Qualified initial consonant: both clips give لأن; both full transcripts and diwans have بأن. The isolated l/b scores differ by only 1.59 and phones do not resolve a clean initial stop or lateral. Retain the grammatically linked بأن as the supported text and disclose uncertainty in the card. |
| 076_39.1 · flag | فأسرع فائز بالخير | فأسرع فائز بالخير | Both performances give the same words; the clips complete بالخير, whose final r belongs metrically to 39.2. Retain genitive فائزٍ, as Faisal prints: it leads accusative فائزاً by 3.55 on the first performance and 4.01 on the repeat; phones show z i n in both. Beirut’s accusative is documented. |
| 077_39.2 · flag | قائله وفاعله | خير قائله وفعله | In each performance ر completes بالخير. Narrow Cohere omits that isolated letter; widened Audar gives خير/غير before recovering the closing words. Phones put the r at 187.792 and 192.652, within about 0.02 s of the timeline starts 187.78 and 192.64. The closing bayt is repeated once, not duplicated in the text. |
| 078_39.1 · flag | فأسرع فائز بالخير | فأسرع فائز بالخير | Both performances give the same words; the clips complete بالخير, whose final r belongs metrically to 39.2. Retain genitive فائزٍ, as Faisal prints: it leads accusative فائزاً by 3.55 on the first performance and 4.01 on the repeat; phones show z i n in both. Beirut’s accusative is documented. |
| 079_39.2 · flag | قائله وفاعله | غير قائله وفاعله | In each performance ر completes بالخير. Narrow Cohere omits that isolated letter; widened Audar gives خير/غير before recovering the closing words. Phones put the r at 187.792 and 192.652, within about 0.02 s of the timeline starts 187.78 and 192.64. The closing bayt is repeated once, not duplicated in the text. |

## Same-window variant comparisons

Same word count and window within each comparison; closer to zero fits better. Small gaps are not decisive.

| Half | Candidates and scores |
| --- | --- |
| 1.2 | مَنازِلُهُ: -21.72; مَناهِلُهُ: -23.44 |
| 6.2 | وَيَنضُلُ: -15.88; وَيَنصُلُ: -21.0 |
| 10.2 | يَحُفُّ: -15.95; تَحُفُّ: -19.31 |
| 10.2 | قَنابِلُهُ: -17.92; قَبائِلُهُ: -30.77 |
| 12.2 | وَتُعجِبُهُ: -21.25; وَيُعجِبُهُ: -24.87 |
| 18.2 | حَلائِلُهُ: -24.02; غَلائِلُهُ: -26.93 |
| 23.1 | قَصيرِ: -16.99; قَصيرُ: -18.94 |
| 24.1 | بَعيدِ: -16.77; بَعيدُ: -19.93 |
| 24.2 | ضَيِّقَةٍ: -17.94; ضَيِّقَةٌ: -17.94 |
| 32.2 | نُزايِلُهُ: -20.9; نُزاوِلُهُ: -22.52 |
| 33.2 | أَحايينَ: -21.47; أَحاييناً: -22.16 |
| 38.1 | لِيَعلَم: -15.67; لِيَعمَل: -21.16 |
| 38.1 | عَمَلٍ: -14.9; عِلمٍ: -19.12 |
| 39.1 | فائِزٍ: -19.43; فائِزاً: -22.98 |
| 39.1 | فائِزٍ: -15.56; فائِزاً: -19.57 |
| 2.2 | أَسافِنُهُ: -16.87; أَسافِلُهُ: -20.37 |
| 38.2 | لِأَنَّ: -17.17; بِأَنَّ: -18.76 |
| 18.2 | مُسَلَّبَةً حَلائِلُهُ: -29.93; مُسَلَّبَةً غَلائِلُهُ: -30.82 |

## Checks and limits

- 39 Arabic and 39 English explanations, 78 distinct translated halves, 82 paired exact-span word notes.
- All 80 timeline occurrences and all 255 aligned tokens match the text and plan, including the repeated closing bayt.
- All 80 narrow and 38 widened clips match the master PCM byte for byte.
- Scoped content and house-vowel checks pass; only the pending batch audio-upload warning remains.
- Forty widely spaced halves were rendered at mobile and desktop sizes and inspected: no wrapping or collisions.
- The existing poet and reciter profiles are reused. The repaired l at 2.2, uncertain initial consonant at 18.2 and b/l at 38.2 are disclosed in both language layers.

### The abandoned building and the royal mourners

Faisal no. 334, pp. 327–329, has «تنعى أعاليه أسافله», «غلائله», and «قليلاً ما نزايله». Beirut, pp. 363–365, also reads غلائله but gives نزاوله at 32. Al-Maqqari, *Nafh al-tib*, VI, p. 329, has «مسلّبة حلائله», with wives in mourning. The difference is retained in the main explanation. [Faisal](https://archive.org/details/0017pdf_202002/page/n367/mode/1up) · [Beirut](https://archive.org/details/3192pdf_202001/page/n362/mode/1up) · [Al-Maqqari](https://shamela.ws/book/1002/3501)
