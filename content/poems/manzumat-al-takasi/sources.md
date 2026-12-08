# منظومة التكاسي — editorial and recording record

## Author's publication and extent

[Original author-published recording](https://www.youtube.com/watch?v=wBBt8ibS7n4), uploaded on **17 September 2025** to Osama al-Waaedh's channel. The description credits **همام آدم / Hammam Adam**, links [his channel](https://www.youtube.com/@Hammam-adam), and credits [قناة نسمات](https://www.youtube.com/@nsmat123) with production. No nationality or private biographical details are inferred for the reciter.

This is a contemporary original, not a classical poem with an established diwan recension. Its complete written witnesses are **the author's own published description and all 64 numbered video cards**, collated against the complete performance. They are two presentations of the same author-published work, **not independent historical editions**. Generic reposts and the existing online translation were not used as authorities or copied into the reader layers. The new Arabic commentary and English translation were written for this edition.

The description's signature is **أسامة بن مصطفى الواعظ، السبت ١٦ شوال ١٤٣٩هـ، مدينة المحرّق – مملكة البحرين**. It lists numbers **1–25, then 27–65**, skipping the numeral 26. The independently counted cards number **1–64** without a gap, and the recording performs these **64 bayts / 128 halves**, once each and in order. Nothing is missing after the twenty-fifth bayt. The six spoken chapter headings are prose and are removed from the app recording, not counted as verse.

The official upload title is **منظومة التكاسي**. The long heading is **بلوغ المراسي في فنون الانتقال بالتكاسي**, but bayt 8 and its card say **موسومة ببلغة المراسي / في فن الانتقال بالتكاسي**. The edition uses the official concise title and preserves the title-in-the-verse rather than silently making the two agree. The performed preposition at 8.2 is discussed below.

Local evidence: `media/sources/wBBt8ibS7n4.info.json`; `media/work/wBBt8ibS7n4/video720.mp4`; `media/research/manzumat-al-takasi/author-description.txt`, the complete `text.tsv`, cropped card frames and eight contact sheets covering the performance. The displayed cards were read as images. The complete Cohere and Audar transcripts are separate backend outputs; the earlier proposal-screening Cohere output is not counted as an independent third full transcription.

## Allusions and explanation

- **1.1**, Qur'an **55:19**, «مرج البحرين يلتقيان»: the divine epithet prepares a play on the author's Bahraini attribution. The commentary distinguishes the two seas from his country's name.
- **4.1**, Muhammad ibn Salih al-Uthaymin, **منظومة أصول الفقه وقواعده**, **bayt 5**. The autograph facsimile on **printed p. 15 / PDF p. 17** explicitly reads «وبعد فالعلم بحور زاخرة / لن يبلغ الكادح فيه آخره». [Book and PDF link](https://saaid.org/book/open.php?book=12691); [download, page 17](https://saaid.org/book/downloadurl.php?type=pdf&id=12691#page=17). The page was inspected photographically (`ibn-uthaymin.pdf`, `uthaymin-pdf17.png`). The first half is therefore a specific borrowing; al-Waaedh supplies a new second half. It is not attributed to *Maraqi al-Su'ud*.
- **38.2**, Qur'an **4:115**, «نوله ما تولى»: an elevated formulation adapted to a humorous disagreement over fares.
- **53**, the familiar proverb «إياك أعني واسمعي يا جارة» explains the feminine imperative. It does not identify a new female passenger or justify changing the recorded «اسمعي» to masculine.

The explanations distinguish satirical generalisations about drivers and vehicle types from factual claims about their owners. Bargaining by deleting a zero and fleeing as though from a fire are identified as exaggerations. Gulf loanwords and colloquialisms are glossed as such, without invented Arabic roots or etymologies. **مُقتِر** in the closing prayer means a person of slender means, not a miser. The actual forefinger, thumb and adjacent finger are distinguished.

## Audio editing

Original-clock keeps, in seconds:

| Bayts | Kept original interval | Following spoken heading removed |
|---|---|---|
| 1–9 | 1.65–61.55 | فصل في إيقاف التكسي |
| 10–18 | 65.25–124.60 | فصل في اختيار السائق |
| 19–31 | 127.52–212.85 | فصل في تحديد القيمة |
| 32–40 | 215.90–275.20 | فصل فيما يفعل في الطريق |
| 41–48 | 278.55–331.15 | فصل في النزول من السيارة |
| 49–56 | 334.70–387.50 | الخاتمة |
| 57–64 | 389.80–444.10 | Closing silence only |

The source lasts **448.528 s**. Speech begins about **2.20 s**; the last aligned word ends about **442.70 s**, with its decaying vowel/reverberation before the final detected silence at **443.837 s**. The retained end is beyond that decay. The edited container lasts **423.58 s**. Six internal joins have the renderer's **20 ms** fades; there is no deletion within a bayt. Plain gain **−5.1 dB** yields **−20.1 LUFS**, **−6.5 dBTP**. No pitch shifting, denoising or synthetic audio was introduced.

A research-only original-clock alignment included six temporary heading entries. They are absent from the publication poem and final plan. Boundary decisions also used phone decoding of the original transitions and silence detection at −32 and −24 dBFS. In particular, the starts at 127.52, 215.90, 278.55 and 334.70 s fall after the heading's speech and before the following verse's onset. Original-clock and edited-clock times are not mixed. `edition.json` and `audio.json` record the cuts, while the recitation and word alignment use only the edited clock.

## Readings and metrical form

The poem is **rajaz in rhymed couplets**; no single rawiy is assigned to the whole poem. In the opening sadr, «يَقولُرا / جي مارِجِل / بَحرَيني» gives **متفعلن / مستفعلن / مستفعلْ**, with the last foot cut and the rhyme vowel sustained. Its ajuz begins «أُسامَتُب / نُمُصطَفَل / بَحرَيني»: **متفعلن / متفعلن / مستفعلْ**. The second sadr «الحمدلل / لاهلعظي / ملأوحدي» gives three **مستفعلن**. A middle check, 32.1 «عليكبص / صبرفكل / لساقطي», gives **متفعلن / مفتعلن / متفعلن**, with ordinary khabn and tayy. These scans support the metre independently of an upload label.

- **8.2 «بِفَنِّ»**: both complete backends, the narrow half and widened Audar give «بفن», against the author's/card's «في فن». The unconstrained phone onset is stop-like (`d i f...`), not evidence of a clean initial f. A common phrase window favours «بفن» **−12.78** over «في فن» **−20.54**, a **7.76** difference; because the candidates differ in word division, this score supports the transcripts rather than replacing them. Both readings fit the sense and rajaz, so the edition follows the reciter. Both language cards state the written alternative. The one-word revision shifts subsequent word-note addresses, which were regenerated and rechecked.
- **11.1 «ولتقفن» / 36.1 «واختصرن»**: preserve the light emphatic n of the author's text and cards. The half transcripts variously lose, lengthen or misdivide it. At 36.1 the independent phone trace has `...r ɔ n f i...`; it does not support replacing the imperative by the full Cohere's «مقتصرا».
- **17.1 «الكفَّ»**: the written card and description have no extra alif. The early research draft's «الكفّا» was corrected before the first app-clock release. The phrase aligns completely with the corrected spelling.
- **19.2 «إن»**: narrow Cohere alone adds ف. Both full transcripts begin إن; the wider clip carries the previous rhyme ending before إن. Phones have `...l a i n n a...`, without an independent f onset. Retain the author's إن.
- **20–21**: the cards/description spell **الوانيت** and explicitly vowel **مُديلها**. Word-level alignment and original-clock phones support the vehicle names; no extra long waw is silently introduced into مديل. At 21.2 **عديماً** is also explicit in both written forms, interpreted in the worn-body context rather than substituted by a guessed word.
- **24.2 «مِغواراً»**: the source's kasra is supported by the independent `m i ʁ u a r` sequence. No fatha is inferred from the unvowelled automatic transcript.
- **27.2 «فظاً»**: the description has a dotting typo «فضاً». The card, full transcriptions and intelligible meaning support ظ. The note discloses the correction.
- **31.2 «إيذاك»**, **33.2 «الظما»**, **44.1 «مبدا»**: preserve the author's metrical hamza easing/shortening, also shown on the cards. The 44.1 phones have `m ə b ə d ɛ` before شرر, without a separate glottal onset. The explanations identify the ordinary forms إيذاء، ظمأ، مبدأ rather than inventing separate roots or silently expanding the verse.
- **38.2 «وولّ ذا»**: both full and half decoders fuse this into «وولد». The independent trace gives `w a w a l l i d a...`; the demonstrative's consonant is not cleanly distinguished and can sound d-like. The author's two-word phrase makes grammatical sense and explains the allusion; the apparent fused verb does not. Retain the intelligible authorial text and disclose the consonant/connection uncertainty in both reader cards. The very low forced score for isolated ذا is not grounds to delete it.
- **46.2 «لا كالذي»**: full Cohere and the author's two written forms retain the negative. Audar adds an initial إ, and the narrow crop misdivides the phrase. The phone window includes the preceding المدللِ's ending followed by `...l a k...`; the complete comparison is between the present slow pace and the earlier quick approach. No extra syllable or exception is inserted.
- **53**: five whole instances of إياك, with the **third split as «وإي / ياك»**. Full automatic transcripts expand this into six by repeating material across their segment edge. The uninterrupted original-clock phone pass has exactly **five k closures**, at approximately **362.612, 363.672, 364.732, 365.832 and 366.792 s** before «اسمعي». The third word crosses the midpoint; there is no pause demanding an extra instance. The cards and description agree on five. The final app-clock halves are retained without cutting the repetition, with notes on both split portions. The independent narrow decoders' completion of fragments is not treated as a new performed word.
- **56.2 «وكنتمو»**: the card explicitly writes the poetic connecting waw, also in the description. It was restored before the first app-clock release. The English means both parties remain friendly, not that the author addresses a newly introduced group.
- **58.1**: preserve the two named services Uber and Careem and the rhyme alif in كريما. House style removes the redundant short damma before the long waw in الأوبر without changing the intended borrowed name.
- **63.2 «مقتر»**: author and card give the needy person. Narrow Cohere has مقتل, widened Audar مقتدر; both full context and independent phones end the word with r. The direct comparison gives **مُقتِر −16.38 / مُقتِل −18.80**, a modest **2.42** margin supporting, but not by itself proving, the r. The source and grammatical meaning settle the retained word.
- **64**: the source and phone trace support first-person **أختِمُ** and passive **تُكتَمُ**, preserved in the translation.

The only house-harakat notice is **بنُ** between the author's name and his father's: the conventional omission of initial alif in that position is retained and is not a missing pronounced vowel. Other article, sun-letter and long-vowel spellings were checked after the final text edit.

## Per-half verification

**Direct playback was unavailable.** This review used the complete text/card collation, independent full Cohere and Audar, every narrow Cohere half, every widened Audar half, aligned word windows, silence measurements, variant comparisons and independent phone traces. It is an instrumental/textual audit, not a claim that a human listened through the recording.

Final release **`f479c0e1e7c0cb0049827474094f43ddcb94798d3f8f4b1335bb1cfb9cf8e3c7`**. All **128 narrow and 128 widened clips** correspond to this text/manifest and the edited master. There are **12 final flagged halves**, **13 distinct flagged halves** over the two saved releases, and the additional **37.1** edge observation. The final preposition revision reused all **256 byte-identical PCM crops**: their cut points did not move. The prior `4ae9ba512100f032` release remains intact as evidence.

| Half | Final narrow Cohere | Final widened Audar | Decision |
|---|---|---|---|
| 8.2 | بفن الانتقال بالتكاسي | بفن الانتقال بالتكاسي | The performed بفن is accepted as described above; the earlier في فن flag is closed by the final text revision. |
| 17.2 | فَمَنْ أَبَانَ كَفَّهُ لَمْ يَخْفَرْ | فمن أبان كفه لم يخفى | The narrow decoder adds r to the rhyme. Wide Audar recovers لم يخفى; the source and sentence require the jussive لم يخف, with a sustained final vowel but no extra r. |
| 19.2 | فإن العقال يقلب الرخص غلا | ولا إن العقال يقلب الرخص غلا | Narrow-only ف is not supported by either full transcript or the phone trace; the wide clip includes the preceding rhyme. See the separate decision above. |
| 31.2 | ضج ببغض قاصدا اذا كان | يا ضج ببغض قاصدا إذا كان | The shortened إيذاك is split into إذا كان; the author/card and aligned connected sequence preserve the intended object of harming. |
| 32.1 | عَلَيْكَ بِالصَّبْرِ فَكُنْ لُسَاقِطِينَ | عليك بالصبر فكل ساقط | Narrow misdivision into فكن لساقطين is resolved by the complete and wider فكل ساقط; the two halves form one proverbial sentence. |
| 34.2 | وجانب الطريق كي يقل لك | وجان بالطريق كي يقلك | Narrow splits يقلّك into يقل لك; widened Audar recovers the verb and pronoun but misdivides the preceding وجانب. The printed card and full phrase align without an extra word. |
| 37.1 | وأي ما قرره من سعر | وأيما قرره من سعر | The crop duplicates the initial وأي portion in its tokenisation. Widened Audar reads the complete وأيما قرره من سعر. No separate preceding word is added. |
| 38.2 | وولد المحروم ما تولى | وولد المحروم ما تولى | The connected demonstrative is fused into a verb-like spelling. The written phrase and the residual consonant uncertainty are documented above and in both language cards. |
| 45.1 | حَتَّى إِذَا مَقَارَبَ الْوُصُولَ | حتى إذا ما قارب الوصول | ما قارب is joined as مقارب by narrow Cohere. Widened Audar restores all the words and the conditional construction. |
| 46.2 | إِلَٰكَ الَّذِي مَجِيئُهُ فِي الْأَوَّلِ | إلا كالذي مجيئه في الأولي فأنزل | The negative comparison is retained from the author and complete Cohere; the wider added إ is explained above. Its final فأنزل is not a word in the following half, which begins فأخرج. |
| 53.1 | هذا وإياك وإياك وإياك | هذا وإياك وإياك وإياك | The narrow recogniser completes the split third warning. The uninterrupted phone count and both written forms establish five total warnings, not six. |
| 59.2 | لابد فيها من فنون منصفة | فلا بد فيها من فنون منصفة | لا بد is merely written as one token by narrow Cohere. The wider initial ف is neighbouring/decoder material; both full transcripts and the source have لا بد. |
| 63.1 | وَتَمَّذَا النَّظْمُ بِحَمْدِ اللهِ | وتم ذا النظم بحمد الله | وتم ذا is fused into وتمذا; widened Audar restores the separate demonstrative. No text change is needed. |
| 63.2 | مغيث كل مقتل أواه | الله مغيث كل مقتدر أواه | Neither automatic replacement agrees with the card. The r-like phone trace and modest score preference support the source reading المقتر as explained above. |

The final snapshot keeps poem, cut plan, recitation, word alignment and report together. There are **64 Arabic explanations, 64 English explanations, 128 individual English half-translations and 100 exact paired word-note addresses**. `publication-audit.json` verifies every current text/word-note span and all 256 crop byte ranges. Upload publication changes only the recitation’s audio key; its independent hash check is recorded in the batch publication audit.

### The taxi rider’s mock manual, 1–64

The poet uses provisions for a harbour as the title in verse and stages formal disagreement over a hand gesture. [Al-Waaedh’s publication, heading and verses 8, 14–18](https://www.youtube.com/watch?v=wBBt8ibS7n4)

The fare joke depends on the missing zero. The long warning about the car door belongs to the alighting chapter. After the skipped numeral in the description, printed labels are one ahead of the continuous performance. [Author’s text, fare and alighting chapters, performed verses 37–39 and 53–56](https://www.youtube.com/watch?v=wBBt8ibS7n4)
