# إن التي زعمت فؤادك ملها — عروة بن أذينة

## Recording and extent

- [Osama al-Nahari’s recording](https://www.youtube.com/watch?v=eZuSdPfwNts). All nine bayts of al-Jabburi’s poem 42, continuously in order; no omitted or repeated half.
- Original-clock keep **1.60–97.49 s**. App duration **95.89 s**, gain **+4.1 dB**, measured **−20.1 LUFS**, **−2.1 dBTP**. The initial onset is about 2.10 s on the original clock; the last voice ends around 97.05 s.
- Eighteen addressed halves. Final cue tails were checked with 20 ms RMS windows at 10 ms hops, retaining the sustained rhyme until the first 60 ms below −40 dBFS, bounded before the following onset. The full table is `media/work/eZuSdPfwNts/cue-tail-audit.json`.
- Final text/manifest signature **`55b0e755e8274bec503aeeb3aee5982fe2b1c163286b774af3ca81a7c629054a`**. The release snapshots the exact poem, manifest, recitation, word alignment, master-audio hash and verification output.

## Written witnesses actually inspected

1. **Yahya al-Jabburi, شعر عروة بن أذينة**, Dar al-Qalam, Kuwait, second edition, 1401 AH / 1981, **poem 42, pp. 358–364**. [Opening and apparatus, p. 360](https://archive.org/details/4090pdf/page/n359/mode/1up); [pp. 361–364](https://archive.org/details/4090pdf/page/n360/mode/1up). The heading, all nine bayts, their notes and the next poem’s opening were read from page photographs. Title and imprint leaves were checked. His main text follows al-Aghani after substituting the first bayt from Zahr al-adab; his apparatus is therefore essential to the performance’s variants.
2. **Abu al-Faraj al-Isfahani, كتاب الأغاني**, ed. Ihsan Abbas, Ibrahim al-Sa'afin and Bakr Abbas, Dar Sadir, **XVIII, p. 240**, continuation p. 241; poet’s notice p. 234. [Complete nine-bayt quotation, PDF p. 238](https://archive.org/download/AlAghani__1438/Al-Aghani_18.pdf#page=238). The title page and photographed verse page were read. This is the separate printed classical transmission, not a second manuscript vote: al-Jabburi uses al-Aghani among his sources. Its footnote explains أقلّها as «هزّها وأرعدها» and records the reverse الضمير/الفؤاد order found in the performance.
3. Supplementary digital commentary: Abu al-Qasim al-Farisi, **شرح الحماسة**, III, pp. 69–71, [Shamela 16435/557](https://shamela.ws/book/16435/557)–559. It explains the four quoted bayts, including bodily proportion, the greeting’s value and the removal of thoughts of forgetting. It is not counted as a complete nine-bayt witness. Al-Husri’s **زهر الآداب**, I, pp. 208–209, [Shamela 10768/190](https://shamela.ws/book/10768/190)–191, provides eight of the nine bayts and the Abu al-Sa'ib anecdote; it does not quote our bayt 3.
4. Biography: al-Zirikli, **الأعلام**, IV, **p. 227**, [photographed page](https://alkitabdar.com/wp-content/uploads/zirikli_alam4_2002.pdf#page=227), checked against [Shamela 12286/3646](https://shamela.ws/book/12286/3646). Udhayna is his father Yahya’s epithet. The stated death is **circa** 130 AH / 747 CE, so the optional exact death-year field is left empty. Al-Aghani XVIII, p. 234, supports the Medinan jurist/poet description and Malik’s transmission from him.

Local photographs, the two manually collated complete texts and `collation.txt` are in `media/research/inna-allati-zaamat/`. Video frames show every half; the nine complete studio cards were inspected. These cards identify the upload’s intended spelling but do not replace the audio or scholarly witnesses.

## Collation and interpretation

The performed order matches both complete witnesses. Important main-text differences are 1.2 خلقت against Aghani’s جعلت; 2.1 فبك against فيك; 2.2 أبدى against يبدي; 5.2 الضمير إلى الفؤاد against الفؤاد إلى الضمير; 7.2 أخشى صعوبتها وأرجو ذلها against أرجو معونتها وأخشى ذلها; 5.1 وجدتَ against printed وجدتُ; and 9.2 في بعض رقبتها against من أجل رقبتها. Al-Jabburi’s apparatus records the performed alternatives. The recording governs the edition, with the competing main readings explained in the bilingual cards. The short-vowel change at 5.1 was independently aligned in an excerpt and then released afresh; unchanged clips were reused only after byte equality of their actual PCM was checked. The preceding release d13c1b417718c298 remains saved as evidence.

The translation follows the commentaries on three easily flattened images: أقلّها shakes or makes her tremble; فأدقها وأجلها balances slender and full bodily proportions; فسلها removes the thoughts of forgetting, not the beloved. The last verse offers an excuse rather than asserting that the excuse is true. The Abu al-Sa'ib anecdote is attributed to al-Isfahani, not presented as independently established biography.

## Metre

Manually scanned **kamil**. Opening sadr: `إِنْنَلْلَتِي | زَعَمَتْفُؤَا | دَكَمَلْلَهَا` = `– – u – | u u – u – | u u – u –`; the first foot has idmar. Its ajuz: `خُلِقَتْهَوَا | كَكَمَاخُلِقْ | تَهَوَنْلَهَا`, three regular متفاعلن feet. Middle bayt 5: `وَإِذَاوَجَدْ | تَلَهَاوَسَا | وِسَسَلْوَتِنْ` / `شَفَعَضْضَمِي | رُإِلَلْفُؤَا | دِفَسَلْلَهَا`, again regular kamil. Rawiy **ل**; the pronominal ه is wasl and its alif khuruj. Full working scansion: `meter.txt`.

## Every half checked

**Direct playback was unavailable.** Review used two independent full-recording transcriptions, all eighteen final narrow Cohere clips, all eighteen widened Audar clips, the aligned word windows, candidate scores, unconstrained phone passes and the inspected written witnesses. These do not justify claiming direct listening. The final automatic pass flags **7.1** only; the earlier 1.1 flag is also accounted for below. Widened clips deliberately include 0.4 s of neighbouring context; their extra edge words are identified individually.

| Half | Final narrow Cohere | Widened Audar | Decision |
|---|---|---|---|
| 1.1 | إِنَّ الَّتِي زَعَمَتْ فُؤَادَكَ مَلَّهَا | إن التي زعمت فؤادك من لها خلق | The final narrow clip restores ملها; the earlier narrow and widened outputs divide it into من لها. Both printed witnesses and the studio card have ملها; the phone sequence has m-l-l without an intervening n. The widened خلق belongs to the following half. No unequal-token acoustic comparison is used as evidence. |
| 1.2 | خُلِقَتْ هَوَاكَ كَمَا خُلِقْتَ هَوًى لَهَا | خلقها وآكك ما خلقت هوى لها فبسم الله الرحمن الرحيم | Both full transcripts and the final narrow clip give خلقت ... خلقت, as do al-Jabburi and the card. The two-phrase score favours this over Aghani’s جعلت ... جعلت by 19.71. The widened decoder loses word boundaries and invents a formula after the half; no such formula appears in either full transcript or in the narrow clip. |
| 2.1 | فبك الذي زعمت بها وكلاكما | فبك الذي زعمت بها وكلاكما أبداء | Retain فبك: both full transcripts, both isolated readings and the studio card agree. It leads فيك by 5.21; independent phones begin f-a-b-i-k-a. Al-Jabburi’s apparatus records فبك from Rawdat al-muhibbin. The widened أبداء is the next onset. |
| 2.2 | أبدى لصاحبه الصبابة كلها | أبدى لصاحبه الصبابة كلها | Retain past أبدى: both full transcripts, both clip readings and the card agree. It leads يبدي by 8.44; the phone pass starts a-b-d-a. Al-Jabburi’s apparatus explicitly transmits أبدى from several sources. |
| 3.1 | وَيَبِتُ بَيْنَ جَوَانِحِي حُبٌ لَهَا | ويبت بين جوانحي حب لها | Both isolated transcripts shorten يبيت in writing; both full transcripts, both editions and the studio card preserve the verb. It continues the love dwelling in his breast; no lexical substitution. |
| 3.2 | لَوْ كَانَ تَحْتَ فِرَاشِهَا لَأَقَلَّهَا | لو كان تحت فراشها لأقلها ولعدها | Both isolated clips recover the words. The widened tail ولعدها comes from the following ولعمرها. Printed لأقلّها is explained as shaking/trembling in both inspected commentaries; fatha leads the tested kasra by only 2.63, with a following q-a-l sequence in the independent phones. Keep the attested form; do not call the score alone decisive. |
| 4.1 | ولعمرها لو كان حبك فوقها | ولعمرها لو كان حبك فوقها | Both clip transcripts agree with the complete half and the two written witnesses. No change. |
| 4.2 | يَوْمًا وَقَدْ أَضَحِيَتْ إِذًا لَأَظَلَّهَا | يوما وقد ضحيت إذا لأضلها وإذا | The narrow clip inserts an alif in أضحيت; widened Audar gives ضحيت as in both full transcripts, both editions and the card, but writes the following emphatic consonant as ض in لأضلها. Retain ضحيت ... لأظلها. The i/a comparison is only 1.37 and the phones are unstable here; the precise short vowel follows the printed form. Widened وإذا is the next onset. |
| 5.1 | وَإِذَا وَجَدْتَ لَهَا وَسَاوِسَ سَلْوَةٍ | وإذا وجدت لها وساوس سلوة شفيع | Both backends recover the wording. Cohere’s automatic vocalisation gives وجدتَ; the card and al-Jabburi have وجدتُ. The single-word comparison favours وجدتَ by 5.44 and the three-word window by 7.19; the independent phones give w-a-dʒ-a-t-a-l-a-h-a. Adopt the valid performed second-person vowel, preserving the self-address already present in حبك, and revise both translation and commentary. The bilingual card records the printed first-person form. The widened شفيع is the start of the following شفع, not another word in this half. |
| 5.2 | شَفَعَ الضَّمِيرُ إِلَى الْفُؤَادِ فَسَلَّهَا | شفع الضمير إلى الفؤاد فسلها بيضا | Retain الضمير إلى الفؤاد: both full transcripts, both isolated clips and the card agree. The complete five-word candidate leads the reverse order by 42.84. Al-Jabburi’s apparatus and the Aghani footnote attest this order; their main lines reverse it. Widened بيضا belongs to 6.1. |
| 6.1 | بيضاء بكرها النعيم فصاغها | بيضاء باكرها النعيم فصاغها بلبا | Cohere spells بكرها, Audar باكرها. Both editions and the studio card explicitly have باكرها. The acoustic scorer gives equal scores and cannot settle long vowel versus gemination; the independent phones are not used as a long-vowel verdict. The length comparison remains inconclusive. Widened بلبا starts 6.2. |
| 6.2 | بِلَبَاقَةٍ فَأَدَقَّهَا وَأَجَلَّهَا | بلباقه فأدقها وأجلها لم | Both narrow and wide readings recover all three words. The main editions, apparatus and card agree. Widened لم belongs to the next half. |
| 7.1 | لَمَّا عَرَدْتُ مُسَلِّمًا لِيَ حَاجَةٌ | لما عرضت مسلما لي حاجة أخذت | Cohere gives عردت, widened Audar عرضت; both full transcripts, both editions and the card have عرضت. The acoustic scores are identical because the romanisation collapses the relevant distinction; the independent phones are unstable. Retain the attested word and keep the inconclusive consonant comparison here. Widened أخذت is a misread start of أخشى in 7.2. |
| 7.2 | أخشى صعوبتها وأرجو ذلها | أخشى صعوبتها وأرجود لها | Both full transcripts and the narrow clip give أخشى صعوبتها وأرجو ذلها. Audar joins the final boundary as وأرجود لها. The full same-length candidate leads the main editions’ أرجو معونتها وأخشى ذلها by 34.12; the studio card and al-Jabburi’s apparatus support the performed version. |
| 8.1 | منعت تحيتها فقلت لصاحبي | منعت تحيتها فقلت لصاحبي | Both isolated transcripts, the editions and the studio card agree. The greeting is withheld by the woman, not by the companion. |
| 8.2 | ما كان أكثرها لنا وأقلها | ما كان أكثرها لنا وأقلها | Both clips agree. The chosen interpretation follows the inspected Jabburi explanation: few words of greeting would mean much to the lover. The alternative past/present contrast is recorded in both commentary layers. |
| 9.1 | فَدَنَا وَقَالَ: لَعَلَّهَا مَعْذُورَةٌ | فدعنا وقال لعلها معذورة | Cohere recovers فدنا; widened Audar inserts an ain in فدعنا. Both full recordings, both editions and the card have فدنا. It supplies the companion’s approach before his suggestion; retain it. |
| 9.2 | في بعض رقبتها فقلت لعلها | في بعض رقبتها فقلت لعلها | Both full transcripts, both clips and the card agree on في بعض رقبتها. This leads من أجل رقبتها by 17.40. Al-Jabburi records the performed variant. The noun means apprehension or watchfulness, as his gloss explains, not the neck. |

## Acoustic comparisons

Scores are comparative, not probabilities. Candidates have equal word counts. The scorer cannot distinguish some emphatic consonants or vowel length; a close result is explicitly left inconclusive. The accidentally tried ملها / من لها comparison has unequal token counts and is archived as discarded, not used.

| Half | Window, app seconds | Candidates and scores |
|---|---|---|
| 1.2 | 5.66–9.32 | خُلِقَت هَواكَ كَما خُلِقتَ **-38.31**; جُعِلَت هَواكَ كَما جُعِلتَ **-58.02** |
| 2.1 | 10.94–11.52 | فَبِكَ **-11.74**; فِيكَ **-16.95** |
| 2.2 | 16.36–16.68 | أَبدى **-9.28**; يُبدي **-17.72** |
| 3.2 | 30.00–31.20 | لَأَقَلَّها **-15.90**; لَأَقِلَّها **-18.53** |
| 4.2 | 38.68–39.42 | ضَحِيَت **-15.27**; ضَحَيَت **-16.64** |
| 5.2 | 47.32–51.80 | شَفَعَ الضَّميرُ إِلى الفُؤادِ فَسَلَّها **-58.49**; شَفَعَ الفُؤادُ إِلى الضَّميرِ فَسَلَّها **-101.33** |
| 6.1 | 53.24–54.42 | باكَرَها **-11.97**; بَكَّرَها **-11.97** |
| 7.1 | 63.42–64.24 | عَرَضتُ **-17.77**; عَرَدتُ **-17.77** |
| 7.2 | 67.82–72.12 | أَخشى صُعوبَتَها وَأَرجو ذُلَّها **-59.64**; أَرجو مَعونَتَها وَأَخشى ذُلَّها **-93.76** |
| 9.2 | 89.66–92.04 | في بَعضِ رِقبَتِها **-23.53**; مِن أَجلِ رِقبَتِها **-40.93** |
| 5.1 | 42.86–43.68 | وَجَدتَ **-13.86**; وَجَدتُ **-19.30** |
| 5.1-context | 42.04–44.78 | وَإِذا وَجَدتَ لَها **-31.00**; وَإِذا وَجَدتُ لَها **-38.19** |

Independent phone records are saved in `phones.json`. They support the initial خ in خلقت, فبك, and أبدى, but do not resolve the vowel in ضحيت or the emphatic consonant in عرضت. These limits apply to the acoustic evidence.

## Release checks

Nine Arabic and English explanations, eighteen separately translated halves, twenty-nine paired word notes with exact Arabic spans, and the new bilingual poet profile. House-style and scoped content checks pass; the audio upload remains pending. The local final audit checks the current signature and snapshots, every timeline address and aligned word, every note span, and byte equality of the eighteen narrow and eighteen widened clips with the app master.

## Editorial readings

Al-Aghani has Abu al-Saʾib say «وإني لأرجو أن يغفر الله لصاحبك … لحسن ظنه بها وطلبه العذر لها». This supplies the listener, his hope, and its occasion. The last «لعلها» leaves her actual reason open. [Al-Aghani, XVIII, p. 240](https://archive.org/download/AlAghani__1438/Al-Aghani_18.pdf#page=238) · [Al-Husri, I, p. 209](https://shamela.ws/book/10768/191)

At 3–5 al-Jabburi glosses «أقلّها» with «هزها وأرعدها», and «ضحيت» with «أصابتها الشمس». The sung address «وجدتَ» and the printed first person at 5 are explained on the card. Al-Farisi has «شفع الضمير إلى الفؤاد» and explains «فسلها» as «أخرج الوساوس من قلبي». The two orders of mind and heart remain on the second card. The specific acoustic limitations at 4, 6 and 7 are recorded above. [Al-Jabburi, p. 361](https://archive.org/details/4090pdf/page/n360/mode/1up) · [Al-Farisi, III, p. 70](https://shamela.ws/book/16435/558)

Al-Farisi reads 6 as «فأدقها أي خصرها، وأجلها أي أردافها» and at 8 gives «أكثرها في الانتفاع … قلة الألفاظ», followed by «فيما مضى وأقلها الآن». The translation now allows the greeting to be small in the number of words and great in what it means to him. Al-Jabburi’s apparatus confirms the sung half of 7, «أخشى صعوبتها وأرجو ذلها». [Al-Farisi, III, p. 70](https://shamela.ws/book/16435/558) · [Al-Jabburi, p. 363](https://archive.org/details/4090pdf/page/n362/mode/1up)
