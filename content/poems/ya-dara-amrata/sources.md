# يا دار عمرة من محتلها الجرعا — لقيط الإيادي

## Recording and extent

- [Osama al-Nahari](https://www.youtube.com/watch?v=KjyOk3kCAXY). Original duration **435.307 s**; keep **2.60–430.15 s**, producing **427.55 s**. There are no internal cuts or repetitions. The edited master measures **−22.4 LUFS / −1.0 dBTP**, with **+2.2 dB** gain: the peak ceiling prevents reaching −20 LUFS without compression.
- **56 bayts / 112 performed halves / 598 aligned words**. The performance gives all 56 bayts in Ibn al-Shajari’s order. Al-Tunji’s collected recension numbers 60, including bracketed additions; `abyat_in_full: 60` refers to that edition.
- Compared with al-Tunji, printed **24** («أنتم فريقان…»), **44** («فلا تغرنكم دنيا…») and **58** («مستنجدا يتحدى الناس كلهم…») are absent. App 54 combines the sadr corresponding to printed 56 with the ajuz corresponding to printed 57, as Ibn al-Shajari does. Three omissions plus this combination explain the count; it is not four whole omitted bayts.
- Al-Tunji’s numbered bayts map to app numbers as follows, with `—` an absent bayt and `54a`/`54b` the two contributors to app 54: **1, 2, 5, 3, 4, 6, 7, 8, 9, 10, 11, 13, 12, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, —, 24, 25, 26, 27, 28, 29, 31, 33, 30, 32, 34, 35, 37, 36, 38, 39, 40, 44, 47, —, 42, 41, 43, 45, 46, 48, 49, 51, 50, 52, 53, 54a, 54b, —, 56, 55**.
- Original audio SHA256: `4ea39f88cdbe8b40b4e6db1c1cdda6224309c167c0492d1251626639d6397192`. Original metadata, both continuous transcriptions, cut manifest, alignments and verification clips are retained under `media/work/KjyOk3kCAXY/`. `transcript.txt` is the uncorrected full Cohere output. Research, collation and inspected scans are under `media/research/ya-dara-amrata/`.

## Written witnesses and commentary

1. **Muhammad al-Tunji, Diwan Laqit ibn Ya‘mur al-Iyadi**, recension of Hisham ibn al-Kalbi, Dar Sadir, first edition **1998**, printed **pp. 74–89**. [Scanned opening](https://archive.org/details/diwan-laqit-ibn-yaymur-al-iyadi/page/n75/mode/1up). The title and imprint leaves and all sixteen verse/commentary pages were inspected, with enlarged crops for ambiguous letters and vowels. The collected poem contains 60 numbered bayts. Its apparatus and explanations supply the main lexical commentary, subject to the corrections below.
2. **Ibn al-Shajari, Mukhtarat Shu‘ara’ al-Arab**, **I, pp. 1–6**, [opening and occasion](https://shamela.ws/book/740/2), [continuation](https://shamela.ws/book/740/3), [p. 3](https://shamela.ws/book/740/4), [p. 4](https://shamela.ws/book/740/5), [p. 5](https://shamela.ws/book/740/6), [close](https://shamela.ws/book/740/7). All 56 bayts were collated in their recorded order. The electronic text has evident errors such as واحملوا for واحموا, بدراكم for بداركم, a space within كمالك, and فشاوروه. Al-Tunji’s apparatus explicitly quotes **فثاوروه** from Ibn al-Shajari; a digital transcription error is not treated as a new manuscript reading.
3. **Al-Marzuqi, al-Amali**, [pp. 49–50](https://shamela.ws/book/722/49), supplies supplementary quotation and context; it is not the authority for the full poem’s count.
4. **Al-Zabidi, Taj al-Arus**, **XX, p. 369**, [بيع](https://shamela.ws/book/7030/10738), explicitly quotes this poem’s **البِيَع**, churches. This corrects al-Tunji’s p. 74 commerce explanation. **Shams al-Ulum**, **I, p. 265**, [أشر](https://shamela.ws/book/23358/263), supports **أُشُر** for the teeth’s beauty/serration. **Taj al-Arus**, **XXI, pp. 207–208**, [سقع](https://shamela.ws/book/7030/11142), records سقع الشيء وصقعه, struck it, relevant to the performed reading at 25.2.
5. **Al-Zirikli, al-A‘lam**, **V, p. 244**, [Laqit](https://shamela.ws/book/12286/4688), supplies the biography and the estimate of death around 380 CE. The profile attributes that estimate, records the variant father names, and leaves the optional exact death-date field absent. The report of the warning letter and punishment is literary testimony, not an independently established royal chronology.

The introductions and each bayt’s explanations draw on these witnesses. The early Christian setting explains the churches at 2.2; no generic market gloss is substituted. The closing exempla’s identities and chronology remain qualified in the word cards.

## Metre and spelling

**Basit; rawiy ع.** The opening sadr scans «يا دار عمـ / رة من / محتلها الـ / جرعا»: **مستفعلن فعلن مستفعلن فعْلن**. The middle sadr at 29 scans «فاقنوا جيا / دكم / واحموا ذما / ركم»: **مستفعلن فعلن مستفعلن فعلن**. The shorter طاع at 3.1 fits the foot; inserting an extra initial syllable does not. House-style checks retain the conventional **بنِ** between personal names at 52.1. **بِعَينِيَ** at 7.1 includes the short vowel before consonantal possessive yā.

## Acoustic decisions and their limits

Direct playback was unavailable. This review uses two full transcriptions, independent narrow Cohere and widened Audar clips, written witnesses, aligned word scores and unconstrained phoneme decoding. Scores are supporting evidence, not measurements of certainty. The decoder has dental-consonant and connected-speech weaknesses; close or identical fits cannot decide a reading.

| Half | Equal-word-count fits | Decision |
|---|---|---|
| 2.2 | البِيَعا -16.26; البَيعا -18.45 | Retain البِيَع, churches: the dictionary explicitly quotes this verse. The numerical lead is modest. |
| 3.1 | أَدماءَ طاعَ -27.36; أَدماءَ أَطاعَ -30.39 | Retain written طاع. Both clip decoders misdivide أدماء طاع as أدمى أطاع; independent phones do not settle the boundary. Both written witnesses, metre and the two-word fit support the shorter verb. The cards disclose the apparent alternative. |
| 3.2 | وَسطَهُ -16.49; وَسقَهُ -17.89 | Retain وسطه and written ذَرَعا, the calf. Both clip decoders and the independent trace are d-like; the dental score favours درعا, but neither that result nor the phones securely overturns the calf reading. Both cards state the consonantal uncertainty. |
| 4.1 | أُشُرٍ -15.35; أَشَرٍ -17.74 | Retain أُشُرٍ, supported by the dictionary and independent /u-š-u-r/ vowels. |
| 7.1 | بِعَينيَ -20.13; بِعَينَيَّ -23.57 | Retain singular بِعَينِيَ, supported by the written form and independent /n-i-a/ ending, rather than dual بِعَينَيَّ. |
| 8.1 | أُبينُهُمُ -17.57; أُبَيِّنُهُمُ -23.39 | Retain أُبينهم. The 5.82-point lead and independent phones support this form. |
| 11.1 | أَن -9.08; إِن -9.95 | Use إِن, if. Both clips and independent phones give initial i; the numerical difference under one point is inconclusive. |
| 14.1 | تَآوَوكُم -19.35; تَأَيَّوكُم -25.14 | Retain تآووكم, with the 5.79-point lead and both clips. |
| 25.2 | سَطَعا -19.78; سَقَعا -19.78; صَقَعا -19.78 | Follow performed سَقَعا, not printed سَطَعا. Both full transcripts, both clips and independent /s-a-q-a/ agree. All three fits are identical and uninformative. The dictionary permits struck; the firebrand striking is a possible construal with an implied object, not a claimed manuscript variant. Both reader layers give the written alternative and its meaning, shone. |
| 27.1 | مُكتَنِعاً -18.48; مُقتَنِعاً -19.82 | Retain مكتنعا on both clips and the written witness; the fit difference alone is too small. |
| 30.2 | نَخَعا -15.07; النَّخَعا -20.94 | Retain النخعا. The isolated fit favours indefinite نخعا, but full Audar, widened Audar and the independent connected double-n trace support the article after بيشة. |
| 32.2 | رُجُعا -16.39; رَجعا -16.71; رُجَّعا -17.91; رُجوعا -20.56 | Use passive تُرى الخيلُ, supported by the narrow vocalisation, independent u vowel and two-word fit. Retain short plural رُجُعا, lean/travel-worn; widened Audar and the independent trace support the written form against Cohere’s stretched رجوعا. |
| 34.1 | ضِنٍّ -7.8; ظَنٍّ -11.59 | Retain ضِنّ, what is treasured. Both clips give ظن and the independent consonant is indistinct; the written witnesses, sense and modest fit lead support ضن. Both cards qualify the sound. |
| 38.1 | أَبَدٍ -10.58; أَبَدٌ -10.58 | Retain أبدٍ after مذ, supported by the independent i ending; the two fits are tied. |
| 41.1 | غُيُراً -17.11; غُيوراً -21.76 | Retain short plural غُيُراً. Written text, narrow output, phones and fit support it; widened غيورا reflects a stretched recitation vowel. |
| 42.1 | تُفجَعُنَّ -20.72; تَفجَعَنَّ -23.49 | Retain nominative بيضتكم and passive تفجعن. The magnified printed text, narrow vocalisation and independent u vowels support them; the individual score gaps are not conclusive by themselves. |
| 48.2 | مُطلَعا -14.66; مُطَّلَعا -15.46; مَطلَعا -15.84 | Retain مُطَّلَعا on the written witness and sense. Scores are too close to decide the doubled consonant and vowel alone. |
| 49.2 | مُتبِعاً -16.53; مُتَّبِعاً -16.83; مُتَّبَعاً -19.04 | Retain مُتَّبِعاً then مُتَّبَعا, follower then leader. Independent vowels support the contrast; do not replace the first form from a near-tied single-word fit. |
| 51.1 | يُثمِرُهُ -24.76; يُثَمِّرُهُ -25.37 | Retain يُثَمِّرُه, develops/increases it. Independent phones support the doubled consonant; the fits are nearly tied. |
| 52.2 | عَمرِو القَنا -33.33; زَيدِ القَنا -35.99 | Retain performed عمرو القنا, confirmed by both full transcripts, clips and independent phones; al-Tunji prints زيد القنا. Both cards give the alternative and qualify the historical identification. |
| 54.1 | فَساوَروهُ -25.12; فَشاوَروهُ -28.56; فَثاوَروهُ -30.54 | Retain فثاوروه, supported by both full transcripts, both clips, independent θ and al-Tunji’s quotation from Ibn al-Shajari. The aligner’s preference for s is a dental-model failure here. |
| 56.2 | لِمَن -13.16; فَمَن -19.6 | Retain لمن on both clips and the 6.44-point lead. |
| 3.2 | دَرَعا -17.28; ذَرَعا -22.63 | Retain وسطه and written ذَرَعا, the calf. Both clip decoders and the independent trace are d-like; the dental score favours درعا, but neither that result nor the phones securely overturns the calf reading. Both cards state the consonantal uncertainty. |
| 32.2 | تُرى الخَيلُ -25.68; تَرى الخَيلَ -29.17 | Use passive تُرى الخيلُ, supported by the narrow vocalisation, independent u vowel and two-word fit. Retain short plural رُجُعا, lean/travel-worn; widened Audar and the independent trace support the written form against Cohere’s stretched رجوعا. |
| 42.1 | بَيضَتُكُم -20.2; بَيضَتَكُم -21.48 | Retain nominative بيضتكم and passive تفجعن. The magnified printed text, narrow vocalisation and independent u vowels support them; the individual score gaps are not conclusive by themselves. |
| 45.2 | مُطَّلِعاً -21.01; مُطَّلَعاً -23.47; مُضطَلِعاً -23.95 | Retain written مُضطَلِعا, bearing the burden. Both clips give مطلعا and the independent trace has adjacent t-like sounds. Both full/written evidence and possible assimilation support retention, but the d is not claimed to be securely audible. The paired cards disclose the apparent alternative. |
| 46.2 | عَضَّ -15.86; عَظَّ -18.61 | Retain عضّ, bit. Written witnesses and the modest fit lead support it; the decoders confuse the emphatic dental. |
| 52.1 | قَنانٍ -13.58; قِنانٍ -16.58; قُنانٍ -17.04 | Retain قَنان, with fatha clearly printed in the enlarged page and an independent /qa/ trace. The proper name is not changed to kasra/damma on general assumptions. |

## Final verification and timing

Final release **`80763a28650cdc3ae9aa4522641644618768a02ddf12b04d3a9e84b85e577bd9`** has **21 flagged halves**, against **22** in initial release `7bed7d64d424f0f2`; the changed 25.2 is retained in the review below. There are **112 narrow clips and 55 widened clips**, covering every flag plus selected textual and vowel variants. Exact saved transcript outputs are quoted below, including added words, symbols and machine hallucinations. A widened clip deliberately includes 0.4 seconds of context at each edge; words from a neighbouring half are not added to the text or the cue.

The text revision required five changed clip boundaries. The re-verification record byte-compared and reused **107 unchanged narrow clips and 50 unchanged widened clips**, and retranscribed the five changed clips of each kind. All final 112 narrow and 55 widened clips were then compared byte-for-byte with the edited master. The original narrow set remains saved under the initial release.

The refreshed 7.1 onset is **44.88 s**, following the preceding half’s **44.84 s** end. An initial independent excerpt with 0.4-second padding caught the preceding rhyme and failed its boundary guard without changing the canonical alignment; a 0.12-second excerpt separated it successfully. Other changes are 11.1 **75.58 s** onset, 25.2 **188.08 s** end and 42.1 **309.68 s** onset; 32.2 remains **236.04–239.60 s**. These are app-clock times.

| Half | Narrow Cohere, exact output | Widened Audar, exact output | Decision |
|---|---|---|---|
| 2.1 | (تَامَتْ فُؤَادِي بِذَاتِ الْجِزْعِ خَرْعَبَتُهُ) | أتمت فؤادي بذات الجزع خرعبة | The narrow final hu and widened initial أ are decoder additions. Retain تامت…خرعبة on the written text and continuous transcriptions. |
| 2.2 | مَرَّتْ تُرِيدُ بِذَاتِ الْعَذْبَةِ الْبِيَعَا | مرة تريد بذات العذبة البيع | Both recover the consonants; the dictionary and vowel review establish churches, البِيَع, as discussed above. |
| 3.1 | بمقلتي خاذل أدما أطاع لها | بمقلتي خاذل أدمى أطاع لها | Retain written طاع. Both clip decoders misdivide أدماء طاع as أدمى أطاع; independent phones do not settle the boundary. Both written witnesses, metre and the two-word fit support the shorter verb. The cards disclose the apparent alternative. |
| 3.2 | نبت الرياض تزجي وسطه درعا | نبت الرياض تزج وسطه درعا | Retain وسطه and written ذَرَعا, the calf. Both clip decoders and the independent trace are d-like; the dental score favours درعا, but neither that result nor the phones securely overturns the calf reading. Both cards state the consonantal uncertainty. |
| 4.1 | وواضح أشنب الأنياب ذي أسر | وواضح أشنبل لأنياب ذي أشر | Retain أُشُرٍ, supported by the dictionary and independent /u-š-u-r/ vowels. |
| 5.1 | جرت لما بيننا حبل الشموس فلا | جرت لما بيننا حبل الشموس فلا | Both clips agree; the unruly-camel halter is an image for her withholding commitment. |
| 5.2 | يأسا مبينا أرى منها ولا طمعا | لا يأسن مبينا أرى منها ولا طمعا | The widened initial لا belongs to the preceding half. Narrow output confirms the current half; keep the printed boundary. |
| 6.2 | (طيف تعمد رحلي حيث ما وضع) | طيف تعمد رحلي حيث ما وضع | حيث ما is only a decoder word split of حيثما. No added or omitted word. |
| 7.1 | (1) إني بعيني إذ أمت حمولهم | ووضع إني بعيني إذ أمت حمولهم | The widened opening ووضع is preceding-half context. Singular possessive and the independent boundary check support the current text and onset. |
| 7.2 | بطن السلو طحي لا ينظرن من تبعا | بطن السلوطان لا ينظرن من تبع طوبى | Both decoders misdivide the unfamiliar place السلوطح; the narrow output still recovers its consonants across السلو طحي. The ending طوبى is spurious. Retain the attested place and complete clause. |
| 8.1 | طورا أراهم وطورا لا أبينهم | طيرا أراهم و طيرا لا أبينهم | Narrow output recovers طورا twice. Widened طيرا is not supported by the continuous transcripts or sense; retain أُبينهم after the separate comparison. |
| 9.1 | بَلْ أَيُّهَا الرَّاكِبُ الْمُزْجِي مَطِيَّتَهُ | بل أيها الراكب المزديم طيته | Wide output merges المزجي مطيته. Narrow output and written witnesses preserve both words. |
| 9.2 | إلى الجزيرة مرتادا ومنتجعا | إلى الجزيرة مرتادا ومنتجعا | Both clips confirm the half. |
| 10.1 | أبلغ إيادا وخلل في صراتهم | أبلغ إيادا وخلل في سراتهم | Widened Audar restores سراتهم against narrow صراتهم; retain the attested leaders. |
| 11.1 | يَا لَهْفَ نَفْسِيَ إِنْ كَانَتْ أُمُورُكُمُ | يا لهف نفسي إن كانت أموركم شاءت | Both clips confirm إن. Widened شاءت is following-half شتى distorted at the padded edge. |
| 13.2 | أَمْسَوْا إِلَيْكُمْ كَأَمْثَالِ الدَّبَاسِ رَعَىٰ | أم سئوا إليكم كأمثال الدباس رعاء | Both clips merge الدبى سرعا. The written phrase, continuous transcriptions and independent word alignment preserve the young locusts rushing towards them. |
| 14.1 | أَبْنَاءُ قَوْمٍ تَأَوَّوْكُمْ عَلَىٰ حَنَقٍ | أبناء قوم تأووكم على حنق | Retain تآووكم, with the 5.79-point lead and both clips. |
| 17.2 | شُمَّ الشَّمَارِيخِ مِنْ تَهْلَانَ لَنْصَدَعَا | ثم الشمариح من تهلان لن صدع | The clipped and independent phone outputs are t-like in ثهلان. The attested mountain and full-recording evidence support θ; the cards state the consonantal uncertainty. شمّ الشماريخ and لانصدعا are also misdivided by Audar. |
| 19.1 | خزر عيونهم كأن لحظهم | خزر عيونهم كأن لحظة محتشمة | Narrow recovers the half. Widened extra letters and words at the end are not present as aligned words and are not accepted. |
| 19.2 | **حريق غاب ترى منه السناقط عا | اللهم حرق غاب ترى منه تسنا قطع | Both misdivide السنا قطعا; widened اللهم is a hallucinated prefix. Retain the continuous-transcript/written phrase describing flashes of fire. |
| 23.2 | [21] لا تفزعون وهذا الليث قد جمعا | لا تفزعون وهذا الليث قد جمع | Both recover the phrase; bracketed narrow numbering is decoder markup. |
| 25.2 | وَقَدْ تَرَوْنَ شِهَابَ الْحَرْبِ قَدْ سَقَعَ | وقد ترون شهاب الحرب قد سقعا | Follow performed سَقَعا, not printed سَطَعا. Both full transcripts, both clips and independent /s-a-q-a/ agree. All three fits are identical and uninformative. The dictionary permits struck; the firebrand striking is a possible construal with an implied object, not a claimed manuscript variant. Both reader layers give the written alternative and its meaning, shone. |
| 26.1 | فَاشْفُو غَلِيلِي بِرَأْيٍّ مِنْكُمُ حَصِدِ | فشفوا غليلي برأي منكم حصيد | Both preserve the lexical phrase; the stretched vowel in حصيد is not adopted over written حَصِد, firm and closely woven. |
| 26.2 | يصبح فؤادي له ريان قد نقعا | يصبح فؤادي له ريان قد نقع | Both confirm the half; final inflection is supplied from the text and rhyme. |
| 27.1 | وَلَا تَكُونُوا كَمَنْ قَدْ بَاتَ مُكْتَنِعًا | ولا تكونوا كمن قد بات مكتنعا | Retain مكتنعا on both clips and the written witness; the fit difference alone is too small. |
| 27.2 | إذا يقال له افرج غمة كنعة | إذا يقال له افرج غمة كنعا | The final ة in the narrow output is a rhyme-release error. Widened Audar restores كنعا. |
| 29.1 | فَاقْنَوْا جِيَادَكُمُ وَاحْمُوْا ذِمَارَكُمُ | فاقنوا جيادكم واحموا دماغكم واستر | Narrow confirms واحموا ذماركم; widened دماغكم is a decoder substitution and its trailing واستر comes from the next half. |
| 30.2 | (كَمَا تَرَكْتُمْ بِأَعْلَابِي شَتَنَّخَعًا) | كما تركتم بأعلى بشة النخاع | Retain النخعا. The isolated fit favours indefinite نخعا, but full Audar, widened Audar and the independent connected double-n trace support the article after بيشة. |
| 32.1 | أذكو العيون وراء السرح واحترسوها | سرع أذكى العيون وراء السرح واحترسوا | Narrow adds ها to واحترسوا; wide confirms the unextended verb and includes preceding context. Retain the independent half boundary. |
| 32.2 | حَتَّىٰ تُرَىٰ الْخَيْلُ مِنْ تَعْدَائِهَا رُجُوعًا | حتى ترى الخيل من تعدائها رجعا | Use passive تُرى الخيلُ, supported by the narrow vocalisation, independent u vowel and two-word fit. Retain short plural رُجُعا, lean/travel-worn; widened Audar and the independent trace support the written form against Cohere’s stretched رجوعا. |
| 33.2 | وَحِرْزِ أَهْلِيكُمُ لاَ تَهْلِكُوا هَلَعًا | وحرز أهليكم لا تهلكوها لعاف | Wide merges تهلكوا هلعا. Narrow and both witnesses recover the two words and the separate guarding clause. |
| 34.1 | فَإِنْ غُلِبْتُمْ عَلَى ظَنٍّ بِدَارِكُمُ | فإن غلبتم على ظن بداركم | Retain ضِنّ, what is treasured. Both clips give ظن and the independent consonant is indistinct; the written witnesses, sense and modest fit lead support ضن. Both cards qualify the sound. |
| 34.2 | فَقَدْ لَقِيتُمْ بِأَمْرِ الْحَازِمِ الْفَزَعَا | فقد لقيتم بأمر الحازم الفزع | Both confirm the half. |
| 36.2 | إِنْ يَظْهَرُوا يَحْتَوُوكُمْ وَالتِّلَادَ مَعًا | إن يظهر يحتوكم واتلاد معه | Wide merges word boundaries and loses the subject ending; narrow output preserves the entire conditional clause. |
| 38.1 | والله ما انفكت الاموال مذ ابد | والله من فكت الأموال منذ أبد | Retain أبدٍ after مذ, supported by the independent i ending; the two fits are tied. |
| 39.1 | يا قوم إن لكم من إرث أولكم | يا قوم إن لكم من إرث أولكم | Both confirm the half. |
| 39.2 | مجدا قد اشفقت ان يفنى وينقطع | مجدآ قد أشفقت أن يفنى وينقطع مال | Both confirm the phrase; widened مال is following-half context, not an extra word. |
| 40.1 | مَاذَا يَرُدُّ عَلَيْكُمْ عِزَّ أَوَّلِكُمْ | ماذا يرد عليكم عز أولكم | Both confirm the half. |
| 40.2 | إِنْ ضَاعَ آخِرُهُ أَوْ ذَلَّ وَاتَّضَعَ | إن ضاع آخره أو دل واتضع | Wide دل is a dental substitution for ذل; narrow and written witnesses agree on ذل. |
| 41.1 | يَا قَوْمِ لَا تَأْمَنُوا إِنْ كُنْتُمُ غُيُرًا | يا قوم لا تأمنوا إن كنتم غيورا | Retain short plural غُيُراً. Written text, narrow output, phones and fit support it; widened غيورا reflects a stretched recitation vowel. |
| 42.1 | (يَا قَوْمِ بَيْضَتُكُمْ لَا تُفْجَعُنَّ بِهَا (2) | يا قوم بيضتكم لا تفجعن بها | Retain nominative بيضتكم and passive تفجعن. The magnified printed text, narrow vocalisation and independent u vowels support them; the individual score gaps are not conclusive by themselves. |
| 45.1 | وَقَلِّدُوا أَمْرَكُمْ لِلَّهِ دَرُّكُمُ | وأقلدوا أمركم لله دركم | Narrow confirms وقلدوا; wide adds an alif not supported by the lexical form or continuous transcriptions. |
| 45.2 | رحب الذراع بأمر الحرب مطلعا | رحب الذراع بأمر الحرب مطلعا | Retain written مُضطَلِعا, bearing the burden. Both clips give مطلعا and the independent trace has adjacent t-like sounds. Both full/written evidence and possible assimilation support retention, but the d is not claimed to be securely audible. The paired cards disclose the apparent alternative. |
| 46.2 | (وَلَا إِذَا عَظَّ مَكْرُوهٌ بِهِ خَشَعَا ) | ولا إذا عظمك روح به خشع | Retain عضّ, bit. Written witnesses and the modest fit lead support it; the decoders confuse the emphatic dental. |
| 48.1 | مسهد النوم تعنيه أموركم | مسهد النوم تعنيه أموركم | Both confirm the half. |
| 48.2 | يروم منها إلى الأعداء مطلعا | يروم منها إلى الأعداء مطلعا | Retain مُطَّلَعا on the written witness and sense. Scores are too close to decide the doubled consonant and vowel alone. |
| 49.1 | مَنْ فَكَّ يَحْلُبُ هَٰذَا الدَّهْرَ أَشْطُرَهُ | من فك يحلب هذا الدهر أشطره | Both contract ما انفك into من فك. The continuous phrase and written witnesses support the negative construction; no word is removed. |
| 49.2 | يكون متبعا طورا ومتبعا | يكون متبعا طورا ومتبعا | Retain مُتَّبِعاً then مُتَّبَعا, follower then leader. Independent vowels support the contrast; do not replace the first form from a near-tied single-word fit. |
| 50.2 | مستحكم الرأي لا قحما ولا ضرعا | مستحكما رأي لا قحما ولا ضرعا | Wide splits مستحكم الرأي incorrectly; narrow and written witnesses preserve the adjective and its complement. |
| 51.1 | وليس يشغله مال يثمره | وليس يشغله مال يثمره | Retain يُثَمِّرُه, develops/increases it. Independent phones support the doubled consonant; the fits are nearly tied. |
| 51.2 | عنكم ولا ولد يبغي له الرفعة | ولا ولد يبغي له الرفاع | Narrow gives singular الرفعة and wide loses initial عنكم and stretches the plural. Retain attested الرِّفَع, the lofty ranks sought for a child; the complete half remains aligned. |
| 52.2 | عَمْرِ الْقَنَايَوْمَ لَاقَى الْحَارِثَيْنِ مَعًا | عمر القناويوم لاقى الحارثين مع إبليس | Both clips merge القنا يوم and wide appends unrelated إبليس. The performed name عمرو is retained with the printed زيد alternative disclosed. |
| 53.2 | (( دَمْ مِثْلِ جَنْبِكَ قَبْلَ اللَّيْلِ مُضْطَجَعًا ) | لمثل جنبك قبل الليل مضطجعا | Both misdivide دمّث لجنبك; independent phones preserve the sequence, though the dental is s-like. Retain the attested command to prepare a resting place, not the semantically broken decoder phrases. |
| 54.1 | فَثَاوَرُوهُ فَأَلْفَوْهُ أَخَا عَلَنِ | فثاوروه فالفوه أخا علل | Widened Audar restores علل against narrow علن. Retain فثاوروه on the evidence detailed above. |
| 56.2 | لمن رأى رأيه منكم ومن سمعه | لمن رأى رأيه منكم ومن سمعا | Widened Audar restores سمعا without the narrow spurious pronoun. Both give لمن, supported by the independent fit. |

All 112 performed addresses, the complete word sequence and the current manifest agree. The edition has **56 Arabic and English explanations, 112 English half-translations and 131 paired exact-span word notes**. The content and house-style checks pass with the documented بن notice and the audio upload deferred to batch publication. Typesetting checks and mobile/desktop proofs cover the halves marked by the kashida report.
