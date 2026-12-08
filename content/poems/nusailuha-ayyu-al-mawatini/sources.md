# نسائلها أي المواطن حلت

## Recording and extent

- [Osama al-Nahari’s recording](https://www.youtube.com/watch?v=27Zf3OJDAbQ), approved proposal 28, 29 November 2026. **44 bayts, 88 performed halves**, continuous, with no omitted or repeated verse. The two complete-recording transcriptions and every inspected studio card agree on that sequence.
- Original-clock keep **4.75–408.27 s**; edited duration **403.52 s**. Initial detected speech begins around original 5.252 s and the final audible tail ends around 407.774 s. The cut retains about half a second on both sides and removes nothing inside the poem.
- Gain **+4.7 dB**, resulting in **−20.4 LUFS / −1.1 dBTP**; peak headroom limits gain without clipping.
- Research, source audio, original video, all 44 cards, two full transcriptions, word alignment, 88 narrow Cohere excerpts, 88 wider Audar excerpts, 44 complete-bayt controls from each backend, fixed-window comparisons and 21 phonetic probes are retained under `media/work/27Zf3OJDAbQ` and `media/research/nusailuha-ayyu-al-mawatini`.
- **Direct playback was unavailable.** Decisions use those inspected and measured sources, not a claim of human listening. The unresolved consonants and vowels are identified below and in both reader layers.

## Inspected scholarly sources

1. **Al-Tabrizi, Sharh Diwan Abi Tammam**, ed. Muhammad Abduh Azzam, **I, poem 27, printed pp.299–308**. All ten page photographs inspected, followed by p.309 to confirm the next poem. This source supplies the full count of **44**. [Opening p.299](https://archive.org/details/3901pdf/page/n343/mode/1up) · [p.301](https://archive.org/details/3901pdf/page/n345/mode/1up) · [p.303](https://archive.org/details/3901pdf/page/n347/mode/1up) · [p.305](https://archive.org/details/3901pdf/page/n349/mode/1up) · [p.307](https://archive.org/details/3901pdf/page/n351/mode/1up) · [Ending p.308](https://archive.org/details/3901pdf/page/n352/mode/1up).
2. **Al-Suli, Sharh Diwan Abi Tammam**, ed. Khalaf Rashid Nu'man, **I, poem 27, printed pp.344–347**. All four page photographs inspected; p.348 begins poem 28. It gives the same 44 in the same order. [Opening p.344](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n344.jpg) · [p.345](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n345.jpg) · [p.346](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n346.jpg) · [Ending p.347](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n347.jpg).

These editions share textual material; al-Suli’s apparatus explicitly cites al-Tabrizi and other commentaries. Their inspection is not evidence of two independent manuscript traditions. Both supply the attribution to **Hubaysh ibn al-Mu'afa, judge of Nisibis and Ra's Ayn**, and inform the sharh and dictionary notes. The old-Shamela/Abu Dhabi transcription, book 4387, pp.199–203, was used only to locate the poem: it drops أنهم in 38, prints corrupt الغيابة at 30 and has unreliable vowels.

The two manually checked lexical transcriptions and `scripts/collate.py` report are retained locally. They normalise spacing and orthography for comparison; they do not replace the photographed vowels or the apparatus. The collation identifies main-text differences at 9, 18, 21, 24, 33 and 38. At 30 both inspected main texts have **الغياية**, not the old digital text’s الغيابة.

## Decisions and interpretations

| Passage | Evidence and editorial decision |
| --- | --- |
| 1 | Al-Tabrizi pp.299–300 discusses whether **أيّت** is an unusual verb of settling, shortened from تأيّت, or connected to repeated interrogation. Both explanations are disclosed. The translation uses settling without claiming a unanimous etymology. |
| 2 | Both commentaries explicitly explain the unhamzated **أومت**; it is not “corrected” into أومأت. |
| 7–8 | أصمى kills on the spot; أشوى strikes a non-vital part. The hypothetical other archer would wound rather than kill. |
| 9 | Al-Tabrizi/card/performance **عليها … لازب**, against al-Suli’s main **عليه … لازم**. The pronoun comparison favours عليها by 3.22; both complete-bayt decoders recover the retained phrase. The following explicit eye makes it reasonable to understand his eye here, not assert that the beloved weeps. |
| 11 | Both editions/card print **أنّى … وأنّى**. The full and clipped decoders often give أن or أن نـ. Before the following hamzat al-wasl, final long ā is shortened to avoid two adjacent vowelless consonants: anna-staqallat / wa-anna-staqarrat. The independent trace has doubled n followed by a, not a missing phrase. The first two-word fit favours أنى by 5.65 over أن; the second is within 0.86 and cannot decide vowel length. Retain the attested where/wherever construction and explain the liaison in the note. |
| 13 | The commentary permits an echo but also favours the answering bird called صدى. Both layers preserve that interpretive choice rather than silently settling it. |
| 14–16 | Night’s جران is a resting camel’s neck; الجوزاء is Orion. The mount’s full girths, strengthened back and reliability at night are separate qualities. The spirit comparison is figurative speed. |
| 17 | The enlarged card and al-Tabrizi print **شُدّت … وحُطّت**. The whole-phrase comparison is effectively tied (0.67), and the phone trace’s last short vowel is unclear. Retain the written passive while recording the commentary’s active alternatives in both cards. |
| 18 | **الرعية** is al-Tabrizi/card/performance against al-Suli’s البرية. The short-window gap is only 2.00, but both full transcripts, narrow Cohere, and both complete-bayt controls recover الرعية. The wider-half Audar prayer-like text is an unrelated decoder hallucination; it disappears when the full bayt is supplied. |
| 19 | Final **حُبَيشٌ حُبَيشُ بنُ المعافى** follows the magnified al-Tabrizi p.303 and original card, both explicitly nominative, with rounded endings in the unprompted phone trace. The initial genitive draft was corrected despite its 3.97-point higher forced score: the photograph and independent phones are stronger evidence for these endings. The repeated name is written text, not a recording repeat. **أُمِرّت** is passive “were tightly twisted”; rounded initial phones and a 2.63-point comparison support the printed vowel. Conventional بنُ between names is the only house-style prompt. |
| 21, 24 | Recorded **وقد** and **وأحيا**, also al-Tabrizi’s readings, lead al-Suli’s فقد and فأحيا by 6.77 and 5.68. Both complete-bayt decoders agree. |
| 23 | The affairs are entrusted to him as a burden bound at his waist, then sheltered under his wings. Whole-bayt Cohere restores بحقويه and استظلت where Audar misdivides or substitutes the consonant. |
| 24 | The explanation follows أنهج as “made clear”; al-Tabrizi’s apparatus also discusses the intransitive construction and a different الجور reading. No spurious historical event is inferred from the road metaphor. |
| 28 | Both books/card **أظلّت**, while both automatic backends give أضلّت. The forced gap is only 2.57 for ḍ. Independent phones render the consonant as a fricative /v/, as they also do in استظلت at 23.2; this is not secure evidence of a stop ḍ. Retain the written overshadowing verb, which leads naturally to the next verse’s darkness, and explicitly disclose uncertainty in both word notes. |
| 29 | Narrow Cohere adds f to **تطلع**. Both full transcripts, wider Audar, both complete-bayt controls and independent initial t support the unprefixed verb; its comparison leads by 12.23. |
| 30 | Both printed main texts and the card give singular **الغياية**, a cloud. The complete-bayt Cohere also has it. The aligner gives identical scores to singular/plural and cannot decide vowel length; الغيابة is 5.62 lower. Retain the attested singular without treating chant lengthening as a plural ending. |
| 31 | **ارجحنّت** leads the two tested misreadings by 10.20/12.12, and the independent r-dʒ-a-h sequence supports the retained consonants. The source discussion of heaviness versus swaying in fear is preserved. |
| 32 | Both books/card **مضطلع**; every clip backend tends to **مطلع**, which leads by only 2.58. The phone trace compresses the cluster into t-like output. Retain the explained strength-bearing word and disclose the unresolved cluster in both cards. At 32.2 the final h in وجلته is not supported by the independent trace, which ends ti; it reflects the decoder’s rendering of the sustained rhyme. |
| 33 | **تطوع** is ungeminated from طاع يطوع, as the commentary explicitly states. The recording gives **من غيره** (+3.22 over عن), agreeing with al-Tabrizi against al-Suli’s main عن. |
| 37–38 | أبنّت means stayed, not departed or returned. The final **ليهنئ** uses the spelling in al-Tabrizi/card and all transcript contexts, rather than the draft’s ليهنأ. The forced comparison favours a by 4.64, but the independent short vowels are unclear; the note states that limit. Al-Suli’s main text has the hamza-lightened ليهن تنوخ, with ليهنئ تنوخاً in its apparatus. |
| 39 | **في** has a low narrow alignment score but is recovered by all full and complete-bayt transcripts and the independent f-i-l sequence; no word is omitted. **صغراً** has a nearly tied comparison (0.19), but both complete-bayt controls, both books/card and the phonetic fricative support it over the wider clip’s صبراً. |
| 40–41 | God is the subject of بنى. The footing metaphor describes inaccessible honour, not an unstable building. In 41 the patron’s judgment outweighs other minds; they, not he, are light. Both complete-bayt controls and the independent k support **حلمك وازنت**, which leads the misdivision by 3.50. |
| 43–44 | Drought is killed figuratively by gifts; its blood goes unavenged. اللتيا والتي names lesser and greater ordeals. The initial edge fragment ان at 43.2 is absent from the wide-half and both complete-bayt controls; the aligned half begins أرقت. |

## Metre and cues

**Tawil**, rawiy **ت**, generally with the performed kasra rhyme. Independently scanned examples (scansion spellings only):

- 1.1: `نُسائِ / لُها أَيْيَلْ / مَواطِ / نِ حَلْلَتي` → `فعولُ / مفاعيلن / فعولُ / مفاعلن`.
- 26.1: `وَيَجْزي / كَ بِلْحُسْنى / إِذا كُنْ / تَ مُحْسِنا` → `فعولن / مفاعيلن / فعولن / مفاعلن`.

Each cue retains the rhyme tail through a 20 ms RMS review at 10 ms hops, seeking 60 ms below −40 dBFS before the next word onset. The updated alignment has all **440 written words**. The master remains unchanged after export; every narrow, widened and complete-bayt excerpt is compared byte for byte with its master interval.

<!-- release-tables -->

## Final release verification

Release **`678892748484590e`** contains **44 bayts, 88 translated and performed halves, 135 paired word notes and 440 aligned words**. Every bayt has its own Arabic and English explanation. The initial `76332e1c08c06d8d` remains preserved. Full alignment was refreshed after the vowel and case corrections above; 0 narrow and 0 widened clips changed PCM and were retranscribed. The remaining 88 narrow and 88 widened clips were reused only after byte comparison with the master. The final audit checks the current text, manifest, recitation, aligned words, paired note spans and every excerpt.

All **9 final narrow flags** are adjudicated here. The extra 43.2 edge observation is covered above and in the wider-review row.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 11.1 | عليها سلام الله ان استقلت | عليها سلام الله أن نستقلت | Retain أنى. Final ā shortens before the following hamzat-al-wasl cluster, giving anna-staqallat; the phones preserve doubled n and a. Both books/card print أنى, and the two-word comparison supports it by 5.65 over أن. |
| 11.2 | وان استقرت دارها واطمانت | وأن نستقرت دارها واطمأنتي | The same liaison explains wa-anna-staqarrat. The independent trace supports that sequence; the candidate scores are within 0.86. Neither the cropped spelling nor the score warrants replacing the attested أنى. |
| 28.2 | اذا ما الامور المشكلات اضلت | إذا ما الأمور المشكلات أضلت | Both backends give أضلت, while books/card print أظلت. The forced 2.57-point lead for ض is not decisive, and independent phones show a fricative like that decoded for ظ at 23.2. Retain the written reading and disclose the unresolved consonant in both notes. |
| 29.2 | فتطلع فيها فجره فتجلت | تطلع فيها فجره فتجلى به | Narrow Cohere’s prefixed f is contradicted by both full transcripts, wide Audar, both complete-bayt controls and initial t in the phone trace. Unprefixed تطلع leads by 12.23. Wider final به begins 30.1; shortened فتجلى does not change the written feminine verb. |
| 31.2 | اذا ما القلوب الماضيات جحنه | إذا ما القلوب الماضيات رجحنة | Retain ارجحنت from both editions/card. The r-dʒ-a-h sequence is present in the independent trace; the retained reading leads the two tested consonantal alternatives by 10.20 and 12.12. Crops repeatedly lose the weak initial syllable. |
| 32.1 | نهوض بثقل العبء مطلع به | نهوض بثقل العبء مطلع به | Both books/card give مضطلع and explain strength to bear a load. The compressed consonant cluster sounds t-like to both decoders and to the phone model; the 2.58-point fit is inconclusive. Retain the written word and disclose this limit in both lexical notes. |
| 32.2 | وان عظمت فيه الخطوب وجلته | وإن عظمت فيه الخطوب وجلته | The independent trace ends in ti without an h. The added h in both decoders’ وجلته reflects the sustained rhyme, not a pronoun; both printed texts/card have وجلت. |
| 41.1 | اذا ما حلوم الناس حلم توازنت | ثبت إذا ما حلم الناس حلمك وازنت | The narrow crop misdivides حلمك وازنت as حلم توازنت. Both complete-bayt controls and independent k recover the possessive; the phrase leads by 3.50. The wider initial ثبت is the tail of المتثبت in 40.2, not an added word. |
| 44.2 | عثارا ولم نخشي اللتي ولا اللتي | عثارا ولم نخش اللتي يا ولا اللتي | The rare pair اللتيا والتي is split or contracted differently by both decoders. The independent l-t-a-i-a supports the diminutive; both commentaries/card print and explain the fixed phrase. The spelling is retained, with no inserted repeated article or extra lexical word. |

## All-half wider review

All 88 halves received a widened Audar decode, including the unflagged halves. The table records every additional normalised difference. Many are adjacent-word fragments admitted by the 0.4-second margins. Both backends also decoded all 44 complete bayts independently; their exact outputs appear below. The unrelated output at 18.1 disappears in those controls and is not treated as performed text.

| Half | Widened Audar | Decision |
| --- | --- | --- |
| 2.2 | إلينا بأطراف البنان وأومتي | Final y is the decoder’s spelling of the sustained rhyme vowel. Both printed texts/card and complete-bayt controls support أومت without added lexical y or hamza. |
| 3.1 | وما كان إلا أنت وتولت بها النوى | Audar joins أن to the following t and then repeats the verb boundary. Narrow and complete-bayt Cohere recover أن تولت; both books/card agree. |
| 8.1 | ولو أنها غير النوى فوقت له بعده | The widened ending بعده is not reproduced by narrow or complete-bayt controls. The wider margin admits the start of بأسهمها in 8.2; no added word enters the text. |
| 8.2 | بأسهمها لم تصم فيه وأشوهت | Retain أشوت, the non-fatal hunting verb explicitly explained in both commentaries. Narrow Cohere and both complete-bayt controls recover it; the wider أشوهت is a spelling error. |
| 9.2 | إذا ما حمام الأيكة في الأيكة غنت | Audar changes the collective الأيك to its singulative الأيكة. Both books/card, narrow Cohere and complete-bayt Cohere have الأيك in both positions. |
| 10.1 | لئن ضمأت أجبان عيني إلى البكاء | Wider Audar substitutes d for ظ and b for ف in ظمئت أجفان. Narrow and complete-bayt Cohere recover both words. البكا/البكاء is the familiar shortened versus full noun, not a different event. |
| 12.1 | ومجهولة الأعلام طامسة الصور | الصوى are guide cairns, explicitly defined in al-Tabrizi p.302. Narrow and complete-bayt Cohere recover الصوى; the wider الصور replaces the sustained final vowel. |
| 12.2 | إذا اعترفت هالعيسو بالركب ضلتي | Audar misdivides اعتسفتها العيس. Narrow and complete-bayt Cohere recover the source/card text exactly; the explanation preserves crossing a pathless waste. |
| 13.2 | أجابت نداء الركب فيها فأصدت تعس | The trailing تعس is the start of 14.1 admitted by the wider margin. Both complete-bayt controls recover فأصدت without a new word in this half. |
| 14.1 | تعسفتها والليل ملق جيرانه | جيرانه represents the lengthened first vowel of جرانه. Both editions explicitly explain the camel’s neck; card and all contexts preserve the same consonants. |
| 14.2 | وجوزاءه في الأفق حين استقلت بمفرده | The appended بمفرده is not in either book/card. The wide margin admits initial بمـ of 15.1; narrow and complete-bayt Cohere have no extra word. The incomplete case spelling of جوزاؤه does not establish a different reading. |
| 15.1 | بمفعمة الأنساع موجدة القرى | القرى is the decoder’s final-alif spelling of القرا, the back. Both printed commentaries define the anatomical noun, and the card agrees. |
| 15.2 | أمون السر تنجو إذا العيس كالتى طمرت | The wider crop lengthens كلت to كالتى and appends طمرت from the start of طموح in 16.1. Narrow and full-recording evidence, the card and the editions support كلت; whole-bayt controls show the same chant lengthening. |
| 16.2 | تخال بها من عدوها طيف جنة إلى | The terminal إلى belongs to 17.1 and is admitted by the wider margin. Narrow and complete-bayt controls contain all six intended words without an internal addition. |
| 17.1 | إلى حيث يلف الجود سهلا مناله | يفل/يلف is a decoder shortening of يلفى. Narrow Cohere and complete-bayt Cohere recover يلفى; both books/card have the passive “is found”. |
| 18.1 | ومن يطع الله ورسوله يطع مخلصينه، ومن يعص الله ورسوله يعص مخلصينه | The widened output is unrelated generated prose. Both full recordings’ transcripts, narrow Cohere and both independent complete-bayt controls recover إلى خير من ساس الرعية عدله. The candidate comparison also favours الرعية over البرية by 2.00. |
| 18.2 | ووقد أعلام الهدى فاستقرت | Wider Audar has ووقد for ووطد. Both full transcripts, narrow Cohere and both complete-bayt controls recover the established verb; both printed sources and the card agree. |
| 19.1 | حبيش حبيش بن المعافى الذي به أمر الله | أمر الله is an extra completion across the next half’s initial أمرت. Narrow and both complete-bayt controls contain only the written half. The final nominative names are independently visible on the enlarged source/card and supported by rounded phonetic endings. |
| 19.2 | ومرت حبال الدين حتى استمرت | Initial ومرت is Audar’s division of أمرت. Both complete-bayt controls recover أمرت; the initial rounded phone and the passive’s 2.63-point lead support أُمِرّت. |
| 22.1 | ونادى المعالي فاستجاب نداءه | The wider output drops the written final t of فاستجابت. Narrow and whole-bayt Cohere recover the feminine verb, agreeing with the feminine plural subject المعالي and both written sources. |
| 22.2 | ولو غيره ناد المعالي لصمت | ناد is a shortened spelling of نادى at liaison. Both books/card and the complete-bayt Cohere have the expected verb; there is no dropped lexical word. |
| 23.1 | وانيطة بحقه الأمور فأصبحت | Audar misdivides ونيطت بحقويه. Narrow and complete-bayt Cohere recover both exact words, which the commentaries explain as entrusting affairs to his waist. |
| 23.2 | بظل جناحيه الأمور استضلت | Wider Audar substitutes ض for ظ. Narrow and complete-bayt Cohere recover استظلت; the fricative phone output provides supporting, limited evidence. Both sources/card and the wing-shadow image agree. |
| 24.2 | وأنه جسبل الجود حين تعفتي | Wider Audar joins the j of أنهج to سبل. Narrow Cohere, complete-bayt Cohere and both books/card recover وأنهج سبل الجود; no word is missing. |
| 25.1 | ويلو بأحداث الزمان انتقامه | يلو is a shortened final-vowel spelling of يلوي. Both printed sources/card and complete-bayt Cohere retain the same verb. |
| 25.2 | إذا ما خطوب الدهر بالناس ألويت | ألويت adds a letter for a stretched vowel. Narrow and both complete-bayt controls recover ألوت, agreeing with the printed source/card text. |
| 26.2 | ويغتفر العظمى إذا نعل زلة يلمون | The wider crop loses the article of النعل and adds يلمون from 27.1. Narrow and both complete-bayt controls recover the complete proverb with no addition. |
| 27.1 | يا أم اختلال المعتفين بجوده | يا أم is a misdivision of يلم. Narrow and complete-bayt Cohere recover يلم اختلال; both books explain repairing the petitioners’ need. |
| 27.2 | إذا ما ملمات الأمور ألمت هما | هما is the beginning of همام in 28.1, admitted by the wider margin. The intended half is complete in narrow and both complete-bayt controls. |
| 28.1 | همام وريو الزندي مستحصد القوى | وريو الزندي spells out sustained case vowels. Narrow and whole-bayt Cohere recover وري الزند; both written sources explicitly explain the fire-stick metaphor. |
| 30.1 | بهم كشفت عنا الغاية وانفرت | Audar merges به انكشفت and shortens الغياية to الغاية. Both full transcripts and complete-bayt Cohere support the underlying words; both books/card give singular الغياية. Singular and plural have identical forced scores, so no number change is inferred from chant lengthening. |
| 30.2 | جلابب جور عمنا فاض محلتي أغاني | جلابب and فض محلت misdivide lengthened vowels and the verb. Narrow Cohere/full recordings and both books/card support جلابيب جور عمنا فاضمحلت. Complete-bayt Cohere’s زور is not corroborated by Audar, which has جور; the wide terminal أغاني is a false completion from the onset of أغر in 31.1. |
| 33.2 | أحبة إذا امتنعت من غيره وتأبة | The leading أحبة is a false completion from the preceding rhyme; narrow and both complete-bayt controls contain only the intended half. Final تأبة miswrites the consonantal t. The recorded من agrees with al-Tabrizi; it leads عن by 3.22. |
| 34.2 | وشمل ندا بين العفات مشتت | ندا/ندى and العفات/العفاة are ASR orthographic renderings. Narrow and complete-bayt Cohere preserve the same generosity-and-petitioners image as both books/card. |
| 35.1 | أبليث لولا أنت لنصر من ندى | Audar fuses أبا الليث and divides لانصرم الندى. Narrow and complete-bayt Cohere recover the phrase, which both editions and the card print. |
| 35.2 | وأدركت الأحداث ما قد تمنتي | Terminal y is a sustained rhyme vowel, not a lexical letter. Narrow and complete-bayt Cohere have تمنت; the card and sources agree. |
| 36.2 | على رعب أحشاؤه وأجنته | Added h/y in أجنت is an automatic rendering of the chant ending. Both sources explain the verb as concealing; the card and narrow/full controls support it without a pronoun. |
| 37.1 | حللت من العز المني في محلت | Audar splits المنيف into المني في and changes the final indefinite ending of محلة. Narrow and complete-bayt Cohere recover the exact written phrase. |
| 37.2 | أقامت بفوديها العلا فأبنت ليهل | Final ليهل comes from the beginning of 38.1 admitted by the wide margin. Both complete-bayt controls recover فأبنت, supported and defined by the written sources. |
| 38.2 | إذا أحصيت أولى البيوت وعدتي | The extra final y renders the sustained kasra of وعدت. All words and the passive counting construction are present in both complete-bayt controls. |
| 39.2 | تتطأت الأحياء صبرا وذلة | Retain صغراً: both complete-bayt outputs, both printed sources and card support it; the next verb “submitted” reinforces the sense. The 0.19-point comparison is inconclusive, while the phone trace is fricative rather than b. Wider تتطأت and ذلة are further consonant/spelling simplifications. |
| 42.2 | إليك بخطب لم تنلك وشلة | شلة is the decoder’s spelling of the final t and vowel. Both complete-bayt outputs recover شلت; the text and commentary identify time’s paralysed hand. |

## Complete-bayt controls

All 44 complete-bayt clips have independent Cohere and Audar outputs. Errors and uncertainties are retained verbatim, without silently replacing them by the edition. Each control is byte-verified against the edited master. These controls were made before the final vowel corrections and do not rely on the written verse as a prompt.

| Bayt | Edited interval | Cohere | Audar |
| --- | --- | --- | --- |
| 1 | 0.39–9.77 | نسائلها أي المواطن حلَّتِ وأي ديارٍ أوطنتها وأيَّتِ | نسائلها أي المواطن حلت وأي ديار أوطنتها وأيت |
| 2 | 9.89–18.43 | وماذا عليها لو أشارت فودعت إلينا بأطراف البنان وأومت | وماذا عليها لو أشارت فودعت إلينا بأطراف البنان وأومت |
| 3 | 18.45–27.65 | وَمَا كَانَ إِلَّا أَنْ تَوَلَّتْ بِهَا النَّوَىٰ فَوَلَّىٰ عَزَاءُ الْقَلْبِ لَمَّا تَوَلَّتِ | وما كان إلا أنت ولت بها النوى فولى عزاء القلب لما تولت |
| 4 | 27.65–36.23 | فَأَمَّا عُيُونُ الْعَاشِقِينَ فَأُسْخِنَتْ وَأَمَّا عُيُونُ الشَّامِتِينَ فَقَرَّتْ | فأما عيون العاشقين فأسخنت وأما عيون الشامتين فقرت |
| 5 | 36.43–45.50 | وَلَمَّا دَعَانِي الْبَيْنُ وَلَّيْتُ إِذْ دَعَا وَلَمَّا دَعَاهَا طَاوَعَتْهُ وَلَبَّتِ | ولما دعاني البين وليت إذ دعا ولما دعا هاطاوعته ولبت |
| 6 | 45.63–54.69 | فلم أر مثلي كان أوفى بذمة ولا مثلها لم ترعى عهدي وذمتي | فلم أر مثلي كان أو فاب ذمة ولا مثلها لم ترع عهدي وذمتي |
| 7 | 54.83–63.84 | مَشُوطٌ رَمَتْهُ أَسْهُمُ الْبَيْنِ فَانْثَنَىٰ صَرِيعًا لَهَا لَمَّا رَمَتْهُ فَأَصْمَتِ | مشوق رمته أسهم البين فانثنى صريعا لها لما رمته فأصمت |
| 8 | 63.85–72.81 | وَلَوْ أَنَّهَا غَيْرُ النَّوَى فَوَّقَتْ لَهُ بِأَسْهُمِهَا لَمْ تُصْمِفْيهِ وَأَشْوَتِ | ولو أنها غير النوى فوقة له بأسهمها لم تصم فيه وأشوت |
| 9 | 72.77–81.76 | كأن عليها الدمع ضربة لازب إذا ما حمام الأيك في الأيك غنت | كأن عليها الدمع ضربة لازب إذا ما حمام الأيكة في الأيكة غنت |
| 10 | 81.71–91.03 | لئن ظمئت أجفان عيني إلى البكا لقد شربت عيني دما فتروت | لئن ضمأت أجبان عيني إلى البكاء لقد شربت عيني دما فتروت |
| 11 | 91.07–100.24 | عَلَيْهَا سَلَامُ اللَّهِ أَنَّ اسْتَقَلَّتِ وَأَنَّ اسْتَقَرَّتْ دَارُهَا وَاطْمَأَنَّتِ | عليها سلام الله أن نستقلت وأن نستقرت دارها واطمأنة |
| 12 | 100.29–109.78 | ومجهولة الأعلام طامسة الصوى إذا اعتسفتها العيس بالركب ضلت | ومجهولة الأعلام طامسة الصور إذا اعترفت هالعيس بالركب ضلت |
| 13 | 109.85–119.29 | إذا ما تنادى الركب في فلواتها أجابت نداء الركب فيها فأصدت | إذا ما تنادى الركب في فلواتها أجابت نداء الركب فيها فأصدت |
| 14 | 119.05–128.53 | تعسفتها والليل ملق جيرانه وجوزاؤه في الأفق حين استقلت | تعسفتها والليل ملقى جيرانه وجوزاؤه في الأفق حين استقلت بموسى |
| 15 | 128.25–137.37 | بمفعمة الأنساع موجدة القرى أمون السرى تنجو إذا العيس كالتي | بمفعمة الأنساع موجدة القرى أمون السرا تنجو إذا العيس كالت |
| 16 | 137.17–146.57 | طموح بأثناء الزمام كأنما تخال بها من عدوها طيف جنتي | طموح بأثناء الزمام كأنما تخال بها من عدوها طيف جنة |
| 17 | 146.45–155.11 | إلى حيث يلفى الجود سهلا مناله وخير امرئ شدت إليه وحطت | إلى حيث يلف الجود سهلا مناله وخير امرئ شدت إليه وحطته |
| 18 | 154.83–164.27 | إلى خير من ساس الرعية عدله ووطد أعلام الهدى فاستقرت | إلى خير من ساس الرعية عدله ووطد أعلام الهدى فاستقرت |
| 19 | 164.31–173.28 | حُبَيْشٌ حُبَيْشُ بنُ المُعَافَى الَّذِي بِهِ أُمِرَّتْ حِبَالُ الدِّينِ حَتَّى اسْتَمَرَّتِ | حبيش حبيش بن المعافى الذي به أمرت حبال الدين حتى استمرت |
| 20 | 173.19–182.04 | وَلَوْلَا أَبُو اللَّيْثِ الْهُمَامُ لَأَخْلَقَتْ مِنَ الدِّينِ أَسْبَابُ الْهُدَىٰ وَأَرَثَّتْ | ولولا أبو الليث الهمام لأخلقت من الدين أسباب الهدى وأرثت |
| 21 | 182.13–191.14 | أقرَّ عمود الدين في مستقره وقد نهلت منه الليالي وعلّت | أقر عمود الدين في مستقره وقد نهلت منه الليالي وعلت |
| 22 | 191.35–200.82 | ونادى المعالي فاستجابت ندائه ولو غيره نادى المعالي لصمت | ونادى المعالي فاستجاب نداءه ولو غيره نادى المعالي لصمت |
| 23 | 200.89–209.79 | وَنِيطَتْ بِحَقْوَيْهِ الْأُمُورُ فَأَصْبَحَتْ بِظِلِّ جَنَاحَيْهِ الْأُمُورُ اسْتَظَلَّتِ | ونيطة بحقه الأمور فأصبحت بظل جناحيه الأمور استضلت |
| 24 | 209.75–218.77 | وأحيا سبيل العدل بعد دثوره وأنهج سبل الجود حين تعفت | وأحيا سبيل العدل بعد دثوره وأنه جسبل الجود حين تعفته |
| 25 | 218.69–227.83 | ويلوي بأحداث الزمان انتقامه إذا ما خطوب الدهر بالناس ألوت | ويلو بأحداث الزمان انتقامه إذا ما خطوب الدهر بالناس الوت |
| 26 | 227.73–237.19 | ويجزيك بالحسنى إذا كنت محسنا ويغتفر العظمى إذا النعل زلت | ويجزيك بالحسنى إذا كنت محسنا ويغتفر العظمى إذا النعل زلت |
| 27 | 236.91–246.25 | يلم اختلال المعتفين بجوده إذا ما ملمات الأمور ألمت | يا لمختلال المعتفين بجوده إذا ما ملمات الأمور ألمت |
| 28 | 245.97–255.01 | هُمَامٌ وَرِيُّ الزَّنْدِ مُسْتَحْصِدُ الْقُوَى إِذَا مَا الْأُمُورُ الْمُشْكِلَاتُ أَضَلَّتِ | همام وريو الزند مستحصد القوى إذا ما الأمور المشكلات أضلت |
| 29 | 254.79–263.92 | إذا ظلمات الرأي أسدل ثوبها تطلع فيها فجره فتجلت | إذا ظلمات الرأي اسدل ثوبها تطلع فيها فجره فتجليت |
| 30 | 263.83–273.07 | به انكشفت عنا الغياية وانفرت جلابب زور عمنا فاضمحلت | بهم كشفت عنا الغاية وانفرت جلابب جور عمنا فض محلك |
| 31 | 272.93–281.95 | أغر ربيط الجأش ماض جنانه إذا ما القلوب الماضيات جحنتي | أغر ربيط الجأش ماض جنانه إذا ما القلوب الماضيات رجحنة |
| 32 | 282.11–290.98 | نهوض بثقل العبء مطلع به وإن عظمت فيه الخطوب وجلته | نهوض بثقل العبء مطلع به وإن عظمت فيه الخطوب وجلته |
| 33 | 291.05–300.08 | تَطُوعُ لَهُ الْأَيَّامُ خَوْفًا وَرَهْبَةً إِذَا امْتَنَعَتْ مِنْ غَيْرِهِ وَتَأَبَّتِ | تطوع له الأيام خوفا ورهبة إذا امتنعت من غيره وتأبت |
| 34 | 300.27–309.55 | له كل يوم شمل مجد مؤلف وشمل ندى بين العفاة مشتت | له كل يوم شمل مجد مؤلف وشمل ندى بين العفات مشتت |
| 35 | 309.67–318.90 | أَبَا اللَّيْثِ لَوْلَا أَنْتَ لَانْصَرَمَ النَّدَى وَأَدْرَكَتِ الْأَحْدَاثُ مَا قَدْ تَمَنَّتِ | أبليث لولا أنت لنصر من ندى وأدركت الأحداث ما قدت منته |
| 36 | 318.89–328.21 | أخاف فؤاد الدهر بطشك فانطوت على رعب أحشاؤه وأجنتي | أخاف فؤاد الدهر بطشك فانطوت على رعب أحشاؤه وأجنته |
| 37 | 328.19–337.31 | حَلَلْتَ مِنَ الْعِزِّ الْمُنِيفِ مَحَلَّةً أَقَامَتْ بِفَوْدَيْهَا الْعُلَىٰ فَأَبَنَّتِ | حللت من العز المني في محله أقامت بفوديها العلا فأبنت |
| 38 | 337.03–346.35 | ليهنئ تنوخا أنهم خير أسرة إذا أحصيت أولى البيوت وعدت | ليهنئ تنوخا أنهم خير أسرة إذا أحصيت أولى البيوت وعدت |
| 39 | 346.49–355.82 | وَأَنَّكَ مِنْهَا فِي اللُّبَابِ الَّذِي لَهُ تَطَأْطَأَتِ الْأَحْيَاءُ صُغْرًا وَذَلَّةِ | وأنك منها في اللباب الذي له تطأطأت الأحياء صغرا وذلة |
| 40 | 355.97–365.05 | بَنَا لِتَنُوخَ اللَّهُ عِزًّا مُؤَبَّدًا تَزِلُّ عَلَيْهِ وَطْأَةُ الْمُتَثَبِّتِينَ | بنى لتنوخ الله عزا مؤبدا تزل عليه وطئت المتثبت |
| 41 | 364.77–374.54 | إذا ما حلوم الناس حلمك وازنت رجحت بأحلام الرجال وخفت | إذا ما حلم الناس حلمك وازنت رجحت بأحلام الرجال وخفت |
| 42 | 374.61–384.08 | إذا ما يد الأيام مدت بنانها إليك بخطب لم تنل ك وشلت | إذا ما يد الأيام مدت بنانها إليك بخطب لم تنلك وشلت |
| 43 | 384.07–393.25 | وَإِنْ أَزَمَاتُ الدَّهْرِ حَلَّتْ بِمَعْشَرٍ أَرَقْتَ دِمَاءَ الْمَحْلِ فِيهَا فَطُلَّتِ | وإن أزمات الدهر حلت بمعشر أرقت دماء المحل فيها فطلت |
| 44 | 393.25–403.23 | إذا ما امتطينا العيس نحوك لم نخف عثارا ولم نخش التيا ولا التي | إذا ما امتطينا العيس نحوك لم نخف عثارا ولم نخش اللتي يا ولا اللتي |

## Fixed-window comparisons

Higher scores fit better. Each candidate set uses an identical interval with 0.3-second margins. The first set of word times preceded the final text revision; these remain measurements of the same edited master. Small gaps do not decide a reading alone, and the model is not reliable for vowel length, gemination or dh.

| Half | Edited interval | Candidate | Score |
| --- | --- | --- | ---: |
| 9.1 | 73.66–74.32 | عَلَيها | -16.76 |
| 9.1 | 73.66–74.32 | عَلَيهِ | -19.98 |
| 11.1 | 93.72–95.63 | أَنّى اِستَقَلَّتِ | -26.78 |
| 11.1 | 93.72–95.63 | أَنِ اِستَقَلَّتِ | -32.43 |
| 11.1 | 93.72–95.63 | إِنِ اِستَقَلَّتِ | -35.12 |
| 11.2 | 96.02–97.62 | وَأَنِ اِستَقَرَّت | -32.44 |
| 11.2 | 96.02–97.62 | وَأَنّى اِستَقَرَّت | -33.30 |
| 11.2 | 96.02–97.62 | وَإِنِ اِستَقَرَّت | -37.85 |
| 17.2 | 152.52–154.96 | شَدَّت إِلَيهِ وَحَطَّتِ | -37.28 |
| 17.2 | 152.52–154.96 | شُدَّت إِلَيهِ وَحُطَّتِ | -37.95 |
| 18.1 | 157.40–158.50 | الرَّعِيَّةَ | -28.62 |
| 18.1 | 157.40–158.50 | البَرِيَّةَ | -30.62 |
| 19.1 | 164.46–165.86 | حُبَيشٍ حُبَيشِ | -33.98 |
| 19.1 | 164.46–165.86 | حُبَيشٌ حُبَيشُ | -37.95 |
| 19.1 | 164.46–165.86 | حُبَيشَ حُبَيشَ | -42.73 |
| 19.2 | 169.08–169.66 | أُمِرَّت | -17.60 |
| 19.2 | 169.08–169.66 | أَمَرَّت | -20.23 |
| 21.2 | 186.84–187.24 | وَقَد | -11.48 |
| 21.2 | 186.84–187.24 | فَقَد | -18.25 |
| 24.1 | 209.90–210.48 | وَأَحيا | -16.73 |
| 24.1 | 209.90–210.48 | فَأَحيا | -22.41 |
| 28.2 | 253.64–254.86 | أَضَلَّتِ | -17.21 |
| 28.2 | 253.64–254.86 | أَظَلَّتِ | -19.78 |
| 29.2 | 259.52–260.30 | تَطَلَّعَ | -14.84 |
| 29.2 | 259.52–260.30 | فَتَطَلَّعَ | -27.07 |
| 30.1 | 265.82–267.06 | الغَيايَةُ | -17.93 |
| 30.1 | 265.82–267.06 | الغَياياتُ | -17.93 |
| 30.1 | 265.82–267.06 | الغَيابَةُ | -23.55 |
| 31.2 | 280.42–281.80 | اِرجَحَنَّتِ | -18.23 |
| 31.2 | 280.42–281.80 | اِرتَجَنَّتِ | -28.43 |
| 31.2 | 280.42–281.80 | اِرتَعَنَّتِ | -30.35 |
| 32.1 | 284.60–285.42 | مُطَّلِعٌ | -19.13 |
| 32.1 | 284.60–285.42 | مُضطَلِعٌ | -21.71 |
| 33.2 | 297.12–297.32 | مِن | -8.46 |
| 33.2 | 297.12–297.32 | عَن | -11.68 |
| 38.1 | 337.18–337.84 | لِيَهنَأ | -13.52 |
| 38.1 | 337.18–337.84 | لِيَهنِئ | -18.16 |
| 39.2 | 353.86–354.40 | صُغراً | -19.15 |
| 39.2 | 353.86–354.40 | صَبراً | -19.34 |
| 41.1 | 367.98–369.77 | حِلمَكَ وازَنَت | -16.91 |
| 41.1 | 367.98–369.77 | حِلمٌ تَوازَنَت | -20.41 |

The unprompted phonetic review covers 21 targeted halves and is retained in `phones.json`, including timestamps and posterior values. It is supporting evidence, not a human listening verdict. Scoped content and house-style checks pass, with only conventional بنُ between names and the pending audio upload reported.

## Bilingual reading

The two openings name «حبيش بن المعافى قاضي نصيبين ورأس عين». At 1 al-Tabrizi offers both «في معنى تأيّت» and «على تكرير السؤال». At 13 he prefers «الصدى الذي هو طائر», allowing an echo as well. At 17 «وإذا رويت بضم الحاء فمعناه أُنيخت» explains the displayed passive; in the active reading «إذا نزل الركب عنها فقد حطّته». At 26 the proverbial fall also applies to one whom «أصابته رزية». At 31 al-Tabrizi gives «ثقلت» and Ibn al-Mustawfi offers «مالت أو اهتزت خوفاً». [Al-Tabrizi I, pp. 299-300](https://archive.org/details/3901pdf/page/n343/mode/1up) · [Al-Tabrizi I, p. 301](https://archive.org/details/3901pdf/page/n345/mode/1up) · [Al-Tabrizi I, p. 302](https://archive.org/details/3901pdf/page/n346/mode/1up) · [Al-Tabrizi I, p. 303](https://archive.org/details/3901pdf/page/n347/mode/1up) · [Al-Tabrizi I, p. 305](https://archive.org/details/3901pdf/page/n349/mode/1up) · [Al-Tabrizi I, p. 306](https://archive.org/details/3901pdf/page/n350/mode/1up) · [Al-Tabrizi I, p. 308](https://archive.org/details/3901pdf/page/n352/mode/1up) · [Al-Suli I, p. 344](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n344.jpg)
