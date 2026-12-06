# أَيُّها الوَسمِيُّ زُر نَبتَ الرُّبا

## Recording and extent

Osama al-Waaedh, [own-channel recording](https://www.youtube.com/watch?v=ToqUgwIwtKs), uploaded **16 August 2025**. Source duration **154.947 s**, SHA-256 `7f3cf65fa0d9f9d87c8090b99ac93b9f2a599cedd66590547176b22792c46c09`. The approved file was checked byte for byte before reuse of its full Cohere transcription; full Audar was run independently.

Keep **0.95–154.35 original seconds**, exporting **153.4 s**. Gain +0.1 dB, **−22.7 LUFS / −0.9 dBTP**. The peaks limit the gain; no compression was introduced to force the loudness target. The first aligned word begins at app 1.12 s; the last ends at 151.86 s. There are no internal joins. All **25 recited bayts / 50 halves** occur once, in order.

## Written witnesses and occasion

1. *Diwan Hafiz Ibrahim*, corrected and commented by **Ahmad Amin, Ahmad al-Zayn and Ibrahim al-Abyari**, Dar al-Awda, Beirut, **I, pp. 299–301**, heading «جمعية الاتحاد السوري»: [299](https://archive.org/details/3453pdf_202001/page/n350/mode/1up), [300](https://archive.org/details/3453pdf_202001/page/n351/mode/1up), [301](https://archive.org/details/3453pdf_202001/page/n352/mode/1up). Page 299 contains bayts 1–9, 300 contains 10–21, and 301 contains 22–30. Its lexical footnotes inform the explanations and cards.
2. Hindawi, *Hafiz Ibrahim: al-Mu'allafat al-kamila / al-Diwan*, **pp. 158–159**, [158](https://archive.org/details/20200131_20200131_1017/page/n158/mode/1up), [159](https://archive.org/details/20200131_20200131_1017/page/n159/mode/1up). This is a reset of the same editorial tradition, not an independent manuscript witness.

Both sets of page images were inspected and transcribed separately. Collation confirms the same thirty-bayt text. The recording gives **1–25 consecutively**, omitting **26–30**: «إن في الأزهر قوماً نالهم», «أصبحوا لا قدر الله لنا», «نزلاء بيننا إن يرهقوا», «فأعينوهم فهم إخوانكم», and «أقرضوا الله يضاعف أجركم». Both introductions and the final sharh identify the omission of the explicit charitable appeal.

The printed headnote describes a benefit by the Syrian Union Society at the Sultanic Opera House for Syrian students at al-Azhar, and gives «ليلة الثلاثاء ١٥ يناير سنة ١٩١٦م». Its weekday and calendar date disagree (15 January 1916 was Saturday). The reader introductions therefore retain **1916** and the stated occasion without asserting that impossible weekday/date combination. The premier is identified by the diwan's footnote as **Husayn Rushdi Pasha**; محمود الأثر is his description, not a personal name. The Sultan of Egypt at that date was **Husayn Kamil**. The praise is situated in the benefit's ceremonial speech, not presented as an unqualified historical judgement.

## Text, vocabulary and metre

Direct playback was unavailable. Review used both full transcriptions, narrow Cohere and widened Audar, aligned scores, independent unconstrained phones, the page images, grammar and metre. The initial phone review used a trial cut starting at 1.25 s; its positions need **+0.30 s** on the final app clock. It is preserved separately as `phones-old-cut.json`. The final phone review uses the current cut.

- **6.1 إلى ذي:** restored from the printed text after the initial ASRs compressed it to لذي. Phones recover `… sh-a-uː-k-a-n-i-l-a-dh-i …`. The ramal sequence إنّ بي شو / قاً إلى ذي / غنّةٍ requires the printed preposition; لذي leaves the final foot deficient. The bilingual card gives the bird’s meaning and the way the words can run together.
- **4.2 رَوح:** breeze, as the printed gloss explains. Single-word fits favour روح −11.87 over رَوح −14.36, a 2.49 gap that does not establish the stretched vowel. Keep the printed meaningful reading; no claim of acoustic certainty.
- **8.1 استحر:** the imperative اِستَحِر, from **س ح ر**, means singing in the predawn. It is not اِستَحَرَّ under ح ر ر, “grew intense”. The diwan's footnote and the distinct entries in [al-Mu'jam](https://www.almougem.com/search.php?query=استحر) agree.
- **9.1 ظهر:** the initial consonant remains uncertain. The recording's clipped transcriptions and phones give a w-like sound; وَهَرَ scores −12.19 versus −17.94 for ظَهَرَ. Both full transcriptions and both printings give ظهر, the verb coherent with the rising dawn and repeated ظهر in 9.2. Retain it with an explicit bilingual disclosure.
- **10.2 سَرَت:** single r, “dispelled”; the diwan says «كشفتها وخففت آلامها». It does not mean the bird made the sorrows happy. **16.2 الأُكَر** means balls, supported by the gloss, fit and phones, not nests. **21.1 فاصمدوا** is explained in the edition as proceeding, from الصمد meaning قصد.
- **Metre:** ramal, فاعلاتن / فاعلاتن / فاعلن, with khabn. Opening أيّهَلْوَسْ / مِيْيُزُرْنَبْ / تَرْرُبا gives **– ⏑ – – / – ⏑ – – / – ⏑ –**. At 14.1 وجيوشن / بجيوشن / تلتقي gives **⏑ ⏑ – – / ⏑ ⏑ – – / – ⏑ –**; 14.2 كسيولن / دفقت في / منحدر scans the same. Rawiy **ر**.

## Final verification

Release `4be5598bb5b4630346082193f1609abc273d9c5125f142df4c12f532dd800c3e`. All **50 narrow clips** and **22 widened clips** were checked against their exact export PCM. Eight halves are flagged; fourteen further low-confidence, lexical and boundary checks were widened. Each result is adjudicated below.

| Occurrence / half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 000_1.1 | أيها الوسمي زر نبت الربا | أيها الوسمي يزرنب دروبا | Extra opening check: narrow and full Cohere preserve the complete phrase; widened Audar misjoins زر نبت. Both printed witnesses agree. |
| 001_1.2 | وَاسْبِقِ الْفَجْرَ إِلَىٰ رَوْضِ الزَّهَرِ | وسبق الفجر إلى روض الزهر | Extra opening check: widened Audar drops the written imperative alif in connected speech; no word or half is missing. |
| 002_2.1 | حيي وانثر علي أكمامه | حيه وانثر على أكمامه | Widened Audar and both full readings recover حيه; narrow يي is a pronoun error. |
| 004_3.1 | موسوعة النابلسي للعلوم الاسلامية | يا أيها الزهر أفق من سنة | Narrow output is an unrelated stock phrase. Widened Audar recovers the verse with an extra يا; both complete transcripts and print omit that addition. |
| 005_3.2 | وَاصْطَبِحْ مِنْ خَمْرَةٍ لَمْ تُعْتَصَرْ | واصطبح من خمرة لم تعتصر | Extra weak-word check: both short outputs preserve مِن, confidence .129. No omission. |
| 006_4.1 | (1) من رحيق أمه غادية | من رحيق أمه غادية | Extra low-confidence check: both outputs and the prints agree. |
| 007_4.2 | ساقها تحت الدجى روح السحر | ساقها تحت الدجاج روح السحر | Extra vowel check: retain رَوح, a breeze. Fit and independent phones do not settle vowel length; the score difference is only 2.49. Audar الدجاج is a word-boundary error. |
| 010_6.1 | إِنَّ بِي شَوْقًا لَذِي غُنَّةٍ | شجر إن بي شوقا لذي غنة | Both clipped outputs compress إلى ذي. Independent phones recover i-l-a-dh-i; the two printings and ramal require إلى ذي. The word card identifies the bird and notes how the phrase can sound in connected speech. |
| 011_6.2 | يؤنس النفس وقد نما السمر | يؤنس النفس وقد نمس مرئيا | Extra check: independent phones have n-aː-m-a. The full Cohere has نام. The fit cannot distinguish نام and نما (both −6.63). Retain the coherent printed نام السمر. |
| 012_7.1 | (وَاللَّهِ يَا طَيْرُ أَلَامٍ مُسْعِدٍ | يا مريء يا طير ألا من مسعد | Independent phones recover i-h-i-j-aː, supporting إيه يا; both full transcripts and the two pages support ألا من مسعد. Narrow والله and widened مريء are recogniser substitutions. |
| 013_7.2 | إنني قد شفني طول السهر | يسعد إنني قد شفني طول السهر | Extra low-confidence check: widened initial يسعد comes from the preceding half; the target line agrees. |
| 014_8.1 | قم وصفق واستحر واسجع ونحر | وموصفق واستحر واسجع ونح | Widened Audar and independent phones end n-o-h, supporting نُح; narrow final r is spurious. استحر is the single-r verb under سحر, birds singing before dawn. |
| 016_9.1 | [21] وهر الفجر وقد عودتني | وهر الفجر وقد عودتني | Both short checks give وهر and the phone trace begins w; the w fit leads by 5.75. The complete transcripts and both printings have ظهر. Initial consonant remains acoustically uncertain; retain the semantically coherent printed verb and disclose the weak sound in both cards. |
| 018_10.1 | غنني كم لك عندي من يد | غنني كم لك عندي ميد | Extra weak-word check: مِن confidence .045 reflects nasal assimilation before يَد, recovered by independent phones m-j. Narrow and both full transcriptions preserve the two words; do not compare unequal word counts. |
| 019_10.2 | سَرَّتِ الْأَشْجَانَ عَنِّي وَالْفِكْرَ | سرت الأشجان عني والفكر | Extra interpretation check: سَرَت means dispelled, as the printed commentary explains. Narrow automatic shadda is not adopted; no new consonant is inferred from ASR diacritics. |
| 020_11.1 | (1) اخرق السمع سوى من نبأ | لا إله إلا الله | Extra check: widened Audar gives an unrelated formula. Narrow and full Cohere preserve the line, full Audar compresses سوى من, and the independent phones recover the phrase. Printed text retained. |
| 023_12.2 | بِعَجِيبٍ مِنْ أَعَاجِيبِ الْعِبَرِ | أنا بعجيب من أعاجيب العبر | Extra low-confidence check: widened initial أنا is edge contamination; the full target is intact. |
| 031_16.2 | صبية خفت إلى لعب الأكر | صبية خفت إلى لعب الأوكر. | Extra vocabulary check: الأُكَر means balls. Fit −18.49 versus −25.11 for الأوكار, supported by independent u-k-a-r and the printed gloss. Sustained vowels caused the longer ASR spelling. |
| 034_18.1 | ضجت الافلاك من اهوالها | ضجت الأفلاك من أهوالها | Extra low-confidence check: both clips recover the entire half. |
| 040_21.1 | فاصمدوا ثم احمدوا الله علي | فاصمدوا ثم احمدوا الله على | Extra low-confidence check: both clips recover the entire half. The diwan glosses الصمد as proceeding or heading towards a goal. |
| 043_22.2 | نعمة الأمن إذا الخط مكفهر | نعمت الأمن إذا الخط مكفى هر | Both clipped outputs misjoin الخطب اكفهر. Full Cohere and independent phones support the printed sequence; no extra م is written. |
| 048_25.1 | تَتَمَنَّى هَجْعَةً فِي غِبْطَتِهِ | تتمنى هجعة في غبقة | Printed غبطة leads غبقة by 5.20 and غبطته by 10.40. Independent phones recover a t-like consonant and a tanwin ending. No extra pronoun. |

All 25 bayts have individual Arabic and English sharh, 50 English half-translations and **63 paired exact-span cards**. Scoped content and harakat checks pass with the expected pending-upload notice. Both typesetting proofs were inspected: all twelve spacious halves remain on one line without collisions. Local sources, transcriptions, collations, fit scores, phones and the release digest are saved under `media/research/ayyuha-al-wasmiyyu/` and `media/work/ToqUgwIwtKs/`.

## The benefit, the birdsong and the closing appeal

Dar al-Awda I, p. 299 heads the poem «جمعية الاتحاد السوري» and locates the benefit «في الأوبرا السلطانية لإعانة الطلبة الشاميين بالأزهر». Notes 1–2 identify the first spring rain and the buds’ coverings. Notes 5–8 identify the tree dwellers as birds, the sleepers as the night companions and Ishaq as the musician. The speaker first asks to hear a familiar song, then explains why he needs it. Note 2 on p. 300 names the news «نبأ الحرب العظمى». Note 7 glosses «في شم الذرا» as «في أعالي المرتفعات». The image ranges from high ground to river and sea. [Dar al-Awda, p. 299](https://archive.org/details/3453pdf_202001/page/n350/mode/1up) · [p. 300](https://archive.org/details/3453pdf_202001/page/n351/mode/1up) · [Hindawi, p. 158](https://archive.org/details/20200131_20200131_1017/page/n158/mode/1up) · [p. 159](https://archive.org/details/20200131_20200131_1017/page/n159/mode/1up)

On p. 301 n. 2 Husayn Rushdi Pasha is the prime minister. The sultan reigning at the time of the benefit was Husayn Kamil (1914–17). The printed poem continues for five verses after «لم تساورها الليالي بالكدر» and makes its appeal in «فأعينوهم فهم إخوانكم». [Dar al-Awda, p. 301](https://archive.org/details/3453pdf_202001/page/n352/mode/1up) · [Presidency of Egypt, Husayn Kamil](https://www.presidency.eg/AR/مصر/الحكام/السلطان-حسين-كامل/)

The frozen timeline places 6.1 at 31.92–34.80 s and 9.1 at 50.98–53.62 s. The extracts in evidence/6-1.flac and evidence/9-1.flac have a short margin on each side. They were cut from the released file, SHA-256 4ce7eaf2b8433fb5936dbccc838fa6fa35e5e5fb351326e141f67d75a70e9131. The short forms reported in the earlier verification matter differently. At 6 the joined sounds leave the object of longing unchanged. [Released recording](https://audio.shawared.com/ayyuha-al-wasmiyyu/osama-alwaaedh.4ce7eaf2b843.m4a)

## The caption and the recorded onset at 9.1

At 53 s in Osama al-Waaedh’s upload (52.05 s in the app), his caption gives «ظهر الفجر وقد عودتني / أن تغنيني إذا الفجر ظهر». Both printed editions give «ظهر» in both halves. [Performer’s caption at 53 s](https://www.youtube.com/watch?v=ToqUgwIwtKs&t=53s) · [Dar al-Awda I, p. 299](https://archive.org/details/3453pdf_202001/page/n350/mode/1up) · [Hindawi, p. 159](https://archive.org/details/20200131_20200131_1017/page/n159/mode/1up)

In the first half (app 50.98–53.62 s), fresh unprompted transcriptions begin «وهرى» (Cohere) and «وهر» (Audar). Both the house aligner and a separate Arabic character model favour a w-like onset there. At the repeated word in 9.2, both transcriptions and both whole-half comparisons favour ظ, although the character model prefers و on that last word in isolation. The caption corroborates the displayed «ظَهَرَ». The first consonant as pronounced remains uncertain. The examiner’s report, caption frame, excerpts and measurements are in the catalogue packet. [Released recording](https://audio.shawared.com/ayyuha-al-wasmiyyu/osama-alwaaedh.4ce7eaf2b843.m4a) · [Examiner’s report](../../../media/work/editorial-reviews/catalogue-run/poems/ayyuha-al-wasmiyyu/listening-review-9.1.md)
