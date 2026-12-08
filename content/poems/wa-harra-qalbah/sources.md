# وا حر قلباه — al-Mutanabbi

## Recording and extent

- [Osama al-Nahari, official upload](https://www.youtube.com/watch?v=nGsJSom1s0A), 29 April 2024. The upload title is «واحر قلباهُ ممن قلبه شبمُ».
- Source duration 416.055 s. Keep **1.62–404.57 s**, with no internal cuts: 402.95 s of app audio. The source’s opening silence ends near 2.121 s and its closing silence begins near 404.069 s. The cut leaves about half a second on each side of the speech.
- Thirty-eight distinct bayts, seventy-six performed halves, no repeats. The plan follows the recording continuously.
- **Recension qualification:** the three early commentaries below give thirty-seven bayts. The recording inserts «سيعلم الجمع ممن ضم مجلسنا / بأنني خير من تسعى به قدم» as our 15, before «أنا الذي». Al-Badi'i quotes this bayt in that position in his narrative, but the complete thirty-eight-bayt sequence is not the numbered sequence of those commentaries. `abyat_in_full: 38` describes this expanded performed recension; it must not be cited as the count in al-Wahidi. Both introductions and the note at 15.1 disclose the distinction. No bayt from the thirty-seven-bayt sequence is omitted.
- The audio tool applies +2.8 dB, limited by peak headroom: −21.5 LUFS, −1.2 dBTP after export. It does not claim to reach −20 LUFS by clipping the peaks.

## Witnesses and commentary

1. **Al-Wahidi, *Sharh Diwan al-Mutanabbi***, Dieterici’s Berlin edition (1861), **printed pp. 481–486**, bayts 1–37. Inspected page images: [481](https://archive.org/details/carminacumcommen00muta/page/n419/mode/1up), [482](https://archive.org/details/carminacumcommen00muta/page/n418/mode/1up), [483](https://archive.org/details/carminacumcommen00muta/page/n417/mode/1up), [484](https://archive.org/details/carminacumcommen00muta/page/n416/mode/1up), [485](https://archive.org/details/carminacumcommen00muta/page/n415/mode/1up), [486](https://archive.org/details/carminacumcommen00muta/page/n414/mode/1up). The digital parallel is [Shamela 754/241–244](https://shamela.ws/book/754/241), whose page labels are different. The scan confirms the jump from «وما انتفاع» to «أنا الذي», numbered 14 and 15, and closes at numbered 37.
2. ***Mu'jiz Ahmad*, attributed to Abu al-Ala al-Ma'arri**, [Shamela 753/274–279](https://shamela.ws/book/753/274). The poem begins near the end of 274; commentary on the final bayt begins on 278 and continues on 279. Thirty-seven poem quotations, excluding other poets’ illustrative lines. The work supplies alternative explanations and explicitly records several textual variants.
3. **Ibn al-Iflili, *Sharh Shi'r al-Mutanabbi***, ed. Mustafa Ulayyan, **II, pp. 42–56**, [digital pages 271–285](https://shamela.ws/book/37065/271). Thirty-seven bayts. His rubric supplies the occasion: tension when praise was delayed and an ensuing public recitation at court. II, pp. 57–58 narrate the aftermath and subsequent correspondence; this is not presented as evidence that the conditional departure in our 33 had already occurred.
4. **Yusuf al-Badi'i, *al-Subh al-Munbi 'an Haythiyyat al-Mutanabbi***, **I, pp. 67–70**, especially [I, p. 68](https://shamela.ws/book/21498/67), quotes our 15 immediately before our 16. This later narrative anchors the additional bayt; its detailed scene involving Abu Firas is not treated as independent contemporary testimony in the introduction.

Local research is under `media/research/wa-harra-qalbah/`: full fetched pages, extracted verse-only sequences, `collation.txt`, and inspected Berlin images under `media/research/_archive/carminacumcommen00muta/`. `scripts/collate.py` compares thirty-eight performed bayts against three thirty-seven-bayt sequences. Its raw digital differences include transcription faults, not just historical readings: al-Wahidi’s digital «الخاصم»، «القدمث»، «صرت»، «والوحش»، «من»، «لجر»، «قومس» are checked against the Berlin images and their own explanatory prose. Ibn al-Iflili’s «طييه»، «شديدا»، «لحرح» and missing «العيب» are evident digitisation faults; his continuous line at our 18 also runs into the opening prose definition. The retained verse texts do not reproduce those accidents.

The bilingual sharh uses all three early commentaries. At 13 it distinguishes al-Wahidi’s and *Mu'jiz Ahmad*’s contrast between true and false poetic merit from Ibn al-Iflili’s interpretation of apparent prosperity concealing distress. At 17 it follows the explanation of readers learning and debating the verses, without suppressing the alternative account of rivals struggling to compose. At 21 the horse’s paired limbs are coordinated, not anatomically reduced. At 30 «ذان» points to fault and deficiency, not to two people. At 37 the ethnic contrast is the poet’s invective against court rivals, not an editorial judgement.

## Metre and rhyme

**Basit**, with mīm as rawiy and its final ḍamma prolonged in performance. Manual scans of 1 and 23 confirm the attribution: the first sadr divides `وا حَرَّ قَلْ / باهُ مِمْ / مَنْ قَلْبُهُو / شَبِمُو`, **مستفعلن فاعلن مستفعلن فعلن**. At 23.2, `وَسْسَيْفُ وَرْ / رُمْحُ وَلْ / قِرْطاسُ وَلْ / قَلَمُو` gives **متفعلن فاعلن مستفعلن فعلن**, with khabn in the first foot. These phonetic divisions are explanatory only; sukun and performance lengthening are not written into the house text.

## Reading decisions

Scores below are comparable within each same-word-count candidate set; they are not probabilities. All times are on the edited clock. Direct listening was unavailable in this session. The adjudication uses the two continuous transcriptions, narrow and widened excerpts, unconstrained phone decoding, printed images and the commentaries, without claiming human auditory certainty.

| Address | Decision and evidence |
| --- | --- |
| 1.1 | **قلباهُ**. The narrow Cohere explicitly vowels the ending -hu, as does the uploader’s title. Phone decoding gives `q a l b aː h u`. The candidate scores alone do not decide it: -hi −18.33, -hu −19.08. *Mu'jiz Ahmad* reports both from Ibn Jinni; Ibn al-Iflili explains both though attributing -hi to al-Mutanabbi. We retain the performed -hu without treating al-Wahidi’s objection to it as a reason to alter the recording. |
| 2.1 | **أُكَتِّمُ**, the intensive form. Narrow Cohere explicitly gives this form; phones give `u k e t i m u`. Its −20.18 ties أكاتم because the aligner is insensitive to this length distinction, versus −23.42 for أَكتُم. The intensive form is explained by Ibn al-Iflili and printed in the Berlin verse. The score does not independently distinguish the first two forms. |
| 8.2 | **يُوارِيَهُم** against the commentaries’ تواريهم. Both full transcriptions, both excerpt decoders and `j u w a r i a h o m` favour the recorded yā; scores −21.98 versus −26.16. The masculine verb is permissible with the following non-human feminine subject أرض separated from it by the object. The note discloses the printed feminine. |
| 13.2 | **تَحسَبَ**, fatha on sīn; narrow Cohere vowels it thus and scores −19.60 versus −22.61 for kasra. Both are recognised linguistic forms; retain the performance evidence. Widened Audar invents a prose lead-in but recovers the target wording. |
| 19.2 | **فلا تظنن أن الليث يبتسم**, clearly in both continuous transcriptions and the narrow excerpt; al-Wahidi agrees. *Mu'jiz Ahmad* gives مبتسم, and Ibn al-Iflili also has فلا يغرنك. Both alternatives are in word notes. |
| 22.1–2 | **الجحفلين … يلتطم**, matching al-Wahidi and the two full transcriptions. *Mu'jiz Ahmad* prints الموجتين but expressly offers الجحفلين; Ibn al-Iflili’s quotation also has ملتطم in the second half, while his prose uses يلتطم. |
| 23.1–2 | **الخيل … والسيف والرمح**, without initial fa. Both full and both excerpt transcriptions agree. All three early commentaries consulted print فالخيل … والحرب والضرب. Retain the coherent performed variant and disclose it in the paired notes; do not add an unheard connective. |
| 28.1 | **رعيتم**. Both full transcriptions and widened Audar recover it; narrow Cohere gives رأيتم. The scores are inconclusive (رأيتم −17.90; رعيتم −19.42), and the independent phone trace does not clearly separate the medial consonant. Retain the unanimously printed reading with its clear sense “honour the relationship”; the paired note states the acoustic limit. |
| 33.2 | **ودَّعتهم**, first person, as in al-Wahidi and Ibn al-Iflili, both full transcripts and both excerpt transcripts. *Mu'jiz Ahmad* gives ودعنهم, assigning the action to the camels. The scores modestly support the retained reading: −27.25 versus −30.08. |
| 35.1 | **مكان لا صديق به**, as performed and printed by al-Wahidi and Ibn al-Iflili; *Mu'jiz Ahmad* has بلاد لا صديق بها. The word card records this lexical and agreement difference. |
| 37.1 | **تقول**, agreeing with the two full and two excerpt transcriptions, the Berlin page and Ibn al-Iflili; −21.42 against −25.28 for يقول, the digital *Mu'jiz Ahmad* reading. |
| 38.1–2 | **مِقة … كَلِم**. Both narrow and widened ASR spell the first as مقت, but phones give `m i q a t u n`, the case-inflected noun meaning affection. Narrow Cohere’s كرم in the last half is contradicted by widened Audar’s كلم, the two full transcriptions and phones `k e l i m u`. All three commentaries explicitly define love and words here. |

## Release verification

The text/manifest signature is `220b107d9f7d91b0`. The corresponding release folder preserves the exact text, manifest, recitation, alignment, verifier output, widened clips and their hashes. The alignment is split for memory at **232.17 s → 23.1**, an inter-bayt silence; this is not an audio edit. The next half begins at 232.53 s, following 22.2’s end at 231.60 s.

All **76 halves** were independently transcribed by Cohere. The comparison flagged **8 halves**, each widened by 0.4 s on either side for Audar. Seven additional variant-bearing halves received widened checks, making **15 widened excerpts**. The following table quotes the actual decoder outputs, including their mistakes.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 1.1 | وَاحَرَّ قَلْبَاهُ مِمَّنْ قَلْبُهُ شَبِمُ | وحرق الباه ممن قلبه شبه | The decoder joins وا حر; no word is absent. Audar misdivides قلباه and substitutes شبه. Narrow Cohere and the full phone trace preserve the text and the -hu ending; see the vowel decision above. |
| 4.1 | قَدْ زُرْتُهُ وَسُيُوفُ الْهِنْدِ مُغْمَدَتْ | قد زرته و سيوف الهند مغمدة | مغمدت is a spelling of pronounced case-linked tāʾ rather than a different verb. Widened Audar, both continuous transcripts and Berlin p. 481 retain مغمدة. The subject is the sheathed swords. |
| 4.2 | وَقَدْ نَظَرْتُ إِلَيْهِ وَالسُّيُوفُ دَمُرْ | وقد نظرت إليه والسيوف دم | Cohere appends an r to the sustained final vowel. Audar and both full transcripts recover دم, which the printed witnesses and their explanation of blood-covered swords confirm. |
| 28.1 | وَبَيْنَنَا لَوْ رَأَيْتُمْ ذاكَ مَعْرِفَةٌ | وبينا لو رعيتم ذاك معرفة | Retain رعيتم on both full transcriptions, widened Audar and all editions. The score gap of 1.52 and the phone trace do not independently resolve the medial consonant; both word notes disclose the limit. |
| 28.2 | إن المعارف في أهل النهاد ممم | إن المعارف في أهل النهادم | Both crops merge the boundary between النهى and ذمم. The independent phones give a clear ð i m a m o after n u h a. The full Cohere and the commentaries preserve the correct sequence; no word is omitted. |
| 34.2 | وَالْأَرْضِ الْأَرْضِ الْمُؤْمِنِينَ أَنْ لَا تُفَارِقَهُمْ فَالرَّاحِلُونَ هُمُ | أن لا تفارقهم فالراحلون هم | The narrow decoder invents a preceding phrase. Widened Audar recovers the complete actual half, with أن لا written separately. Both full transcripts agree; retain the contracted spelling ألّا. |
| 38.1 | هذا عتابك إلا أنه مقت | هذا عتابك إلا أنه مقت | Both spell مقت, but the unconstrained phones give m i q a t u n, the inflected مقة. All commentaries explain love, not hatred. Keep the noun with tāʾ marbuta. |
| 38.2 | [21] قد ضُمِّن الدر إلا أنه كَرِمٌ | قد ضم من الدرء إلا أنه كلم | The narrow l/r substitution is corrected by widened Audar, both full transcripts, all three definitions and the independent k e l i m u phone sequence. Retain كلم, “words”. |

Final review: 38 individual Arabic and English explanations, 76 individually translated English halves, 98 paired notes with exact spans, 397 aligned words. The integrity check compared all 76 narrow and 15 widened PCM excerpts byte for byte with the edited master. House harakat and the scoped content check pass; its only warning is the deliberately deferred batch audio upload. All typesetting-report halves were proofed at mobile and desktop widths with no wrapping. Local logs, `transcript.txt`, `integrity.json` and the two proof images preserve the review.

## Notes on the explanations

Ibn al-Iflili describes the delayed praise, the remarks at court and the public recitation, «فقال وأنشدها في محفل من العرب والعجم». Al-Badiʿi puts «سيعلم الجمع ممن ضم مجلسنا» immediately before «أنا الذي نظر الأعمى إلى أدبي». [Ibn al-Iflili, II, p. 42](https://shamela.ws/book/37065/271) · [Al-Badiʿi, I, p. 68](https://shamela.ws/book/21498/67).

At 6 al-Wahidi places a regret inside the victory and relief from fighting inside that regret. At 12 the prince is the only judge. At 34 blame for the separation falls on those who could have kept the poet, and at 38 «عتاب مني إليك» fixes the direction of the reproach. [Al-Wahidi, p. 242](https://shamela.ws/book/754/242) · [Al-Wahidi, p. 244](https://shamela.ws/book/754/244).
