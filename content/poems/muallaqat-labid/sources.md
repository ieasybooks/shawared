# Labid's Muallaqa — editorial record

## Recording and extent

- Proposal **3** in the approved batch: [Osama al-Nahari, «عفت الديار محلها فمقامها | معلقة لبيد | ملحنة»](https://www.youtube.com/watch?v=WjeCk3fPcTM), uploaded 2022-08-19.
- Original duration **830.288 s**; retain **2.34–830.288 s**. This removes the opening blank interval while leaving approximately half a second before speech. The last spoken half ends at original **829.19 s** by the alignment; the existing recording's decay is retained through its end. No spoken introduction, internal cut, omitted recorded half or repeat.
- Plain gain **−1.4 dB**; encoded master **827.95 s**, **−20.1 LUFS**, **−4.1 dBTP**. No compression or tempo change. Original source SHA256: `86b294b3d1116db6989165e2ce9d5158f6bdefcd0e97074c5815162c6380660c`.
- **88 distinct bayts, 176 performed halves and 778 aligned written words.** The explicit original-order plan is in `media/work/WjeCk3fPcTM/edition.json`. Alignment was computed in two portions, divided at **411.91@44.1** on the app clock (original **414.25 s**). This division lies inside a silence and is not an audio cut.
- Review used independent full Cohere and Audar transcriptions, a separate Cohere transcription of every half, widened Audar excerpts, word fits, independent phoneme traces and inspected source-page images. **Direct personal listening was unavailable.** The dossiers distinguish written readings from what the machine evidence can establish acoustically.

## Written witnesses

1. **Al-Tabrizi, *Sharh al-qasa'id al-'ashr*, al-Matba'a al-Muniriyya, 1352 AH, printed pp. 129–176.** [Shamela, opening](https://shamela.ws/book/37488/128) · [closing](https://shamela.ws/book/37488/175). The complete commentary was read, and the poem's heads were separated from illustrative quotations. The register contains **89** bayts when the optional verse introduced by «ويروى بعده» is included. The unrecited optional verse begins «إن يفزعوا تلق المغافر» on p. 173. The following Antarah chapter is excluded.
2. **Al-Zawzani, *Sharh al-mu'allaqat al-sab'*, Columbia copy catalogued as Cairo, Matba'at al-Sa'ada, 1925.** [Opening, PDF leaf 95](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/95) · [closing, leaf 123](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/123) · [PDF](https://dlib.nyu.edu/files/books/columbia_aco001333/columbia_aco001333_lo.pdf). All **29 page images**, PDF leaves **95–123**, were inspected. The printed labels run **91–96, then 93–108, then 113–119**: labels 93–96 repeat and 109–112 are skipped. For ambiguous citations below, the PDF leaf is supplied. Verse numbering restarts on each page; the **88** total is a count of the poetic heads, not the last printed parenthesis.
3. **Ibn al-Anbari, *Sharh al-qasa'id al-sab' al-tiwal al-jahiliyyat*, printed p. 592**, [Shamela 124335/583](https://shamela.ws/book/124335/583), consulted for the performed variant at **79.1**. He expressly attributes «يعطي العشيرة حقها وحقيقها» to al-Asma'i's transmission. This corroborates the exact half recovered by both full transcriptions and both local decoders.

Research is under `media/research/muallaqat-labid`. The Zawzani PDF is shared with `media/research/muallaqat-zuhayr/zawzani-columbia.pdf`; the Labid directory retains every inspected image. `tabrizi-verse-register.txt` is a mechanically extracted working register, whose obvious digital typos are not silently treated as authentic variants. `zawzani-verse-register.txt` is an editorial register of the inspected heads in house spelling, not an OCR witness. `scripts/collate.py` was run against both registers; `collation-map.json` records every sequence correspondence.

**`abyat_in_full: 88` refers to this Zawzani printing.** Every one of its 88 bayts is performed, in the same order. Relative to the Tabrizi register, 41 and 42 exchange order; the optional helmet verse after performed 81 is absent; and the late counsel/trust/house sequence differs. The exact map is 1–40 → 1–40, 41 → 42, 42 → 41, 43–81 → 43–81, then performed 82–88 → Tabrizi **83, 85, 86, 84, 87, 88, 89**. Performed 67 «رفعتها» is **present** in Tabrizi p. 166; the missing digital half-separator must not be mistaken for an omitted bayt.

The explanations and translations are original editorial writing informed by both commentaries. They preserve the shift from abandoned human homes to thriving wildlife, the two extended animal narratives, the bereaved cow's struggle, and the movement from individual pleasure and service to tribal responsibility. The wording at 79 is not treated as a licence for arbitrary injustice: the commentaries differ between a trusted leader negotiating collective claims and one surrendering his own share, and both layers state that distinction. At 85 the singular builder is God in Zawzani's explanation and may be the guiding leader in Tabrizi's; this difference remains explicit.

## Metre, variants and acoustic limits

The metre is **kamil**, rawiy **mim**; the following h and a belong to the rhyme extension. Manual scansion of the opening sadr gives **متفاعلن متفاعلن متفاعلن**: «عَفَتِدْدِيا / رُمَحَلْلُها / فَمُقامُها». The middle check at **39.2** gives **متْفاعلن متْفاعلن متفاعلن**: «إِنْنَلْمَنا / يا لا تَطي / شُسِهامُها», with idmar in the first two feet. Metre was not inferred from the upload title alone.

Meaningful performed variants are retained where the witnesses differ. These include **السحاب** at 4.1 (al-Asma'i in Tabrizi p. 132); **حين** at 12.1; **ولشر** at 20.2; **وإذا** at 23.1; **خف** at 24.2; feminine **محفوفة ... يظلها** at 35.1; **غمامها** at 41.2 against Zawzani's ظلامها; **تبلد / تؤاماً** at 45; **ذهلت** at 46.1 (al-Asma'i in Tabrizi p. 155); **توجست رز** at 47.1; **من الحتوف** at 51.2; **يعتلق** at 56.2; **وصبوح** at 60.1 (Ibn Kaysan in Tabrizi p. 162); **بادرت ... حين** at 61; **الحي** at 63.1; **ذي هبوة** at 64.1; **وشله** at 67.1; **عندي** at 72.2; **أجسامها** at 73.2; **الجنيب** at 75.1; the complete alternative 79.1; masculine **يميل** at 82.2; **بأوفر** at 84.2; singular **فبنى** at 85.1; and **يميل مع العدو لئامها** at 88.2. The register comparison identifies source spellings, including digital errors, separately from these editorial decisions.

At **28.2**, dual **جزآ** is supported by Tabrizi, the independent phone sequence and an **11.29-point** fit advantage over Zawzani's nominal جزءاً. At **32.2**, the initial /a/ supports **أسنامها**, the smoke's crests; the score alone is only 3.44 points ahead of إسنامها. At **64.1**, the place noun **مرتقَباً** has /a/ in the independent trace and leads the participle by 3.07. Small margins are supporting evidence, not decisive hearings.

Several consonants remain uncertain. The cards explicitly discuss **فغلا** (6.1), **سبطاً** (31.1), **غبس** (38.2), **أفرط** (54.1), and **أفظعت** (86.1). The editions' **يشب** (31.2), **شلوه** (38.1) and **جشامها** (78.2) are retained where the acoustic streams are closer to s than sh; the last is an explicit correction to the apparent consonant in the performance. At **79.2**, both full and clipped transcriptions and the independent phones suggest d, while the written witnesses have the established **مغذمر**. That correction is disclosed in both cards; the score's dh blind spot is also noted rather than using it to certify d on its own. **كساب** at 52.1 has support for s, but the case vowel a/i is not acoustically resolved. No missing word was editorially inserted.

The alignment's weak score for **ذي** at 29.1 is a known difficulty with dh. The full transcriptions retain the expression «إلى ذي مرة», and the word occupies its own interval. A low fit is not treated as proof of an omitted word.

## Release verification

Final text/manifest signature: **`8de9ce580f6616d36aaf792aeea2276698d2e989e05467618de7f061926a59f0`**. The Arabic text, manifest, alignment and narrow/widened reports have remained on this signature throughout the review.

- **176** halves transcribed independently; **57** flagged halves, each adjudicated below.
- **85** widened Audar excerpts: all flags plus **28** selected variants/edge checks.
- All **176 narrow + 85 widened clips** byte-checked against their exact master intervals.
- One verifier edge notice at **58.2** is a textual split of **وافيت** as «وا فيت». The wider clip restores the word, so it does not require a timing edit.
- **88** individual explanations in each language, **176** English half-translations, and **303** exact paired word-note addresses.
- The scoped content and house-style checks pass apart from the pending audio-upload notice. Static app-font/kashida proofs at **390 px and 760 px** were inspected: no wrapped halves or visible overlaps/clipping. These are typography checks, **not native playback tests**.

Raw evidence: `media/work/WjeCk3fPcTM/{intake.json,audio.json,edition.json,align.json,verify.log,variant-scores.json,phones.json,integrity.json,transcript.txt}` and `releases/8de9ce580f6616d3`. The permanent tables below include the actual decoder strings, including failures, rather than cleaned paraphrases.


### All final verifier flags

| Half | Narrow Cohere, actual output | Widened Audar, actual output | Decision |
| --- | --- | --- | --- |
| 1.2 | [ بِمِنَن تَأَبَّدَ غَوْلُهَا فَرِزَامُهَا | بمننت أبد غولها فرجمها | Both excerpts misdivide the tanwin of «بمنى» and vary the last place name. The continuous Cohere recovers «فرجامها»; both commentaries identify Ghawl and Rijam. Retain the attested names and the existing four tokens. |
| 4.2 | وَاذْكُرْ رَوَاعِدِ جَوْدُهَا فَرِهَامُهَا | وادخل رواعد جودها فرهامها | Both clipped decoders misdivide «ودق الرواعد». The full transcripts recover the rain/thundercloud sequence, and both commentaries explicitly define ودق. Retain; no evidence of a missing word or displaced edge. |
| 7.2 | (1) عوذا تأجل بالفضاء بها مهاجر | عذنت أجزل بالفضاء بهامها | Cohere splits «بهامها» and adds a phantom «مهاجر»; widened Audar recovers the closing noun but disrupts «عوذاً تأجل». The full transcripts and printed explanations support the newborn animals gathering. Keep the complete half. |
| 9.2 | (1) كففن تعرض فوقهن وسامها | كيف فانتعرض فوقهن وشامها | The wide clip restores sh in «وشامها», although it misdivides «كففاً». Both continuous transcripts support the tattoo sequence. Keep the attested plural and sh; do not turn the pigment image into a decoration unrelated to tattooing. |
| 13.1 | من كل محفوف يضل عصيهم | من كل محفوف يضل عصيه | Both clips spell «يضل», but independent phones give a voiced interdental /ð/ after yu. The 3.37-point fit in favour of يضل is not decisive; “a cover shades its poles” is the printed syntax and sense. Retain يُظِلّ; the paired card discloses the acoustic disagreement. |
| 14.2 | وَظِبَاءَ وَجْرَةَ عُقَّفًا أَرْآمُهَا | وضبأ وجرة عطفا أرآمها | Widening restores «عطفاً» in place of Cohere's «عقفاً». The editions describe the animals turning towards their young. Preserve the attested word and exact division of the place name and animal plural. |
| 15.2 | ((أَجْزَاعُ بِي شَتَأْثُلُهَا وَرِظَامُهَا ) | أجزاع بيشة أثلها ورضا مها | The wide reading recovers Bisha and athl and only separates the suffix in «رضامها». The narrow stream's «بي شتاثلها» is a boundary error in text decoding, not in the audio timeline. Retain the two landscape nouns and place name. |
| 16.1 | بَلْ مَا تَذَكَّرُ مِنْ نَوَارَ وَقَدْ نَأَثَّ | بل ما تذكر من نوارى وقد نأت | Widened Audar gives «وقد نأت», clearing the narrow th for final t. Keep the printed verb and the existing half boundary. |
| 18.1 | (بِمَشَارِقِ الْجَبَلَيْنِ أَوْ بِمُحَجَّرِهِمْ) | بمسارق الجبلين أو بمحجر | The narrow clip attaches a phantom suffix to «بمحجر». The wider clip restores the name, despite a sh/s error in مشارق. Both full transcripts support the four-word sequence; retain. |
| 19.1 | فَصُوائِطٌ إِن أَيْمَنَتْ فَمِظَنَّةٌ | فصوائق إن أيمنت فمظنة | The wide clip restores the place name «صوائق». The narrow t-like ending is not a new attested place. Retain the source name and conditional syntax. |
| 20.2 | وَلَشَرُّ وَاصِرِ خُلَّةٍ صَرَّامُهَا | ولشر واصلي حلة صرامها | Both streams recover «ولشر»; their failures concern l/r in واصل and kh/h in خلة. Zawzani prints the negative judgement; Tabrizi records it beside ولخير. Preserve the performed reading and its matching interpretation. |
| 22.1 | بطليح أسفار تركنا بقيتها | بطليح أسفار تركنا بقية | The widened clip removes the false suffix on «بقية». Both streams spell the pronounced linking vowel in «تركنَ» as an alif. Keep the feminine plural verb whose subject is journeys, without adding a first-person plural suffix. |
| 25.1 | أو ملمع وسقت لأحق بلاحه | أو ملمع وسقت لأحق بلاحة | The transcripts repeatedly divide «لأحقبَ لاحه» as لاحق بلاحه. The written commentaries identify the white-flanked wild ass and explain the wasting verb. Alignment gives the entire five-token sequence; preserve the source division. |
| 26.1 | (يَعْلُو بِهَا حَدَبَ الْإِكَامِ مُسَحَّدٍ ) | يعلو بها حدب الإكام مسحج | Widened Audar restores «مسحج», where the narrow clip ends it with d. Both commentaries explain the scarred male; keep the nominative subject of يعلو. |
| 27.1 | [21] بِأَحِزَّةِ التَّلَبُوتِ يَرْبَأُ فَوْقَهَا | بأحزة اثتلبوت يربأ فوقها | Both excerpt decoders lose the interdental in the proper name الثلبوت. The full Cohere and the two commentaries identify Thalabut; do not create a new place from the clipped spelling. Retain the attested name. |
| 30.1 | وَرَمَا دَوَابِرَهَا السَّفَاوَاتِ وَتَهَيَّجَتْ | ورما دوابرها السفا وتهيجة | Widened Audar removes Cohere's phantom ending after «السفا». Both full transcriptions likewise give the plant awns. Keep the existing noun and following conjunction; no extra word was performed. |
| 31.2 | كدخان مشعلة يسب ضرامها | كدخان مشعلة يسب ضرامها | Both clips and independent phones render sh close to s in «يشب». The s candidate leads by only 1.97 points. Both witnesses give يُشَبّ, the kindling of the fire, while يسب does not carry the required action. Retain the source word and explicitly disclose the apparent s in its card. |
| 33.1 | فَمَضَىٰ وَقَدَّمَـ | فمضى وقدمها وكانت عادة | The narrow decoder aborted a repetition loop after «وقدم». Widened Audar and both continuous transcripts recover the full half. All five words have aligned spans; no textual or timing deletion is justified. |
| 35.1 | مَحْفُوفَةً وَسْقَ الْيَرَاعِ يُظِلُّهَا | محفوظة وسطا ليراعي ظلها | The narrow clip changes وسط to وسق; the wide one instead changes محفوفة to محفوظة and joins اليراع. The full transcripts agree on the feminine pool description. Zawzani prints it, and Tabrizi prefers this transmitted alternative in his commentary. Keep the coherent source reading. |
| 37.1 | (خَنْسَاءُ ضَيَّعَتِ الْفَرِيرَةَ فَلَمْ يَرِمْ ) | خنساء ضيعت الفريغ فلم يرم | The narrow model adds a feminine ending to الفرير, while the wide model ends it with gh. The editions define the calf with الفرير; the continuous transcripts recover it. Retain the noun without inventing a differently gendered form. |
| 38.1 | لِمُعَفَّرٍ قَهْدٍ تَنَازَعَ سِلْوَهُ | لمعفر قهد تنازع سلوه | Both excerpts and independent phones give an s-like consonant in «شلوه»; the s fit leads by 3.28, below the clear threshold. Both commentaries identify the torn body with شلو. Retain that reading, with the pronunciation difference stated in both cards. |
| 38.2 | عبس كواسب لا يمن طعامها | عبس كواسب لا يمن طعامها | Both excerpts have «عبس»; its fit exceeds غبس by 2.54. Independent phones produce an unstable initial /r/ rather than securely confirming either consonant. Both witnesses and their explanations give grey wolves, غبس. Retain, and state the unresolved initial in the paired card. |
| 39.1 | [ وَالْإِنسَانُ إِنَّهَا مَا كَانَ مِنْهَا غِرَّةً فَأَصَبْنَاهَا | صادفنا منها غرة فأصبناها | Cohere inserts unrelated prose before غرة. Widened Audar restores the complete hunting statement; its صادفنا/فأصبناها reflects the sounded feminine-plural endings. Keep the five written words rather than the hallucinated prose. |
| 42.1 | تجتاف أصلاً خالصاً متنبذاً | تجتاف أصلا قالصا متنبذا | Widened Audar restores «قالصاً» from the narrow «خالصاً». Both editions describe the raised, isolated tree-base. Preserve the source adjective and existing interval. |
| 42.2 | بِعُجُوبِ أَنْقَاءٍ يَمِيلُهَا يَامُهَا | بعجوب أنقى يميل هامها | Both decoders misdivide the sequence ending «يميل هيامها». Independent phones yield /h a j aː m/, and the fatha fit leads by 2.88. Retain هَيامها as loose sand; the evidence supports the vowel without pretending the score is decisive alone. |
| 45.1 | عليها التبلد في نهائي صعائد | عليها التبلد في نهاية صعائد | Both excerpts turn «علهت تبلد» into «عليها التبلد». Both editions explain a grieving, bewildered animal; Tabrizi's main reading is تبلد, also reflected in both continuous transcriptions. Keep the established verb and its present form, not the decoder's added article. |
| 45.2 | (7) سبعنت آما كاملا أيامها | سبعنت آما كاملا أيامها | Both outputs misdivide «سبعاً تؤاماً» across the tanwin and initial t. Tabrizi explicitly explains the plural تُؤام and its paired nights and days; Zawzani prints the singular توأماً. The four aligned words remain in order. Preserve the performed plural. |
| 46.1 | حَتَّى إِذَا ذَهَلَتْ وَأَسْحَطَ حَالِقُهَا | حتى إذا دهلت وأسخط حارق | Both excerpts recover the performed ذهلت despite d/dh variation; the full transcripts agree. Its fit leads يئست by 11.06, and Tabrizi attributes this reading to al-Asma'i. The clip errors in أسحق/حالق do not justify changing the udder description. |
| 49.2 | (1) قضفا الدوازن قافلا أعصامها | وضفان دواجن طافلا أعصامها | The wider clip recovers دواجن but changes q/k sounds elsewhere. The editions identify drooping-eared hounds with dry collars. Both continuous transcripts support that complete sequence; keep the four lexical units. |
| 50.1 | فَلَحِقْنَ وَاعْتَكَرَتْ لَهَا مَذْرِيَّةٌ | فلحقنا واعتكرا ت لها مدرية | Widened Audar restores d in مدرية, while the narrow clip gives dh. Both editions explain the pointed horn and the following spear comparison. Retain مدرية and the same half interval. |
| 51.1 | لفضيلة الدكتور محمد راتب النابلسي | لتدودهن وأيقنت إن لم تذ أن | The narrow output is unrelated attribution prose, a complete decoder hallucination. Widened Audar and both continuous transcripts recover the defensive action. The extra final أن in the wide context belongs to 51.2 and is within the deliberate margin; the narrow timeline does not need extending. |
| 52.1 | (1) فَتَقَصَّدَتْ مِنْهَا كَثَابِ فَضُرِّجَتْ | فتقصدت منها كثاب فضرجت | Both excerpt models give كثاب; the s candidate leads th by 4.02 and both editions name Kasab. The a/i endings differ by only 0.11; the phone trace does not decide the final vowel. Retain the printed Kasaba form, noting both the consonant output and the unresolved case-vowel evidence. |
| 53.2 | وَاذْتَابَ أَرْدِيَةَ السَّرَابِ إِكَامُهَا | وإذ تاب أرود يتثرا بإكامها | Cohere substitutes dh for j in اجتاب, and Audar fragments several words. Both full transcripts and the source explanations identify “putting on the robes of mirage”. Keep the four words; their aligned spans do not support omissions or an additional connective. |
| 54.1 | (2) أقضي اللبان تلا أفرق ريبة | أقضي اللبانة لا أفرط ريبة | Cohere gives أفرق, Audar أفرط, and independent phones end the verb with q. The scores for أُفَرِّق and أُفَرِّط differ by only 0.04. Both editions print أفرط and explain completing the purpose without neglect. Retain, with the unresolved consonant explicitly stated in both cards. |
| 55.2 | وَالصَّالُ عَقْدِ حَبَائِلٍ جَذَّامُهَا | وصال عقد حبائل جذامها | Widened Audar recovers وصال, clearing Cohere's extra alif/lam division. The repeated joining/cutting image is supported by both commentaries. No word or boundary change. |
| 56.1 | تَرَّاةُ أَمْكِنَةٍ إِذَا لَمْ أَرْضَهَا | تراه أمكنة إذا لم أرضها | Both clips lose the k in تراك, but independent phones contain /k/ before أمكنة. The attested intensive also fits 3.70 points better. Retain تراك; no additional pronoun or omitted word is indicated. |
| 56.2 | أو يعترق بعض النفوس حمامها | أو يعتلق بعض النفوس حمامها | The wider clip gives يعتلق, clearing the narrow يعترق. This matches Zawzani, while Tabrizi's main text has يرتبط. Keep the recorded verb with death as its subject. |
| 58.1 | ((قَدْ بِتُّ سَامِرَهَا وَغَايَةَ تَادِرِينَ) | قد بدت سامرها وغاية تاجر | The wider clip recovers تاجر and the complete merchant's-flag phrase. The narrow d in place of j and added final syllable do not have source support. Retain the source word and genitive construction. |
| 59.1 | وَالْأَرْضِ وَالْأَرْضِ وَالْأَرْضِ وَالْأَرْضِ | اغل السبأ بكل أدكن عاتق | Cohere loops the unrelated words «والأرض». Widened Audar and both continuous transcripts recover the wine-purchase half. Every printed word is aligned, so the hallucination is not evidence of silence or absent verse. |
| 61.1 | بادرت حاجتها الدجاج بسحرتي | بادرت حاجة هد جاج بسحرة | The extra y at the narrow clip's end is absent from the widened result. Both full transcripts give بادرت حاجتها and both editions explain the pre-dawn drinking. Retain بسحرة without a possessive suffix. |
| 61.2 | لِأُعَلَّمْنَا حِينَ هَبَّ نِيَامُهَا | لأعلمنها حين هب نيامها | Both clips join «لأعلّ منها» into one apparent word. The continuous transcripts and both commentaries identify drinking a second draught, not a verb of knowing. Preserve the two words and their separate alignments. |
| 62.1 | وَغَدَاتِ رِيحٍ قَدْ وَزَعَتُ وَقَرَّتِ | وغداة ريح قد وزعت وقرت | Both models write the pronounced connected t endings of غداة and قرة as open ta. These are ordinary inflected feminine nouns, and the editions print ta marbuta. Retain their normal spelling, not a new lexical variant. |
| 63.1 | وَلَقَدْ حَمَيْتُ الْحَيَّ تَحْمِلُ شِكَّتِهِ | ولقد حميت الحية تحمل شكتي | The wider clip restores the first-person suffix in شكتي. All four relevant streams support الحي against Tabrizi's main الخيل; he records الحي as a variant, and Zawzani prints it. Keep the performed community-protection reading. |
| 63.2 | فرط وساحي إذ غدوت لزامها | فرط وشاح إذ غدوت لجامها | Widening restores sh in وشاح and j in لجامها, though it drops the possessive y in the first. Both full transcripts and the commentary explain the bridle worn as a sash. Preserve the written first-person form and five-token sequence. |
| 64.1 | فَعَلَوْتُمْ مُرْتَقَبًا عَلَىٰ ذِي هَبْوَةٍ | فعلى تمر تقبا على ذي هبوة | The m attached to فعلوت in Cohere belongs to مرتقباً. Independent phones show /m...t a q a b/, and the place-noun fit leads the participle by 3.07. Keep مرتقَباً and the recorded ذي هبوة, both supported by Tabrizi's variants and Zawzani. |
| 67.1 | رفعتها طرد النعام وسلهم | رفعتها طردا عام وشله | Widened Audar and the independent trace recover sh in وشله; the trace has a sustained /l l/. The two رفع/رفّع scores are identical because the romanisation does not distinguish them. Keep the metrical, printed doubled form; the score cannot certify gemination. |
| 71.1 | (1) غلب تشذر بالدحول كأنها | غلب تشذب بالذحول كأنها | The wider excerpt restores dh in الذحول; it has an unrelated b in تشذر. Both continuous transcripts and the explanations give old feuds and threatening gestures. Retain the attested phrase. |
| 73.1 | وَجَزُورِ أَيِّ سَارٍ دَعَوْتُ لِحَتْفِهَا | وجذور أي سار دعوت لحتفها | Both models split أيسار as «أي سار», a word-division error. The editions explicitly explain the gaming participants. Keep أيسار as one word and جزور as the camel offered for division. |
| 75.2 | [21] هَبَطَاتَ بَالَةَ مُخْصِبًا أَهْضَامُهَا | هبطت بالة مخصبا أهضامها | Both excerpts split the boundary between هبطا and تبالة incorrectly. Both continuous transcripts recover Tabala, and the sources explain its fertility. Preserve the two words and the dual subject, guest and neighbour. |
| 76.1 | تأوي إلى الأطناب كل ردية | تأوي إلى الأطنى بكل رذية | Widened Audar restores dh in رذية; its preceding joined words are decoding segmentation. Both commentaries explain the destitute woman. Keep the exact text without replacing her description by the narrow رديه. |
| 76.2 | 5] مثل البلية طالص أهدامها | مثل البلية طالص أهدامها | Both excerpt decoders have a t-like initial in قالص, also heard inconsistently in the continuous streams. The two commentaries explicitly describe the woman's short, ragged clothes with قالص. Retain that established form; no different meaningful adjective is established by the excerpts. |
| 77.2 | قُلَجًا تُمَدُّ شَوَارِعًا أَيْتَامُهَا | خلجا تمد شوارعا أيتامها | Widening restores خلجاً from the narrow قلجاً. The serving bowls likened to channels are explicit in both commentaries. No text or timing change. |
| 78.2 | مِنَّا لِزَازُ عَظِيمَةٍ جَسَّامُهَا | من نال زاز عظيمة جسامها | Both excerpts, both continuous streams and independent phones have an s-like reading in جشامها; the s fit leads by 3.51. Both editions give جشام, the person who undertakes the great burden. Retain that meaningful word as an explicit editorial correction to the apparent consonant, disclosed in both cards. |
| 79.2 | ومغدمر لحقوقها هضامها | ومغدمر لحقوقها هضامها | Both clips and the independent trace have d in مغذمر, with a 7.55-point fit preference. This comparison is subject to the aligner's documented dh blind spot, but the independent stream still suggests d. Both principal commentaries and Ibn al-Anbari give the established غ ذ م ر form. Retain it as an explicitly disclosed correction, not as a claim that the sound securely has dh. |
| 86.1 | وَهُمُ السُّعَاةُ إِذَا الْعَشِيرَةُ أُفْضِعَتْ | وهم السعات إذا العشيرة أفضعت | Both excerpts give أفضعت; the dad fit leads by only 2.97, and independent phones are unstable at the emphatic. Both editions give أفظعت. Retain their reading and disclose the unresolved sound in the paired card. |
| 87.1 | وَهُمُ رَبِيعٌ لِلْمُجَاوِرِ فِيهِ مُبَعِثٌ | وهم ربيع للمجاور فيهم | Widened Audar removes the hallucinated مبعث and gives the complete half. Both full transcripts support the same four written words; the extended vowel on فيهم does not create a new word. |
| 88.1 | وَهُمُ الْعَشِيرَةُ أَنْ يُبَطِّئَ حَاسِدُهُمْ | وهم العشيرة أن يبطئ حاسد | Widened Audar removes the false suffix after حاسد. Both complete transcriptions recover the final conditional phrase. Retain the noun with its inflection and the existing closing interval. |

### Additional variants and the edge notice

| Half | Narrow Cohere, actual output | Widened Audar, actual output | Decision |
| --- | --- | --- | --- |
| 4.1 | رُزِقَتْ مَرَابِيعَ السَّحَابِ وَصَابَهَا | رزقت مرابع السحاب وصابها | Both full transcriptions and the wider clip give السحاب. Tabrizi p132 explicitly attributes that reading to al-Asma'i beside the main النجوم. Retain the recorded reading. |
| 6.1 | فَغَلَا فُرُوعُ الْأَيْهُقَانِ وَأَطْفَلَتْ | فظل فروع الأيوهقان وأطفلت | Both full transcriptions give فغلا; the narrow half also accepts it, while widened Audar has فظل. The two candidate fits differ by 0.17 and the independent phone is q-like, not conclusive. Zawzani prints غ and Tabrizi p133 records it as a variant. Retain with an explicit card on the acoustic limit. |
| 12.1 | (1) شاقتك ظعن الحي حين تحمل | شاقتك ضعن الحي حين تحمل | The two complete streams and the wide clip have حين. Zawzani prints it; Tabrizi's main text has يوم. Preserve the performed temporal word. |
| 19.2 | منها وحاف القهر أو طلخامها | منها وحاف القهر أو طلخامها | The wide clip recovers both places and the connective. Tabrizi p140 explicitly confirms kh in طلخام. No adjustment. |
| 23.1 | وَإِذَا تَغَالَىٰ لَحْمُهَا وَتَحَسَّرَتْ | وإذا تغالي لحمها وتحسرت | Both complete transcriptions and the widened clip begin وإذا, as in Zawzani, against Tabrizi's فإذا. Keep the performed connective. |
| 24.2 | صهباء خف مع الجنوب جهامها | " صحباء خف مع الجنوب جهامها " | Both full streams and widened Audar give خف. This matches Zawzani's emptied cloud; Tabrizi's main راح differs. No missing word or changed image. |
| 28.1 | [27] حَتَّى إِذَا سَلَخَا جُمَادَى سِتَّةً | حتى إذا سلخ جمادا ستة | The two full streams give the dual سلخا and ستة. Audar's missing dual alif is not independently confirmed. Both commentaries discuss the six-month reading; retain its explicit interpretive caution in the note. |
| 28.2 | جزاء فطال صيامه وصيامها | جزأك طال صيامه وصيامها | The dual verb جزآ leads the nominal جزءاً by 11.29, and independent phones preserve the ending without a nasal after it. Tabrizi prints the dual and explains the alternative. Retain the performed verb, not Zawzani's nominal form. |
| 31.1 | فَتَنَازَعَا سَبِطًا يَطِيرُ ظِلَالُهُ | فتنازع سبقا يطير ظلاله | Narrow Cohere gives سبطاً exactly; the wider clip and independent phones favour a q-like sound, and the full Audar gives سبط. The fit difference is only 0.48. Both editions give the stretched dust-cloud adjective. Keep it with a card stating the unresolved consonant. |
| 32.2 | كَدُخَانِ نَارٍ سَاطِعٍ أَسْنَامُهَا | كدخان نار ساطع أصنامها | The phones have initial /a/ and /s n/, and أسنامها leads إسنامها by 3.44. Tabrizi explains both vocalisations; the wider أصنامها reflects the recurrent s/sad transcription ambiguity. Retain أسنامها, the raised crests. |
| 34.1 | [27] فَتَوَسَّطَا عُرْضَ السَّرِي وَصَدَّعَا | فتوس طاعر بسري وصدعا | The wide text misdivides فتوسطا عرض السري. Both full streams likewise vary divisions but retain the pool-entry action; the editions identify السري as a stream. Keep the source word divisions and existing aligned spans. |
| 43.2 | كَجُمَانَةِ البَحْرِي سُلَّ نِظَامُهَا | كجمانة البحري سل نظامها | Widened Audar explicitly gives البحري, unlike occasional omission of y in the continuous output. Both sources explain the diver's pearl. Keep the nisba and four words. |
| 47.1 | وَتَوَجَّسَتْ رِزَّ الْأَنِيسِ فَرَاعَهَا | وتوجست رز الأنيس فراعها | Both complete streams and the widened interval give توجست رز. Zawzani prints it, and Tabrizi records the توجست alternative. Retain the performed phrase rather than his main تسمعت. |
| 51.2 | أَنْ قَدْ أَحَمَّ مِنَ الْحُتُوفِ حِمَامُهَا | أن قد أحم من الحتو في حمامها | Both full streams and the wider clip give من الحتوف. Zawzani prints من and Tabrizi p158 records it beside مع. Preserve the performed preposition. |
| 52.2 | بدم وغودر في المكر سخامها | بدم وغدر في المكر سخامها | The wider reading gives the dog's name سخامها, agreeing with both editions and full transcripts. Its missing long vowels in وغودر are orthographic decoder compression. No change. |
| 58.2 | وَا فَيْتُ إِذْ رُفِعَتْ وَعَزَّ مُدَامُهَا | وافيت إذ رفعت وعز مدامها | The edge warning is the narrow decoder spelling وافيت as «وا فيت», not a preceding word. Widened Audar joins وافيت correctly. The initial aligned word and context support the same start; no boundary move. |
| 60.1 | وَصَبُوحِ صَافِيَةٍ وَجَذْبِ كَرِينَةٍ | وصبوح صافية وجذب كرينة | All continuous and widened evidence gives وصبوح. Both main printed heads use بصبوح, but Tabrizi p162 expressly gives Ibn Kaysan's وصبوح. Preserve the performed variant and its coordinated syntax. |
| 65.1 | حَتَّى إِذَا أَلْقَتْ يَدًا فِي كَافِرٍ | حتى إذا ألقت يدا في كافر | The wider clip gives ألقت with feminine t; both commentaries identify the unspoken subject as the sun. Audar's occasional full-stream masculine-looking spelling is not retained over the local evidence. |
| 69.2 | ورد الحمامة إذ أجد حمامها | ورضى الحمامة إذ أجدى حمامها | The wide clip produces وردى/أجدى from stretched endings. Both full streams and both sources identify the bird's journey to water and the flock pressing on. Retain ورد and أجد; no new long-vowel form is established. |
| 72.2 | عندي ولم يفخر علي كرامها | عندي ولم يفخر علي كرامها | Both complete transcriptions and the widened clip give عندي. Zawzani prints it, and Tabrizi p168 records it against his main يوماً. No adjustment. |
| 73.2 | بمغالق متشابه أجسامها | بمغارق متشابه أجسامها | The complete streams and the widened clip agree on أجسامها, while Audar varies the l/r in مغالق. Zawzani prints أجسامها; Tabrizi records it beside أعلامها. Preserve the performed reading and the known gaming term. |
| 75.1 | فالضيف والجار الجنيب كأنما | فالضيف والجار الجنيب كأنما | Both full transcriptions and widened Audar give الجنيب. This is Zawzani's main reading and Tabrizi's recorded variant beside الغريب. Keep the outsider-neighbour sense. |
| 79.1 | يعطي العشيرة حقها وحقيقها | يعطي العشيرة حقها وحقيقها | Both full streams and both local decoders give يعطي العشيرة حقها وحقيقها. Ibn al-Anbari p592 expressly records this as al-Asma'i's reading, against ومقسم يعطي العشيرة حقها in the main heads. Retain with a sourced paired note. |
| 82.2 | إِذْ لَا يَمِيلُ مَعَ الْهَوَىٰ أَحْلَامُهَا | إذ لا يميل مع الهوى أحلامها | The local and continuous streams give masculine يميل. This agrees with Zawzani, while Tabrizi has تميل. The postposed broken-plural subject allows this form; preserve it. |
| 83.2 | قسم الخلائق بيننا علامها | قسم الخلائق بيننا علامها | Both continuous transcripts and widened Audar recover الخلائق and علّامها, as in the two main witnesses. The sense is the distribution of dispositions, not the alternative المعايش. |
| 84.2 | أوفى بأوفر حظنا قسامها | أو شر أو فاب أو فرح ضنا قسما ها | The widened decoder stutters, but narrow Cohere exactly gives أوفى بأوفر حظنا قسامها and both full streams agree. Zawzani prints بأوفر; Tabrizi's main has بأعظم. Keep the local, continuously corroborated reading. |
| 85.1 | فَبَنَا لَنَا بَيْتًا رَفِيعًا سَمْكُهُ | فبنى لنا بيتا رفيعا سمكه | Both full streams and widened Audar have singular فبنى. It is Zawzani's reading and an alternative explicitly discussed by Tabrizi. Preserve the singular and explain the possible antecedents in the bilingual commentary. |
| 88.2 | أَوْ أَنْ يَمِيلَ مَعَ الْعَدُوِّ لِئَامُهَا | أو أن يميل مع العدو لئامها | The complete streams and widened Audar give يميل مع العدو لئامها. Zawzani prints it, and Tabrizi records مع العدو لئامها alongside his main alternative. Retain the recited closing form. |

### Raw acoustic comparisons

These are equal-token candidates scored within the same word interval. They cannot reliably establish vowel length, shadda or all emphatic/interdental distinctions.

| Half | App-clock word interval | Candidates, descending score |
| --- | --- | --- |
| 6.1 | 53.64–54.22 | «فَعَلا» -17.63; «فَغَلا» -17.80 |
| 13.1 | 125.40–126.26 | «يَضِلُّ» -17.42; «يُظِلُّ» -20.79 |
| 28.2 | 268.58–269.06 | «جَزَآ» -13.72; «جَزَءاً» -25.01 |
| 31.1 | 293.10–293.80 | «سَبِطاً» -18.20; «سَبقاً» -18.68 |
| 31.2 | 298.52–299.26 | «يُسَبُّ» -20.83; «يُشَبُّ» -22.80 |
| 32.2 | 308.14–309.40 | «أَسنامُها» -11.63; «إِسنامُها» -15.07 |
| 38.1 | 359.68–360.36 | «سِلوَهُ» -13.28; «شِلوَهُ» -16.56 |
| 38.2 | 361.18–361.48 | «عُبسٌ» -18.19; «غُبسٌ» -20.73 |
| 42.2 | 400.54–401.36 | «هَيامُها» -15.82; «هِيامُها» -18.70 |
| 46.1 | 431.39–431.97 | «ذَهَلَت» -19.41; «يَئِسَت» -30.47 |
| 52.1 | 485.67–486.55 | «كَسابَ» -14.63; «كَسابِ» -14.74; «كَثابَ» -18.65 |
| 54.1 | 503.19–504.15 | «أُفَرِّقُ» -24.05; «أُفَرِّطُ» -24.09; «أَفرَقُ» -25.69 |
| 56.1 | 519.91–520.53 | «تَرّاكُ» -14.98; «تَراهُ» -18.68 |
| 64.1 | 594.85–596.01 | «مُرتَقَباً» -17.12; «مُرتَقِباً» -20.19 |
| 67.1 | 621.11–622.01 | «رَفَّعتُها» -20.62; «رَفَعتُها» -20.62 |
| 78.2 | 730.89–731.89 | «جَسّامُها» -17.94; «جَشّامُها» -21.45 |
| 79.2 | 737.03–737.83 | «وَمُغَدمِرٌ» -17.98; «وَمُغَذمِرٌ» -25.53 |
| 86.1 | 802.23–802.89 | «أُفضِعَت» -24.75; «أُفظِعَت» -27.72 |

### The empty camp in the rain, 1–11

Al-Tabrizi p. 133 prints «فعلا فروع الأيهقان» and p. 134 explains how floods expose the old traces. P. 135 gives the renewed dark marks of the tattoo. The rain allows the listener to see two things at once, the abandoned home and the feeding and calving animals now at home there. [Edition, p. 133](https://shamela.ws/book/37488/132) · [Edition, p. 134](https://shamela.ws/book/37488/133) · [Edition, p. 135](https://shamela.ws/book/37488/134)

### The departing women and the severed tie, 12–24

On p. 137 the covers are «ثياب» in one reading of قطن, while others take the word as the company. P. 140 gives both «ولخير واصل خلة» and «ولشر واصل خلة». State how reclining litters protect the women and why the two judgements on breaking ties differ. [Edition, p. 137](https://shamela.ws/book/37488/136) · [Edition, p. 140](https://shamela.ws/book/37488/139) · [Edition, p. 141](https://shamela.ws/book/37488/140)

Al-Tabrizi pp. 140–141 has «خير الواصلين من صرم من قطعه». The reciter sings «ولشرّ», as in al-Zawzani.

### The two wild asses, 25–35

Al-Tabrizi p. 145 quotes al-Asma’i «جعل الشتاء كله جمادى» and Abu Ubayda «جمادى تمام ستة». They have enough fresh growth to do without water, «اكتفيا بالرطب». On p. 149 the spring is surrounded by rushes «حُفّت بالقصب». The counting of the months stays on screen because it changes the span of the animals’ fast. The dust and smoke lead the listener towards the pool. [Edition, p. 145](https://shamela.ws/book/37488/144) · [Edition, p. 147](https://shamela.ws/book/37488/146) · [Edition, p. 149](https://shamela.ws/book/37488/148)

### The wild cow and her calf, 36–52

Al-Tabrizi p. 150 explains «بقرة وحشية مسبوعة أكل السبع ولدها». The p. 152 cow spends the night «بعد فقدها ولدها ممطورة». At p. 155 the drying udder belongs to a cow deprived of suckling her calf. Keep the mother, her lost calf, the wolves and the hunters’ two dogs separate as the scene changes. [Edition, p. 150](https://shamela.ws/book/37488/149) · [Edition, p. 152](https://shamela.ws/book/37488/151) · [Edition, p. 155](https://shamela.ws/book/37488/154) · [Edition, p. 157](https://shamela.ws/book/37488/156)

Al-Tabrizi p. 159 «وسخام: اسم كلب» identifies the male hound. The cow turns to charge in 50.

### The rider’s purpose, drink and watch, 53–69

Al-Tabrizi follows the conclusion of the cow story with «فبتلك» and the resumption of his own journey. The watch ends when the sun puts «يداً في كافر», a hand into the darkness. Identify which rider and animal the speaker has returned to, then shorten the evening and morning actions. [Edition, p. 158](https://shamela.ws/book/37488/157) · [Edition, p. 161](https://shamela.ws/book/37488/160) · [Edition, p. 164](https://shamela.ws/book/37488/163) · [Edition, p. 166](https://shamela.ws/book/37488/165)

### Counsel, guests and winter food, 70–77

Al-Tabrizi at p. 170 gives «بذلت لجيران الجميع لحامها» and sets Tabala’s greenery beside the guests’ welcome. Pp. 171–172 explain that the great bowls are filled «في الشتاء ووقت الجهد». Restore people and food to the centre of the descriptions of abundance. [Edition, p. 168](https://shamela.ws/book/37488/167) · [Edition, p. 170](https://shamela.ws/book/37488/169) · [Edition, p. 171](https://shamela.ws/book/37488/170)

### The claims of his people, 78–88

Al-Tabrizi p. 172 calls the trusted arbiter «الذي ينقص قوماً ويعطي قوماً بتدبير». Ibn al-Anbari p. 592 attributes «يعطي العشيرة حقها وحقيقها» to al-Asma’i’s recension. Al-Tabrizi p. 175 retains the double interpretation of the envious man’s delay. The tribe can entrust its rights to a leader who makes concessions. A second explanation has him surrendering his own share. [Edition, p. 172](https://shamela.ws/book/37488/171) · [Edition, p. 175](https://shamela.ws/book/37488/174) · [Edition, p. Ibn al-Anbari, p. 592](https://shamela.ws/book/124335/583)
