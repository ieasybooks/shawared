# لامية أبي طالب

## Recording, cut and extent

[Osama al-Nahari’s recording](https://www.youtube.com/watch?v=mzi-t_DZfdM) performs **110 distinct bayts, 220 half occurrences**, once in continuous order. The upload title quotes «ولما رأيت»; the actual opening is «خليلي ما أذني». There is no internal narration cut, omitted verse within al-Tunji’s 110-verse sequence, or performed repeat. The app uses the established name **لامية أبي طالب**.

The original-clock keep is **13.38–869.55 s** and the resulting duration **856.17 s**. It removes the introductory material and final non-poem tail. The first aligned word begins at app 0.60 s, original 13.98 s. A constant **+1.1 dB** gain gives **−20.7 LUFS / −1.4 dBTP**, with no dynamics processing. The cut and audio measurements are in `media/work/mzi-t_DZfdM/audio.json`; the plan is in `edition.json`.

**Direct playback was unavailable.** The review used the two complete automatic transcripts, the photographed printed editions and studio cards, every narrow Cohere and widened Audar half, variant comparisons, and unconstrained independent phone decoding. These are evidence with limits; none is described as direct listening or as an independent human reader.

## Printed witnesses and transmission

1. **Diwan Abi Talib**, from the recensions of Abu Haffan and Ali ibn Hamza, edited by **Muhammad Hasan Al Yasin**, Dar wa-Maktabat al-Hilal, first edition, **1421 AH / 2000**, **pp. 70–85**, 111 numbered bayts. [Title](https://archive.org/details/20191019_20191019/page/n1/mode/1up), [imprint](https://archive.org/details/20191019_20191019/page/n3/mode/1up), [opening p. 70](https://archive.org/details/20191019_20191019/page/n69/mode/1up), [ending p. 85](https://archive.org/details/20191019_20191019/page/n84/mode/1up). All sixteen page photographs and their apparatus were inspected.
2. **Diwan Abi Talib, amm al-Nabi**, collected and explained by **Muhammad al-Tunji**, Dar al-Kitab al-Arabi, first edition, **1414 AH / 1994**, **poem 49, pp. 63–74**, 110 numbered bayts. [Title](https://archive.org/details/20221025_20221025_1513/page/n0/mode/1up), [imprint](https://archive.org/details/20221025_20221025_1513/page/n1/mode/1up), [p. 63](https://archive.org/details/20221025_20221025_1513/page/n62/mode/1up), [p. 74](https://archive.org/details/20221025_20221025_1513/page/n73/mode/1up). All twelve page photographs were inspected. **This edition supplies `abyat_in_full=110` and the recorded order.** The modern editions draw on overlapping older transmission; they are not asserted to represent independent manuscript families.
3. **Ibn Hisham, al-Sira al-nabawiyya, I, pp. 272–280**, [opening](https://shamela.ws/book/23833/295), [ending and authenticity statement](https://shamela.ws/book/23833/303). At I.280 he explicitly says «هذا ما صح لي من هذه القصيدة، وبعض أهل العلم بالشعر ينكر أكثرها». His opening is «ولما رأيت», and his version is shorter. The editorial note at **I.279, n. 7** questions interpolation, particularly the wording «رب المشاكل». The subsequent identifications at **I.281–282** are used to check personal names rather than silently choosing between conflicting modern notes.
4. **Al-Baghdadi, Khizanat al-adab, II, pp. 59–76**, [opening discussion](https://shamela.ws/book/12732/528), [closing notes](https://shamela.ws/book/12732/545). His commentary quotes and discusses a version taken from al-Shami, explicitly distinguished from Ibn Hisham’s text. It supports the lexical and grammatical explanations, including **كُلِّفتُ** at II.73, the scale’s **شاهد** at II.71, and the competing **سَورة / سُورة** at II.74.
5. **Al-Salihi al-Shami, Subul al-huda wa-l-rashad, II, pp. 380–388**, consulted for the longer text and glosses. This is related to al-Baghdadi’s stated source, not another independent transmission counted to inflate agreement.
6. **Al-Zirikli, al-A’lam, IV, p. 166**, [Abu Talib](https://shamela.ws/book/12286/3464), for the new bilingual profile and the source-attributed date **3 before the Hijra / 620 CE**. The biography and both poem introductions acknowledge the old dispute over the extent of the authentic verse and distinguish that from the separate religious disagreement about Abu Talib’s faith.

Research is preserved in `media/research/lamiyyat-abi-talib/`: page photographs `diwan-n69.jpg`–`diwan-n84.jpg`, `second-n62.jpg`–`second-n73.jpg`, the enlarged final-verse crops, source transcriptions, full collation, classical commentaries, and photographed studio frames. OCR was a finding aid; page readings were checked against the photographs.

### Count reconciliation

| App / recorded verses | Al-Tunji | Al Yasin |
|---|---|---|
| 1–84 | 1–84 | 1–84 |
| No performed counterpart | — | 85, «وكنا بخير قبل تسويد معشر» |
| 85–90 | 85–90 | 86–91 |
| 91, «أقيم على نصر النبي محمد» | 91 | Absent from main text |
| 92–110 | 92–110 | 92–110 |
| No performed counterpart | — | 111, «كما قد أرى في اليوم والأمس جده» |

The source map and manually checked word substitutions are saved separately from the app text. `scripts/collate.py` compares the final text to both frozen transcriptions; it ignores harakat, so the vocalisation decisions below require the photographs and acoustic review. Al-Tunji’s 110 does not mean every other witness has 110, or that all 110 can safely be assigned to one historical occasion.

## Editorial decisions beyond automatic flags

- **2**: al-Baghdadi explains نهنه through thin, transparent cloth and interprets the passage through joint deliberation. The literal negative construction remains difficult. Both explanations distinguish that interpretation from a claim that the wording unambiguously praises private judgement.
- **8.2** قافل follows the complete transcripts, Al Yasin’s main text and the independent q-like onset. The shorter window scorer marginally prefers نافل (3.03); that score is not allowed to override the other evidence. Al-Tunji’s نافل is explained in the word card.
- **25.2** تجير بها حجاج leads the alternative تجيز بهم حجاج by **20.17**, supported by both continuous transcriptions. The text and interpretation describe Kinda granting protection, not merely leading pilgrims through.
- **27–28**: the long recension’s الرماح requires weapons in verse 27. The shorter Sira combines parts of this passage into a botanical context. Neither explanation silently transfers the tree gloss to the recorded spear-word; the larger textual disturbance remains explicit.
- **36.1**: the initial word comparison slightly favoured وإنا, but the independent phones and the fuller-context comparison favour وإني; the context lead is only **1.26**. Retain al-Tunji and the full transcripts, without calling the score decisive.
- **42–43**: the recorded name is retained as أُسَيد, supported by initial u-like phones in both occurrences. The score leads over أَسيد are only **1.79 / 0.39**. The card records the usual historical vocalisation rather than changing the performance to it.
- **44, 48, 52**: the person notes preserve the conflicting Uthman, Qunfudh and Abu Amr identifications. Ibn Ishaq’s identification of **Abu al-Walid as Utba ibn Rabi'a** prevents the wrong person being imported from another modern gloss. Abu Amr is not conflated with Abu Sufyan.
- **62.2**: Al Yasin prints إلى جدل and the isolated candidate scorer favours it by **11.55**. Both complete transcripts, the studio card and independent phones support **أُولي جدل**, agreeing with al-Tunji and the app’s grammatical description of the disputants. This is an explicit case where the numerical winner is not followed. المساجل leads مساحل by **4.56** and agrees with the printed meaning.
- **63.2**: the scorer prefers بآيل over بوائل by **2.60**, and by **2.46** in a fuller window. Independent phones instead have b-i-w-a-e-l, and the card and al-Tunji print **بوائل**. The retained w and the competing reading are documented in both layers.
- **70–73**: the translation preserves the speaker’s genealogical abuse. The commentary attributes it to his satirical voice and does not present enslavement or the alleged Indian mother as proven historical facts.
- **72.1**: the three candidate scores rank وسائط / وشائط / وشائظ at **−25.45 / −26.35 / −29.06**. Full, narrow and widened transcriptions give several incompatible endings, and the independent phones do not settle the last consonant. **وشائظ** remains the meaningful reading of both photographed editions and the studio card, with the uncertainty explicit in the word note. This is not reported as acoustic agreement.
- **77.2**: **أَلانَ** is al-Tunji’s printed, explicitly glossed metrical reduction of الآن. It is deliberately preserved and explained as “now”, not misread as the verb “softened”.
- **81.1**: corrected the draft passive to active **طَرَقَت**. The enlarged al-Tunji p. 71 photograph has fatḥa; **عظيمة** is its subject and **قصياً** its object. Active leads passive by **6.16**. The independent phone decoder is noisy in the consonants but has a-like vowels; it is not claimed to recover the complete word accurately. Both translations already expressed the active construction.
- **88.2**: independent phones give nominative endings in **حُسامٌ مُفرَدٌ**, agreeing with Al Yasin against al-Tunji’s accusatives. The English keeps **Zuhayr** in the second translated half where his name occurs. His maternal connection to Abu Talib follows the Sira’s identification of Atika.
- **90.1**: passive **كُلِّفتُ** agrees with al-Baghdadi’s explicit grammatical discussion and the independent doubled-l sequence. The candidate score alone separates it from active كَلِفتُ by just **0.52**. Recorded tanwin in **بأحمدٍ** is preserved as poetic declension of the normally diptote name.
- **92.2**: independent phones support **رَبُّ**, and رب leads ذب by **9.63**. Nevertheless **رب المشاكل** remains a problematic transmitted phrase. Both layers give a qualified rendering, name the alternative **ذب المشاكل**, and record the Sira editors’ interpolation caution. No secure authorship or theological inference is built on the phrase.
- **96–97**: the condition about fear of reproach is translated as written. The note distinguishes that poetic speaker from a resolution of the disputed historical question of Abu Talib’s faith.
- **100.2**: active **وَحَسَرَ** leads doubled passive وَحُسِّرَ by **8.65**; independent phones have h-a-s-a-r-a with decoder noise between consonants. The English now says that every aggressor **withdrew**, rather than “was thrust away”.
- **107.2**: independent t-u-q-a-s-i-r supports **تُقَصِّرُ**, leading the printed **تَقَصَّرُ** by **3.53**. Both fit the metre. **سَورة** has an a-like independent vowel and a **2.83** lead over سُورة, while both senses are explained. The photographs are not claimed to print the chosen first verb vowel.
- **109.2**: الطلى has only a **1.30** lead over الذرى. The full recording transcription and al-Tunji support necks; the card and word note disclose the competing upper-back reading. A small forced-alignment lead is not treated as proof.

### Metre and spelling

**Tawil; rawiy ل.** The opening sadr scans **خَليلَيْ / يَما أُذني / لِأَوْوَ / لِعاذِلي** = **فعولن / مفاعيلن / فعولُ / مفاعلن**. The central sadr at **40.1** scans **وَأَبْيَ / ضَ يُستَسقَلْ / غَمامُ / بِوَجهِهي** = **فعولُ / مفاعيلن / فعولُ / مفاعلن**, with the normal elision before the article and connected hā vowel. Those scansion forms are explanatory, not the stored orthography. Sustained rhyme vowels in the chant are not written as new pronouns or made into new words.

The house harakat fixer was run after the textual changes. The only four manual prompts are conventional **بنِ** between names at **25.2, 70.2, 72.1, 86.1**. They retain normal Arabic spelling. Every word card is matched against the exact final Arabic span; no two cards overlap.

## Alignment and complete clip verification

The full alignment contains **1,118 addressed words**. Rhyme tails were retained using 20 ms RMS windows at 10 ms steps, ending at the first 60 ms below −40 dBFS and never extending through the next onset. The per-half original/final ends and next onsets are recorded in the manifest. This envelope procedure checks audible energy and is not presented as a consonant recogniser.

### Additional review of widened outputs

Every unflagged widened half was also read alongside its narrow transcript and final text. Audar has additional segmentation and substitution errors which the Cohere-based flag list does not represent:

| Half(s) | Widened observation and decision |
|---|---|
| 2.1–2.2 | بشرك drops the ta marbuta of شركة, while نهنهن writes tanwin as another n. Both narrower/continuous readings and the photographed text support the retained words. |
| 4.2, 9.1, 10.1 | وقطاعوا, الأشعر and الأعضاء shorten or substitute parts of طاوعوا, الأشعرون and الأعضاد. Narrow transcription and the printed lexical context retain the final text; none is evidence of an omitted verse. |
| 6.2, 15.2 | عذب / المقولة and بظافر replace عضب / المقاول and بغافل. The other transcripts and the page support the sword, rulers and divine attentiveness. Independent phones for 6.2 and the alternate ماض reading were inspected. |
| 21.1, 26.1 | وتوقا فيهم and اجتمع misdivide or shorten وتوقافهم and اجتمعا. The latter is dual, agreeing with حليفان and شدّا; the full sequence and narrow clip are retained. |
| 29.1, 39.2, 41.1, 48.2, 69.1 | Audar repeatedly writes d for ذ/ظ in معاذ، الذمار، يلوذ، ليظعننا، ذحل. Those spellings are not independent proof of a performed variant. The narrow/full readings, sense and photographs retain the lexical words, without using the aligner’s known dental blind spot as a verdict. |
| 34.2, 35.2, 36.2 | Widened نهـو بالروايات…الصلاة, الأنكى بالمحامل and لتلبسن السياقنا garble otherwise recovered phrases. The comparison for الطعن over الضغن leads 9.25 at 35.2; all narrow clauses and the relevant printed images preserve the water-camels, staggering attacker and entangled swords. |
| 44.1–45.2, 50.1 | The wider decoder splits قنفذ, shortens dual verbs, writes أبيّ as أبين, and drops نا from يقسمنا. The narrower/full transcriptions retain those spans. The pronoun is explained as يقسم لنا; the written construction is not silently changed to match the decoder’s smoother sentence. |
| 51.2, 53.1, 55.1 | ثم جادلة, يعايش and ترعون are Audar substitutions for فمجادل، يعاش، ترعووا. فمجادل has an 11.54 comparison lead over بالأجادل; the other retained forms are supplied by the page and narrow/full context. |
| 61.1, 67.1–68.1, 71.2 | أخذ الكفي، منذ أبت، قصيم، استقائية and العذاب misdivide or replace أخذلْك في، من ذؤابة، قصي، السقاية and العدا. No new words are imported from these outputs. |
| 72.2–73.2, 75.2–76.1 | حلا حلي، ألأ محاف and تكون shorten or divide normal connected forms; وعجلتم substitutes ل for ز in عجزتم. The narrow readings and meaning preserve the current text. |
| 81.2–83.1 | إذا ما, لكن نأسى and لؤلؤ confuse the conditional response, لكنا أسى and the ancestral name لؤي. Printed grammar and the narrower/full transcriptions support the retained readings. |
| 87.1, 97.1, 98.2 | تطريفن adds a long-vowel spelling; لكن loses the ending of لكنا; الأباطيل expands the metrically shortened الأباطل. Chant length and familiar-word correction do not justify changing the page-supported forms. |
| 92.2, 104.1–106.2 | Audar merges لمن والاه and divides أيي / أيهم / منهم. The difficult رب المشاكل is discussed separately; these surrounding segmentation errors do not produce additional words in the edition. |
| 102.2–103.2, 108.2–109.2 | The decoder distorts خرادل، نعتلي، زاغوا، وجدت and الكلاكل. It also invents وأحمدوا الله before 108.2. The surrounding audio intervals, complete transcripts and narrow clips do not establish an extra invocation or verse. وجدت beats وحدبت by 14.86; the neck/back alternative at 109.2 remains qualified above. |

Widened clips often include the next or previous word on purpose. Unsupported completions such as بني خلدون after 66.1, فلا تكذبون after 74.1 and ومن أجمل before 93.2 are decoder additions. They are not appended to the text or made into cue entries. The separate 90.1 narrow “الآية 53” addition is documented with its exact interval below.

Final release: **`088a2b660418f85f95d3a47892a03f20a46fbb4bdfc92740907e469b8ce1a042`**. The initial release was `3ffe75a0e92bb28e`. The initial and final reports each have **57 flagged halves**, plus the separate **90.1** edge observation. After the textual corrections, all **220 narrow and 220 widened** PCM clips remained byte-identical; their actual transcripts were reused and compared against the revised Arabic. The new signature and all five release snapshots were refreshed. The review used **85 independently phone-decoded halves** and **81 fixed-window candidate comparisons**.

The following table records the exact final narrow and widened outputs for every flagged half and the two additional observations. An output quoted here is an ASR result, not a claim that the reciter used every word it prints. Unflagged half transcriptions are retained in the release directory; all 220 widened files were inspected against the text and source map.

| Half | App cue (s) | Narrow Cohere | Widened Audar | Decision |
|---|---:|---|---|---|
| 5.1 | 33.48–37.27 | وَقَدْ حَالَفُوا قَوْمًا عَلَيْنَا أَضِنَّةً | وقد حالفوا قوما علينا أضنة | Both transcribers give dad for written ظ. The two diwan pages support أظنة, men under suspicion, and the score gap is only 1.73. Retain the lexical reading with explicit consonant uncertainty in both word notes. |
| 7.2 | 53.54–57.18 | وَأَمْسَكْتُ مِنْ أَثْوَابِهِ بِالْوَصَائِرِ | وأمسكت من أثوابه بالوصائل قيامه | Widened Audar recovers الوصائل, followed by part of the next half. Cohere substitutes r for the rhyme l. The clothing term agrees with both editions and the continuous context; retain. |
| 8.1 | 57.32–60.61 | قياما مع المستقبلين رتاجه | قياما مع المستقبلين لتاجه | Both clips attach the tanwin of معاً to the following word. The separate phones include n after معا, and the same-length comparison favours معاً مستقبلين by 5.00. Retain the two words and their aligned spans. |
| 9.2 | 68.54–72.07 | بمقضى السيول من أساف ونائل | بمفضى السيول من أساف ونائل | Audar restores مفضى where Cohere gives مقضى. Both identify إساف ونائل; the varying initial vowel is not settled by spelling-only ASR. Retain the witnessed names, with the shortened Na'ila explained. |
| 10.2 | 75.76–79.06 | مخيسة بين السديس وبازليه | مختصة بين السديس وبازل | Cohere recovers مخيسة and Audar substitutes مختصة. The diwan apparatus identifies the competing محيسة as questionable; both continuous transcripts support خ. The extra final ي/ه is the lengthened rhyme, not an added pronoun. |
| 11.2 | 83.24–86.44 | بأعناقها معقودة كالعساكر | بأعناقها معقودة كالعثاكرين | Both clips turn العثاكل into a military-looking word. Independent phones retain θ at the middle and l at the end, matching the date-cluster image and printed reading. Retain the metrically shortened plural, not عساكر. |
| 13.2 | 98.58–102.38 | ومن ملحق في الدين ما لم نحاوله | ومن ملحق في الدين ما لم نحاو ليه | The difference is the prolonged final vowel written as an extra pronoun or a detached ليه. Both clips retain ملحق; it beats مفتر by 16.73 in the comparison. No extra word or half is present. |
| 17.2 | 130.14–133.93 | على قدميه حافيا غير ناعليه | على قدميه حافيا غير ناعلي | Both clips recover قدميه and حافياً غير ناعل, adding a written final ي/ه to the rhyme. The plural feet follow the recording and al-Tunji, versus singular قدمه in Al Yasin; no textual addition. |
| 18.2 | 137.58–141.19 | وَمَا فِيهِمَا مِنْ سُورَةٍ وَتَمَاثِلٍ | وما فيهما من صورة وتماثيل | Audar gives صورة while Cohere substitutes سورة. Audar expands the rare تماثل to familiar تماثيل. Retain the witnessed shortened plural; chanted vowel length does not by itself establish a different metrical form. |
| 20.2 | 153.46–156.92 | هِلَالٍ إِلَى مَفْضَى الشِّرَازِ الْقَوَابِلِ | إلال إلى مخض الشراج القوابل | Audar restores إلال and الشراج, while both decoders distort different parts of مفضى. The printed place-name and watercourse gloss fit the visible card and full context. Independent phones were checked; retain the named mountain and channels. |
| 22.1 | 165.34–168.56 | وَلَيْلَةِ جَمْعٍ وَالْمَنَازِلِ مِن مِنَنٍ | وليلة جمع والمنازل من منا وما | Audar restores the place-name منى where Cohere gives منن; its final وما belongs to the next half. Retain the printed vowelless-long-ya spelling and the distinct Jam' and Mina names. |
| 23.2 | 176.30–180.07 | سِرَاعًا كَمَا يَفْزَعْنَ مِنْ وَقْعِ وَابِلِهِ | صراعا كما يفزعنا من وقع وابله | The clips retain the action and rainfall comparison, with extra letters at the rhyme. Audar’s صراعا is a consonant substitution for سراعا; the independent phone pass and witnessed sense support rapid movement. No extra pronoun. |
| 27.2 | 208.04–211.82 | وَإِنْفَاذُهُمْ مَا يَتَّقِي كُلُّ نَابِلِيهِ | وإن فادهم ما يتقي كلنا بليه | Cohere recovers the clause but expands the rhyme; Audar divides إنفاذهم and كل نابل incorrectly. Retain the long recension’s weapon imagery, rather than importing the shorter Sira’s tree interpretation. The words are individually anchored. |
| 28.1 | 212.02–215.66 | وَمَشِّهُمُ حَوْلَ الْبِسَارِ وَسَرْحُهُ | ومشيهم حول البسال وسرته وشبته | Audar restores البسال where Cohere gives البسار, then distorts سرحه. The full transcriptions, phone comparison and printed botanical context support the retained words. This passage’s larger recension differences are documented separately. |
| 28.2 | 215.68–219.34 | وَسِبْرِكُهُ وَخْدَ النَّعَامِ الْجَوَافِلِ | وشبرقه واخذ النعام الجوافلي | Audar restores شبرقه while Cohere loses ش and ق; the candidate wins 9.32 over the alternative tree-word. وخد is the ostrich gait, not the decoder’s واخذ. Keep the witnessed plant and gait. |
| 29.2 | 223.88–227.69 | وهل من معيد يتق الله عادليه | وهل من معيد يتقي الله عادليه يطع | Both clips give معيد, and the independent phone decoder gives a d-like consonant. The printed معيذ is the protector required by the surrounding appeal; retain it with the recorded consonant explicitly qualified. عادل beats عاذل by 6.91 and is retained. |
| 31.2 | 239.38–243.08 | وَنَظْعَنَ إِلَّا أَمْرُكُمْ فِي بَلَابِلِهِ | ونضعنا إلا أمركم في بلابل | Both recover the intended clause; Audar substitutes ض for ظ in نظعن and Cohere adds a rhyme pronoun. Printed نظعن means leave the dwelling and supplies the oath’s sense. The half ends before the next opening. |
| 32.2 | 247.08–250.55 | وَلَمَّا نُطَاعِن دُونَهُ وَنُنَاظِرِيهِ | ولما نطاع دونه ونناظره ونسأله | Both clips distort the closing weapon verb into نُناظر. The candidate comparison favours نُناضل over printed alternative نُناصل by only 1.57; independent phones do not securely distinguish them. Retain the Sira/al-Tunji form with the limit disclosed in its word card. |
| 34.1 | 258.20–261.77 | وَيَنْهَضَ قَوْمٌ فِي الْحَدِيدِ إِلَيْكُمُوهُ | وينهض قوم في الحديد إليكم نهوض | Cohere writes the sustained إليكمُ as إليكموه. Widened Audar recovers إليكم and the next half’s نهوض; there is no extra object pronoun. Keep the written mīm vowel and correct half boundary. |
| 35.1 | 265.98–269.84 | وَحَتَّىٰ يُرَادُ الظِّغْنِ يَرْكَبُ رَدْعَهُ | وحتى يراد الضغن يركب ردعه من الضغط | Changed ترى ذا to يُرى ذو. Both ASRs run the sequence into يراد; independent phones have j-o-r-aa and support a passive. Al-Tunji prints يرى ذو, the Sira ترى ذا, while the studio card mixes يرى ذا. The passive nominative is grammatical; the score difference alone is not decisive. |
| 37.2 | 284.48–288.95 | أخي ثقة حامل حقيقة باسلي | إذا كان في دع أخ ثقة حامل حقيقة باسلي | The decoders split حامي الحقيقة as حامل حقيقة. The phones preserve h-a-m-i followed by the next article, and the comparison favours حامي by 2.66. The noun means what is owed protection; retain the word boundary and note the segmentation error. |
| 40.2 | 308.38–312.39 | ((حِمَالُ الْيَتَامَى عِصْمَةٌ لِلْأَرَامِلِ) | ثمال اليتامى عصمة للأرامل | Widened Audar restores ثمال, correcting Cohere’s حمال. Both recover the remaining words. The refuge metaphor and exact word are supported by both diwan commentaries and al-Baghdadi. |
| 42.2 | 324.50–328.61 | إلى بغضنا وجزأنا لآكليه | إلى بغضنا وجزآنا لآكلي | Both transcripts give one verb. The upload caption and four cue transcriptions support «وَجَزَّآنا», “the two cut us into pieces”, and the comparison at 325.79–327.51 s favours its dual pronunciation. Al-Tunji p. 67 prints it with Usayd and his group. Al Yasin p. 75 n. 54 records the same verb in the Sira, where the pair is Usayd and his firstborn. Al Yasin’s main text has «وَجْزاً بأكلة آكل». |
| 43.2 | 332.96–336.60 | جزاء مسيء لا يؤخر عاجليه | جزاء مثيئ لا يؤخر عاجلي وعثرة | The lexical sequence is recovered; the decoders expand the sustained final rhyme and Audar begins the next name. Retain عاجل and the current end before the next half. |
| 47.2 | 363.84–367.65 | لكيلاهما صاعا بكيل المكايل | نكل لهما صاعا بكيل المكايل | Audar restores نكل لهما, which Cohere splits as لكيلاهما. The grain-measuring metaphor is printed in both witnesses and explicitly explained in the cards. Keep the two words. |
| 49.2 | 379.90–383.66 | فنادِ أبا عمرو بنا ثم خاتليه | فناجي أبا عمرو بنى ثم خاتليه | Audar restores فناج where Cohere substitutes فناد. The previous half establishes repeated private plotting, and the printed imperative deliberately echoes it. Rhyme expansion is not a pronoun. |
| 50.2 | 387.66–391.36 | بَلَا قَدْ نَرَاهُ جَهْرَةً غَيْرَ حَائِلِهِ | بلى قد نراه جهرة غير حائلي | Both recover جهرة غير حائل, with only the extended ending altered. Keep al-Tunji’s حائل, meaning an intervening barrier, rather than Al Yasin’s خاتل. No missing half. |
| 51.1 | 391.42–395.26 | أضاف عليه بغضنا كل تلعة | أضاق عليه بغضنا كل تلعث | Audar restores أضاق, while Cohere substitutes أضاف. The form is a causative declarative verb, not an interrogative; both bilingual readings were corrected accordingly. The final ة/ث is a decoding substitution. |
| 54.1 | 416.10–419.62 | أعتبة لا تسمع بنا قول كاسح | أعتبة لا تسمع بنا قول كاسح حسني | The clips give كاسح for كاشح. The independent phone pass has an affricate-like ش sequence, and the witnessed word means a concealed enemy. The opening أعتبة is retained; the comparison with وعتبة is only .75 and is not proof of its vowel. |
| 54.2 | 419.74–423.60 | حسود كذوب مبغض ذي دغاوره | حسر كدوب مبغض ذي ذغاو ليه وقد | The reciter prolongs the rhyme; both clips substitute its terminal l or alter segmentation. The printed دغاول means hidden malice and fits the adjacent accusations. Retain the meaningful attested word; the phone decoder is not reliable at every rhyme consonant. |
| 58.1 | 446.38–450.05 | وَأَعْلَمُ أَلَّا غَافِلٌ عَن مَسَاءَةٍ | وأعلم ألا غافل عن مساء كفار | The written sequence أن لا is pronounced with assimilation and transcribed ألا. It is the lightened أن followed by negation, not a new exclamatory particle. Preserve the witnessed syntax and separate words. |
| 59.2 | 458.66–462.66 | سواء علينا والرياح بها طل | سواء علينا والرياح بها طليه يخبرون | Both clips split بهاطل into بها طلي/بها طل. The witnessed rain-word is one word, anchored as such; the phones confirm the connected sequence. No separate طلي is added. |
| 60.2 | 466.18–470.22 | شفيق ويخفي عارمات الدواخر | شفق ويخفي عار مات الدواخلي | Audar recovers الدواخل while splitting عارمات. The full context contrasts apparent care and hidden intentions; عارمات leads the competing عارقات by 6.17. Keep the attested phrase. |
| 62.1 | 478.40–482.25 | وَلَا يَوْمَ خَصْمٍ إِذْ أَتَوْكَ أَرِدَّةً | ولا يوم خصم إذ أتوك ألذة أولي | Cohere gives أردة and Audar ألذة. Both editions’ ألدة names stubborn disputants, and the independent phone pass was checked. Retain the lexical form and explain it; the full phrase continues as أولي جدل. |
| 63.1 | 486.08–488.96 | أَمُطْعِمُ إِنَّ الْقَوْمَ سَامُوا كَخُطَّةٍ | أمطعم إن القوم ساموك خطة | Audar restores ساموك خطة from Cohere’s ساموا كخطة. The three aligned words and printed phrase support the original segmentation; no added word or omitted verse. |
| 64.2 | 497.80–501.48 | عقوبة شر عادلا غير آدل | عقوبة سر عادلا غير آدري بمن | Both transcripts and independent phones lean to d in عاجلاً and آجل. This yields عادلاً غير آدل, whose second term does not sustain the sense of swift rather than deferred punishment. Retain the jim pair printed in both editions and the studio card as an explicit editorial restoration, with the acoustic limit in both layers. |
| 65.2 | 505.62–509.51 | له شاهد من نفسه حق عادليه | له شاهد من نفسه حق عادل | Audar recovers the exact words and Cohere only expands the ending. The commentary review corrects the sense: شاهد is the scale’s pointer, not testimony supplied by the opponents’ deeds. The Arabic itself remains as performed. |
| 68.2 | 528.62–532.34 | وَنَحْنُ الدُّرَىٰ مِنْهُمْ وَفَوْقَ الْكَوَاهِنِ | ونحن الذرى منهم وفوق الكواهل | Audar restores الذرى and الكواهل where Cohere gives الدرى and الكواهن. The raised-summit/shoulder comparison and both printed witnesses support those words. No textual revision. |
| 69.2 | 536.28–540.12 | وَلَا حَالَفُوا إِلَّا سِرَارَ الْقَبَائِلِ | ولا حالفوا إلا شرار القبائل بني | Audar restores شرار from Cohere’s سرار, carrying the first word of the next half into its wider window. The hostile superlative fits both sources and the continuous transcription; retain. |
| 74.2 | 573.96–577.82 | فَلَا تُشْرِكُوا فِي أَمْرِكُمْ كُلَّ وَاغِنِينَ | فلا تشركوا في أمركم كل واغل | Widened Audar recovers the final واغل from Cohere’s واغنين. The uninvited guest is the standard gloss in both commentaries. The ending is a single rhyme, not a plural suffix. |
| 77.1 | 594.72–598.10 | وَكُنْتُمْ قَدِيمًا حَقْبَ قِدْرٍ فَأَنْتُمُ | وكنتم قديما حطب قدر فأنتمو | Audar restores حطب from Cohere’s حقب. The recorded قديماً حطب beats the other recension’s حديثاً خطف by 24.42. The firewood image is required by the following pots and cauldrons. |
| 77.2 | 598.12–602.14 | ألان خطاب أقدر ومراجل | الآن حطاب أقدر ومراجلي | Audar restores حطاب while Cohere gives خطاب. The opening ألان is retained as al-Tunji’s explicit metrical reduction of الآن, not the verb “softened”. Its note prevents the ambiguous spelling being read as a different word. |
| 79.1 | 610.16–614.73 | فَإِنْ يَكُ قَوْمٌ سَرَّهُمْ مَا صَنَعْتُمُوهُ | فإن يكو قوم سرهم ما صنعتمو | Both clips expand the prolonged صنعتمُ as صنعتموه/صنعتمو. The next half begins distinctly; no extra object pronoun is supported. Preserve the written ending and existing timing. |
| 81.1 | 626.42–629.86 | وَلَوْ طَرَقَتْ لَيْلًا قُصَيًّا عَظِيمَةٌ | ولو طرقت ليلا قصيا عظيمة | Additional vowel audit: corrected طُرِقَت to طَرَقَت. The enlarged al-Tunji p. 71 page and the clause’s subject عظيمة require active grammar; active leads passive by 6.16. Independent phones are consonant-noisy but a-like in the vowels. The new release preserves the performed half and updates the alignment signature. |
| 83.2 | 644.70–648.28 | فلا بد يوما مرة من تزايله | فلا بد يوما مرة من تزايد | Cohere recovers تزايل with an extended ending; Audar gives تزايد. Independent phones preserve j-o-l, supporting the printed separation-word and rhyme l. Retain تزايل. |
| 85.2 | 659.88–663.64 | وَجَدْنَا لَعَمْرِي غِبَّهُ غَيْرَ طَائِلِهِ | وجدنا لعمري غبه غير طائليه سوى | Both recover the whole clause and expand its rhyme. The recording’s غبه غير طائل leads the competing عيشه غير زائل by 21.13. The explanation correctly concerns the unhelpful outcome of kinship claims. |
| 86.1 | 663.80–667.40 | سواء رهطا من كلاب ابن مرة | سوى أن رهطا من كلاب ابن مرة براد | Audar restores سوى أن رهطاً, which Cohere compresses into سواء رهطاً. Each word is aligned and the exception prepares the loyal kinsmen’s praise. بن between names keeps conventional spelling. |
| 86.2 | 667.52–671.04 | براء إلينا من معقة خاذره | براء إلينا من معقة خادلة بني إسرائيل | Both recover معقة, then alter the closing consonant or vowel. The printed خاذل names the deserter and fits the exception to kinship violation. The wider clip’s later بني إسرائيل is an erroneous rendering of the following بني أسد, not part of this half. |
| 87.2 | 674.56–678.12 | إذا لم يقل بالحق مقول قائليه | إذا لم يقل بالحق مقلقا إليه فنعمة | Cohere recovers مقول قائل with a prolonged ending; Audar merges them. Both words and their separate timed spans remain. The final syllables are not an added possessive pronoun. |
| 88.2 | 682.18–686.19 | زهير حسام مفرد من حمائله | زهير حسام مفرد من حمائله | Changed حساماً مفرداً to حُسامٌ مُفرَدٌ. The independent phones give an u/n ending for both words and Al Yasin prints the nominatives; al-Tunji has accusatives. The narrow flag itself is the repeated written rhyme ending, not evidence for a possessive pronoun. |
| 89.1 | 686.42–690.21 | أَسَمُّ مِنَ السُّمِّ الْبَهَالِينِ يَنْتَمِي | أسم من السم البهال لينتمي إلى | Both clips confuse ش with س and disturb البهاليل. The phone pass preserves the sequence b-a-h-a-l-i-l, and البهاليل leads الطوال by 4.15. Retain the printed generous-lords expression; first consonants are not decided by ASR spelling alone. |
| 90.1 | 694.30–698.32 | لَعَمْرِي لَقَدْ كُلِّفْتُ وَجْدًا بِأَحْمَدٍ - الآية 53 | لعمري لقد كلفت وجدا بأحمد | Additional edge observation: the actual narrow output appends “الآية 53” after an otherwise correct half. Widened Audar has no such phrase. The narrow clip ends at 698.37 s, before the next word’s 698.60 s onset; this is unsupported model-added text, not evidence for an omitted verse or a crossed boundary. Changed كلفت to passive كُلِّفتُ: al-Baghdadi explicitly prescribes the doubled passive and independent phones support it; the numerical lead alone is only .52. |
| 94.2 | 729.26–733.08 | يوالي إلها ليس عنه بذاهليه | يوالي إلها ليس عنه بذاهبي | The clips recover the recorded ذا beginning, then alter the rhyme. بذاهل is attested in Al Yasin and the continuous recordings, versus al-Tunji’s بغافل. The word note records the source alternative. |
| 95.2 | 736.98–740.45 | وأظهر دينا حقه غير ناصريه | وأظهر دينا حقه غير ناصريه فور | Both clips turn ناصل into ناصر. Independent phones preserve final l at the sustained ending, and the printed word means unfading. Retain ناصل; it is not the familiar “helper” word. |
| 99.1 | 763.28–766.34 | رجال كرام غير ميل انما هم | رجال كرام غير ميل نما هم | Both clips divide نماهم incorrectly. The candidate comparison leads the altered alternative by 13.39, and independent phones preserve n-a-m followed by h. The subject is the fathers in the next half, which the bilingual explanation makes explicit. |
| 99.2 | 766.36–770.72 | إلى الغر آباء كرام المخاصر | وهم إلى الغر آباء كرام المخاطر دفعا | Both clips corrupt the final consonant of المخاصل; some comparisons prefer ح over خ by only 2.56. The independent decoder has x at 769.493 s, confidence .672, supporting al-Tunji’s blade-word. Retain خ with uncertainty disclosed, not a claim of unanimous acoustic evidence. |
| 101.1 | 778.22–781.63 | شباب من المضطربين وهاشم | شباب من المطلبين وهاشم كبير | Audar restores المطلبين from Cohere’s المضطربين. Independent phones retain the l/b sequence; the recorded clan-name is distinct from the other recension’s المطيبين alliance. Both layers explain that difference. |
| 101.2 | 781.70–785.00 | كبيض السيوف بين أيدي الصياطل | كبيض الثيوف بين أيدي الصياقلي | Audar recovers الصياقل where Cohere gives الصياطل. The familiar blade-polishers match the sword simile and printed witnesses; the independent phone output also ends in l. Retain. |
| 107.2 | 827.06–830.82 | تقصر عنها ثورة المتطاولين | تقصر عنها سورة المتطاول كأن | Changed تَقَصَّر to تُقَصِّر on the independent t-u-q-a-s-i-r sequence and a 3.53 comparison lead. Both forms fit the opening foot; metre cannot decide the vowel. سَورة has an independent a-like vowel and a 2.83 lead over سُورة, but the rival’s power/rank alternatives remain explained. |

## Fixed-window comparison ledger

Scores are model fit values, not probabilities. Higher is the better fit within a single comparison; a lead below 2 is inconclusive, and unequal word counts or vowel-length blind spots prevent mechanical selection. The table preserves all candidates, including cases where other evidence overrides the numerical winner. All times use the edited app clock.

| Address / comparison | Window (s) | Candidates and scores |
|---|---:|---|
| 2.2.v2 | 13.48–13.94 | نَهنَهٍ **-10.27**; نَهنَهَةٍ **-16.04** |
| 2.2.v5 | 15.32–16.63 | البَلابِلِ **-17.48**; التَّلاتِلِ **-28.19** |
| 3.1.v6 | 19.98–21.44 | فيهِمُ **-15.11**; عِندَهُم **-31.44** |
| 5.1.v5 | 35.88–37.27 | أَضِنَّةً **-19.15**; أَظِنَّةً **-20.88** |
| 6.1.v4 | 43.34–44.12 | بِسَمراءَ **-25.22**; بِصَفراءَ **-31.55** |
| 6.2.v2 | 46.38–46.66 | ماضٍ **-12.09**; عَضبٍ **-13.41** |
| 8.1.v2 | 57.96–59.38 | مَعاً مُستَقبِلينَ **-26.94**; مَعَ المُستَقبِلينَ **-31.94** |
| 8.2.v4 | 62.24–62.78 | نُسكَهُ **-14.38**; حَلفَهُ **-28.02** |
| 8.2.v6 | 63.40–64.33 | نافِلِ **-15.82**; قافِلِ **-18.85** |
| 10.2.v1 | 75.76–76.52 | مُحَيَّسَةً **-22.31**; مُخَيَّسَةً **-23.40** |
| 12.2.v2 | 91.40–92.80 | بِسوءٍ أَو مُلِحٍّ **-30.71**; بِشَرٍّ أَو مُلحِقٍ **-40.62** |
| 13.1.v5 | 96.80–98.16 | بِمَعيبَةٍ **-17.88**; بِغَميمَةٍ **-35.21** |
| 13.2.v2 | 98.96–99.46 | مُلحِقٍ **-10.99**; مُفتَرٍ **-27.72** |
| 17.1.v5 | 128.72–129.99 | وَطأَةً **-16.47**; رَطبَةً **-17.75** |
| 17.2.v2 | 130.58–131.34 | قَدَمِهِ **-18.46**; قَدَمَيهِ **-19.69** |
| 19.1.v1 | 141.40–141.68 | وَمَن **-7.16**; وَما **-7.95** |
| 25.2.v1 | 192.18–194.08 | تُجيرُ بِها حُجّاجَ **-29.22**; تُجيزُ بِهِم حُجّاجُ **-49.39** |
| 26.1.v5 | 198.20–198.78 | اِجتَمَعا **-23.57**; اِحتَلَفا **-27.30** |
| 26.2.v4 | 202.24–203.76 | الوَسائِلِ **-30.18**; الذَّلائِلِ **-38.93** |
| 28.2.v1 | 215.68–216.70 | وَشِبرِقِهِ **-26.12**; وَسَلَمِهِ **-35.44** |
| 29.2.v6 | 226.54–227.69 | عادِلِ **-17.30**; عاذِلِ **-24.21** |
| 32.1.v4 | 244.94–245.30 | نُبزى **-9.82**; نُجزى **-13.60**; نُبرى **-13.84**; نَبرَأُ **-19.43** |
| 32.2.v4 | 249.10–250.55 | وَنُناضِلِ **-21.93**; وَنُناصِلِ **-23.50** |
| 35.1.v2 | 266.76–267.90 | يُرى ذا الضِّغنِ **-42.86**; يَرى ذا الضِّغنِ **-44.54**; يَرى ذو الضِّغنِ **-44.70**; تَرى ذا الضِّغنِ **-45.50**; يَرى ذو البَغيِ **-47.81** |
| 35.2.v2 | 270.22–270.72 | الطَّعنِ **-20.07**; الضِّغنِ **-29.32** |
| 36.1.v1 | 273.78–274.30 | وَإِنّا **-14.86**; وَإِنّي **-19.07** |
| 37.1.v2 | 281.94–282.40 | فَتىً **-18.61**; اِمرِئٍ **-19.80** |
| 37.2.v3 | 286.40–286.76 | حامي **-11.01**; حامِلِ **-13.67** |
| 38.2.v2 | 293.46–294.00 | وَتَأتي **-20.28**; وَنَأتي **-22.75** |
| 40.2.v1 | 308.38–308.92 | ثِمالِ **-18.29**; رَبيعِ **-21.50** |
| 42.2, superseded comparison | 326.72–328.61 | بِنا لِآكِلِ **-24.30**, بِأَكلَةِ آكِلِ **-40.22**. Neither candidate tests the approved verb. The fourth word of the corrected half is «لِآكِلِ». |
| 44.2.v2 | 341.16–341.70 | أَطاعا **-15.20**; أَطاعَ **-15.20** |
| 45.1.v1 | 344.06–344.96 | أَطاعا **-21.17**; أَطاعَ **-21.17** |
| 46.1.v3 | 353.10–353.62 | لَقينا **-15.68**; لَهينا **-17.80** |
| 46.2.v5 | 358.36–359.70 | يُجامِلِ **-14.02**; يُمايِلِ **-24.86** |
| 47.1.v2 | 360.18–360.80 | يُلقَيا **-17.28**; يَلقَيا **-18.77**; يُقتَلا **-27.11** |
| 48.1.v5 | 369.94–371.59 | غَيرَ بُغضِنا **-38.46**; غَيرَ مُغضَبٍ **-45.28** |
| 49.2.v6 | 382.44–383.66 | خاتِلِ **-19.92**; حامِلِ **-22.24** |
| 50.2.v6 | 390.16–391.36 | حائِلِ **-31.11**; خاتِلِ **-31.95** |
| 51.2.v5 | 397.90–399.49 | فَمَجادِلِ **-11.35**; بِالأَجادِلِ **-22.89** |
| 54.1.v1 | 416.10–416.72 | أَعُتبَةَ **-24.07**; وَعُتبَةَ **-24.82** |
| 57.2.v4 | 444.40–444.82 | عَنكُم **-16.83**; عَنهُم **-20.28** |
| 58.2.v1 | 450.14–450.76 | كَفاكَ **-10.94**; كَذاكَ **-17.47** |
| 60.1.v1 | 462.68–463.50 | يُخَبِّرُنا **-24.85**; تُخَبِّرُنا **-29.06** |
| 60.2.v3 | 467.72–468.50 | عارِماتِ **-16.86**; عارِقاتِ **-23.03** |
| 62.2.v1 | 482.40–482.62 | إِلى **-11.84**; أُولي **-23.39** |
| 62.2.v5 | 484.36–485.83 | المُساجِلِ **-18.92**; المُساحِلِ **-23.48** |
| 63.2.v5 | 492.42–493.80 | بِآيِلِ **-22.70**; بِوائِلِ **-25.30** |
| 64.2.v3 | 499.16–501.48 | عادِلاً غَيرَ آدِلِ **-25.15**; عاجِلاً غَيرَ آجِلِ **-28.71** |
| 66.1.v3 | 510.60–511.30 | أَحلامُ **-13.95**; أَخلاقُ **-19.88** |
| 69.2.v1 | 536.28–536.52 | وَلا **-8.36**; وَما **-12.86** |
| 71.2.v5 | 553.32–555.24 | طِملٍ وَخامِلِ **-21.46**; طِفلٍ وَحامِلِ **-26.73** |
| 72.1.v1 | 555.26–555.94 | وَسائِطُ **-25.45**; وَشائِطُ **-26.35**; وَشائِظُ **-29.06** |
| 74.1.v1 | 570.44–570.90 | أَعَبدَ **-16.76**; فَعَبدَ **-20.62** |
| 77.1.v2 | 595.48–596.62 | قَديماً حَطبَ **-20.34**; حَديثاً خَطفَ **-44.76** |
| 79.2.v1 | 614.88–616.16 | سَتَحتَلِبوها **-31.80**; سَيَحتَلِبوها **-36.65** |
| 82.2.v5 | 639.54–640.99 | المَطافِلِ **-28.36**; المَعاطِلِ **-29.79** |
| 85.2.v3 | 661.32–663.64 | غِبَّهُ غَيرَ طائِلِ **-39.26**; عَيشَهُ غَيرَ زائِلِ **-60.39** |
| 88.2.v2 | 683.04–683.74 | حُسامٌ **-14.35**; حُساماً **-17.27** |
| 89.1.v4 | 687.86–688.86 | البَهاليلِ **-23.16**; الطِّوالِ **-27.31** |
| 90.1.v3 | 695.64–696.32 | كُلِّفتُ **-19.96**; كَلِفتُ **-20.48** |
| 92.2.v3 | 714.32–715.42 | والاهُ رَبَّ **-20.05**; وَلاهُ رَبَّ **-20.05**; والاهُ ذَبَّ **-29.68** |
| 94.2.v5 | 731.70–733.08 | بِذاهِلِ **-27.84**; بِغافِلِ **-31.79** |
| 98.1.v6 | 757.94–759.25 | مُكَذَّبٌ **-23.69**; مُكَذِّبٌ **-25.38** |
| 99.1.v5 | 765.54–766.34 | نَماهُمُ **-12.54**; غَناهُمُ **-25.93** |
| 99.2.v5 | 769.18–770.72 | المَحاصِلِ **-26.26**; المَخاصِلِ **-28.82** |
| 100.2.v1 | 774.50–775.18 | وَحَسَرَ **-9.96**; وَحُسِّرَ **-18.61** |
| 101.1.v3 | 779.20–780.20 | المُطَّلِبينَ **-21.82**; المُطَيَّبينَ **-25.42** |
| 102.1.v4 | 787.20–787.68 | فيهِ **-13.88**; عَنهُ **-18.63** |
| 104.1.v3 | 801.26–801.70 | الضِّغنِ **-24.68**; الظُّلمِ **-31.71** |
| 107.1.v2 | 823.62–823.94 | مِنّا **-10.17**; فينا **-10.87** |
| 107.2.v3 | 828.52–829.04 | سَورَةُ **-19.78**; سُورَةُ **-22.61** |
| 109.1.v1 | 838.86–839.34 | وَجُدتُ **-20.76**; وَحَدِبتُ **-35.62** |
| 109.2.v3 | 843.68–844.38 | بِالطُّلى **-22.67**; بِالذُّرى **-23.97** |
| 42.1.v4 | 322.60–323.04 | أُسَيدٌ **-14.23**; أَسيدٌ **-16.02** |
| 43.1.v4 | 330.52–331.20 | أُسَيداً **-16.20**; أَسيداً **-16.59** |
| 107.2.v1 | 827.06–827.74 | تُقَصِّرُ **-14.91**; تَقَصَّرُ **-18.44**; تَقصُرُ **-18.82** |
| 35.1.passive | 266.76–267.90 | يُرى ذا الضِّغنِ **-42.86**; يُرى ذو الضِّغنِ **-43.02**; يَرى ذو الضِّغنِ **-44.70**; تَرى ذا الضِّغنِ **-45.50** |
| 36.1.context | 273.78–275.00 | وَإِنّي لَعَمرُ **-29.09**; وَإِنّا لَعَمرُ **-30.35** |
| 63.2.context | 491.82–493.80 | فَلَستُ بِآيِلِ **-27.81**; فَلَستُ بِوائِلِ **-30.27** |
| 81.1.final | 626.84–627.36 | طَرَقَت **-20.73**; طُرِقَت **-26.89** |

## Bilingual edition and release checks

The edition has **110 individual Arabic explanations, 110 English explanations, 220 separately translated halves and 256 exact paired lexical cards**. The poet has a sourced biography in both languages. A second editorial pass checked the translations against the final readings, corrected the scale image at 65, the declarative causative at 51, and the nominative and active/passive readings. Historical identifications were checked against Ibn Ishaq instead of copied indiscriminately from one modern commentary.

`final-audit.py` checks the final Arabic/manifest signature, exact release snapshots, every addressed aligned word, the complete 220-entry plan and timeline, both language layers, non-empty half translations, exact paired note spans, and every narrow/widened PCM clip against the master. Scoped `content:check` and the house harakat check are required before the batch ledger marks this edition verified. Audio upload remains a separate batch publication step.

Ibn Ishaq in Ibn Hisham I, p. 272, writes «فلما خشي أبو طالب دهماء العرب أن يركبوه مع قومه» and «تعوّذ فيها بحرم مكة». The gathering at the Kaaba comes from verse 7. His text opens at the recording’s third verse. Ibn Hisham I, p. 280, says «وبعض أهل العلم بالشعر ينكر أكثرها». Al-Tunji, poem 49, pp. 63–74, places the poem in the Shi'b during the boycott and prints the performed 110-verse order. Al Yasin numbers 111, with a different selection. Al-Baghdadi II, p. 59, glosses «النهنه» through fine cloth and says «الرأي الجيد يكون بمشاركة العقلاء». At 6 Al Yasin p. 70 has «بصفراء» and glosses it as a bow. Al-Suhayli, quoted by al-Baghdadi II p. 61, compares the forefathers to kings and allows that the sword came to Abd al-Muttalib as a gift. Ibn Hisham I p. 272 n. 1 says «ولم يكونوا ملوكاً». At 8 Al Yasin’s text on p. 70 prints «قافل». Ibn Hisham I p. 273, al-Baghdadi II p. 61 and al-Tunji p. 64 print «نافل». Al Yasin p. 71 identifies a Yemeni tribe and gives «الرخامى وهو نبت» as a variant; al-Tunji p. 64 calls the group unshorn pilgrims. The two readings of the ornaments are on the card. See evidence/recording-excerpts.txt for the released Osama al-Nahari master and the actual clips at 5.1 and 8.2 (33.40–37.35 and 60.80–64.41 s). The phonetic comparisons are those documented in the frozen dossier.

[Ibn Hisham I, p. 272](https://shamela.ws/book/23833/295) · [p. 280](https://shamela.ws/book/23833/303) · [Al-Tunji, p. 63](https://archive.org/details/20221025_20221025_1513/page/n62/mode/1up) · [p. 64](https://archive.org/details/20221025_20221025_1513/page/n63/mode/1up) · [Al Yasin, p. 70](https://archive.org/details/20191019_20191019/page/n69/mode/1up) · [p. 71](https://archive.org/details/20191019_20191019/page/n70/mode/1up) · [Al-Baghdadi II, p. 59](https://shamela.ws/book/12732/528)

[Ibn Hisham I, p. 273](https://shamela.ws/book/23833/296) · [Al-Baghdadi II, p. 61](https://shamela.ws/book/12732/530)

At 17 al-Baghdadi II, p. 62, gives two accounts of «موضع قدميه», including Abraham standing on the stone when he raised the foundations. Al-Tunji p. 65 glosses «المشعر الأقصى: عرفة», «الشراج … مسيل الماء», «جمع: ليلة المزدلفة» and Kinda’s alliance with Bakr. At 25 he and Ibn Hisham I p. 274 print «تجيز بهم». His gloss «تنقلهم وتمرّ بهم» means to take the pilgrims through. Al Yasin p. 73 prints «تجير بها», granting protection, as in the release, and records the Sira reading in n. 31 (clip 25.2, 192.10–196.13 s). His p. 66 prints «سمر الرماح مع الظبا» and describes the shorter Sira’s omission between 27 and 28. Ibn Hisham I p. 274 has «وحطمهم سمر الصفاح وسرحه». Note 7 glosses «الحطم: الكسر», and n. 9 records «الرماح» in other manuscripts. Ibn Hisham I p. 275 and Al Yasin p. 73 give «عاذل» at 29, while al-Baghdadi II p. 63 and al-Tunji have «عادل».

[Al-Tunji pp. 64–66](https://archive.org/details/20221025_20221025_1513/page/n64/mode/1up) · [p. 66](https://archive.org/details/20221025_20221025_1513/page/n65/mode/1up) · [Al Yasin p. 73](https://archive.org/details/20191019_20191019/page/n72/mode/1up) · [Ibn Hisham I, pp. 274–275](https://shamela.ws/book/23833/298) · [Al-Baghdadi II, p. 62](https://shamela.ws/book/12732/531)

[Ibn Hisham I, p. 274](https://shamela.ws/book/23833/297) · [Al-Baghdadi II, p. 63](https://shamela.ws/book/12732/532)

Al-Tunji pp. 66–67 explains «نبزى: نغلب ونقهر» at 32. Al Yasin p. 74 prints «نبرا … ونناصل», explaining the first only conditionally in n. 39 («وإن صحّت رواية الأصل فهي من البراءة»). He glosses the second as fighting with swords («بالمناصل وهي السيوف»). Al-Baghdadi II, pp. 64–65, compares armour to «صلصلة الماء في المزادات» at 34 and glosses 35, «خرّ لوجهه على دمه». His p. 66 identifies the defender of 37, «وأراد بصاحب هذه الصفات الفاضلة محمداً». Al-Bukhari, Istisqa', no. 1008, records Ibn Umar quoting 40 as Abu Talib’s poetry («سمعت ابن عمر يتمثل بشعر أبي طالب»). This particular attribution has a witness beyond the complete ode.

[Al-Tunji p. 66](https://archive.org/details/20221025_20221025_1513/page/n65/mode/1up) · [p. 67](https://archive.org/details/20221025_20221025_1513/page/n66/mode/1up) · [Al Yasin p. 74](https://archive.org/details/20191019_20191019/page/n73/mode/1up) · [Al-Baghdadi II, pp. 64–66](https://shamela.ws/book/12732/535) · [Al-Bukhari, no. 1008](https://shamela.ws/book/1376/1612)

Al-Tunji p. 71 identifies «عظيمة» in 81 as «النائبة العظيمة» that arrives at night, and «المطافل» in 82 as women with children. His p. 72 gives «القذى: ما يدخل في العين», «الحسام: السيف القاطع» and «أخت القوم عاتكة بنت عبد المطلب». Ibn Ishaq in Ibn Hisham I, pp. 281–282, gives Zuhayr’s mother as Atika. In 88 al-Tunji’s accusatives make the sword an image of his bearing, whereas Al Yasin and the recording use nominatives. Both make Zuhayr himself the sword.

[Al-Tunji pp. 71–72](https://archive.org/details/20221025_20221025_1513/page/n70/mode/1up) · [p. 72](https://archive.org/details/20221025_20221025_1513/page/n71/mode/1up) · [Ibn Hisham I, pp. 281–282](https://shamela.ws/book/23833/305) · [Al-Baghdadi II, pp. 71–72](https://shamela.ws/book/12732/541)

Al-Tunji p. 69 calls Abu Sufyan’s passing «متكبراً», glosses «المساجل: المباري والمعارض في الخصومة» (62) and «الوائل: الناجي» (63). The speaker at 60 is unnamed. The address to Abu Sufyan begins at 56. Al Yasin p. 79 takes the concealed ill will to be Mut’im’s, «يعني مطعم بن عدي». Al-Tunji assigns 64 to the two clans. Al Yasin p. 79 has «إلى جدل» and «بآيل» where al-Tunji and the performed text have «أولي جدل» and «بوائل». In al-Baghdadi II, pp. 70–71, Nawfal in 64 is ibn Khuwaylid and the witness in 65 the tongue of the balance, «له أي للميزان شاهد أي لسان».

[Al-Tunji pp. 69–70](https://archive.org/details/20221025_20221025_1513/page/n68/mode/1up) · [Al Yasin p. 79](https://archive.org/details/20191019_20191019/page/n78/mode/1up) · [Al-Baghdadi II, p. 70](https://shamela.ws/book/12732/539) · [p. 71](https://shamela.ws/book/12732/540) · [Ibn Hisham I, p. 281](https://shamela.ws/book/23833/304)

Ibn Ishaq, in Ibn Hisham I, p. 281, identifies the Ghayatil as «من بني سهم». Al-Tunji p. 70 calls the genealogical insult in 70 «إهانة وإذلال لهم», and records «مَحبوة» alongside «مجنونة». His explanation of 72 is «الوشائظ: السفلة», with «وسائط» in the Sira. The saved clip at 555.18–558.86 s and the original comparison leave the last consonant indistinct. His p. 71 names the Basus war of Bakr and Taghlib at 75, a butcher missing the joint at 76, and «كنتم قديماً متحدين حول قدر واحدة» at 77. At 78 he takes the strongholds to be the ravine, «في حبس واحد وهو الشعب». This is his account of the occasion. The same page describes the she-camel whose udder is tied at 79.

[Al-Tunji pp. 70–71](https://archive.org/details/20221025_20221025_1513/page/n69/mode/1up) · [p. 71](https://archive.org/details/20221025_20221025_1513/page/n70/mode/1up) · [Ibn Hisham I, p. 281](https://shamela.ws/book/23833/304) · [Al-Baghdadi II, p. 71](https://shamela.ws/book/12732/540) · [Released recording](https://audio.shawared.com/lamiyyat-abi-talib/osama-al-nahari.050b6903ff46.m4a)

Al-Baghdadi II, p. 73, specifies «كلفت بالبناء للمفعول والتشديد» and gives Abu Talib’s sons as Muhammad’s ‘brothers’. Al Yasin p. 83 also reports «أراد بني هاشم كلهم». The extra pledge at 91 comes from al-Tunji p. 72 and the recording. At 92 the released form is «ربّ المشاكل» (clip 713.10–717.13 s). The gloss in Ibn Hisham I, p. 279 n. 7, cautiously suggests «العظيمات من الأمور» and questions interpolation; n. 6 notes the omission in witness A. Al-Baghdadi has «ذبّ المشاكل … الدفع». Al Yasin p. 84 has a substantially different second half. At 94 Al Yasin p. 84 prints «بذاهل». His n. 117 gives «ليس عنه بغافل» for both Ibn Hisham I p. 280 and the Khizana. Al-Tunji also prints «بغافل». Al-Tunji p. 73 reads 95 as a wish for victory. The sworn condition in Ibn Hisham I, p. 280, and al-Tunji pp. 72–73 makes public reproach of the elders its stated obstacle.

[Al-Tunji pp. 72–73](https://archive.org/details/20221025_20221025_1513/page/n71/mode/1up) · [Al Yasin pp. 83–84](https://archive.org/details/20191019_20191019/page/n82/mode/1up) · [p. 84](https://archive.org/details/20191019_20191019/page/n83/mode/1up) · [Ibn Hisham I, p. 279 nn. 6–7](https://shamela.ws/book/23833/302) · [p. 280](https://shamela.ws/book/23833/303) · [Al-Baghdadi II, p. 73](https://shamela.ws/book/12732/542)

Al-Tunji p. 73 explains «ميل … الجبان», «المخاصل … السيف القاطع» and «الغُرّ: السادة الأشراف» in the image of ancestry. Ibn Hisham I, p. 280, and Al Yasin p. 84 have «المحاصل» at 99. Al Yasin p. 84 prints «المطلبين» and identifies the sons of al-Muttalib. Its n. 124 cites the Sira’s «المطيبين». Al-Tunji p. 73 also prints «المطيّبين» and cites Ibn Habib on the allied clans in n. 101. Al-Baghdadi II, p. 74, records «السورة بالضم المنزلة وبفتح السين السطوة». Al-Tunji p. 74 and Al Yasin p. 85 give necks in 109, against Ibn Hisham I, p. 280, «بالذرى والكلاكل». Compare the released clips for 107.2 and 109.2 (826.98–830.90 and 842.40–846.29 s). Al-Tunji ends here, while Al Yasin p. 85 prints an additional verse after «يوم التجادل».

[Al-Tunji pp. 73–74](https://archive.org/details/20221025_20221025_1513/page/n72/mode/1up) · [p. 74](https://archive.org/details/20221025_20221025_1513/page/n73/mode/1up) · [Al Yasin pp. 84–85](https://archive.org/details/20191019_20191019/page/n84/mode/1up) · [Ibn Hisham I, p. 280](https://shamela.ws/book/23833/303) · [Al-Baghdadi II, p. 74](https://shamela.ws/book/12732/543)

Ibn Ishaq’s identifications in Ibn Hisham I, p. 282, include «عثمان بن عبيد الله», «قنفذ بن عمير», «قرظة بن عبد عمرو» and «أبو الوليد عتبة بن ربيعة». Al Yasin pp. 76–77 instead names Uthman ibn Shayba ibn Abd al-Dar and Qunfudh ibn Amr ibn Asad, and prints «أبو عمرو بن أمية» for 48. At 52 his scholion p. 78 suggests Ibn al-Walid ibn al-Mughira, while the Sira and the explicit address «أعتبة» at 54 support Utba. At 42 al-Tunji p. 67 prints the dual verb «وجزّآنا» and explains «جزّأ: قطع إلى أجزاء». The two subjects here are Usayd and his group. The Sira has «أسيد وبكره», Usayd and his firstborn. Al Yasin p. 75 n. 54 quotes that different subject with the same verb, while his own main text has «وَجْزاً بأكلة آكل», glossed p. 76 «سريعاً». Al-Tunji identifies Khalid at 43 as «أحد أبناء أسيد». Al Yasin p. 77 explains the construction in 50 «يريد يقسم لنا». The variant names are given on their own cards.

[Ibn Hisham I, p. 282](https://shamela.ws/book/23833/305) · [Al Yasin pp. 76–77](https://archive.org/details/20191019_20191019/page/n75/mode/1up) · [p. 77](https://archive.org/details/20191019_20191019/page/n76/mode/1up) · [p. 78](https://archive.org/details/20191019_20191019/page/n77/mode/1up) · [Al-Tunji pp. 67–69](https://archive.org/details/20221025_20221025_1513/page/n67/mode/1up)

The release cue lies in evidence/42.2-324.20-328.91.wav and the uploader’s corresponding caption is saved as evidence/nahari-source-341s-storyboard.png. The coordinator records the basis for the corrected reading in coordinator/verse-decision.json. [Performer’s caption at 341 s](https://www.youtube.com/watch?v=mzi-t_DZfdM&t=341s) · [Al-Tunji p. 67](https://archive.org/details/20221025_20221025_1513/page/n66/mode/1up) · [Al Yasin p. 75, main text and n. 54](https://archive.org/details/20191019_20191019/page/n74/mode/1up) · [Ibn Hisham I p. 276](https://shamela.ws/book/23833/299)
