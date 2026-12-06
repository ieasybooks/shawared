# شوق له بين الأضالع هاجس

## Recording and extent

Osama al-Nahari’s [p1FeKCMFlOM](https://www.youtube.com/watch?v=p1FeKCMFlOM), uploaded 19 June 2023, contains all **13 bayts**, in the common order of both inspected editions. There are no repetitions, internal omissions or spoken interruptions. The initial detected silence ends at 3.56 s and final voice decay at 127.544 s; keep **3.06–128.04 original seconds**. The app audio lasts **124.98 s**. A gain of 6.8 dB produces **−20.3 LUFS / −0.9 dBTP** after AAC encoding. The original-clock manifest has **26 halves**; `abyat_in_full` is 13.

The metre is **kamil**, independently scanned. In the opening sadr, `شوقن لهو / بينلأضا / لع هاجسو` gives **متْفاعلن متْفاعلن متفاعلن**; the ajuz `وتذكرن / فصصدر من / ه وساوسو` gives **متفاعلن متْفاعلن متفاعلن**. At bayt 7, `قل للأمي / ر فإننهل / قمرلْلذي` gives **متْفاعلن متفاعلن متفاعلن**, and `ضحكت بهل / أييام وهـ / ي عوابسو` gives **متفاعلن متْفاعلن متفاعلن**. These are phonetic divisions, not proposed orthography. The rawiy is sin with u. The purpose is **reproach**, with substantial **self-praise**; the opening alone does not make the poem a love lyric.

## Witnesses and commentary

1. **Diwan al-Buhturi**, edited by Hasan Kamil al-Sayrafi, Dar al-Ma'arif, **no. 460, printed pp. 1132–1133**. Both pages, their apparatus and the following poem were visually inspected. [P. 1132](https://archive.org/details/20230507_20230507_1209/page/n1196/mode/1up) · [p. 1133](https://archive.org/details/20230507_20230507_1209/page/n1197/mode/1up).
2. **Diwan al-Buhturi**, corrected and prepared for the press by Abd al-Rahman al-Barquqi, Cairo, Matba'at Hindiyya, **1329 AH (1911 CE), II, p. 59**. All thirteen bayts stand between the end of the Sin ode and the next poem, beginning «ناهيك من حرق». The complete page was inspected and transcribed. [Scan](https://archive.org/details/3302pdf1329/page/n294/mode/1up).
3. **Al-Amidi, al-Muwazana**, **II, pp. 79–80**, quotes the first bayt among al-Buhturi’s openings expressing longing. This supports the opening and its literary context, not the full extent. [Text](https://shamela.ws/book/26183/639).
4. **Abd Allah al-Tayyib, al-Murshid**, **IV, pp. 800–801**, quotes all thirteen bayts while discussing the image of poems as brides. His suggested association of Thursday with the hadith narrative is speculative and is not adopted in the reader layers. [Text](https://shamela.ws/book/150936/2252).

Local independent transcriptions are `media/research/shawqun-lahu-bayna/sayrafi.txt` and `barquqi.txt`, compared with `scripts/collate.py`. Both share the full thirteen-bayt sequence. Al-Sayrafi supplies the main lexical commentary. His p. 1132 tentatively dates the poem to **233 AH** and connects it with an intended introduction to al-Mutawakkil through al-Fath ibn Khaqan, for which Ali ibn Yahya al-Munajjim’s help was sought. Both introductions attribute that reconstruction to the editor. The implied emir at 7 is identified with appropriate qualification. The rival account implicit in al-Tayyib’s discussion of post-Mutawakkil decline is not silently combined with al-Sayrafi’s dating.

The explanations distinguish the brisk gait that rescues the traveller (2), the vocative **أعليّ** rather than a comparative (5), the change from addressing Ali to the message for the emir (7–8), **أذال** rather than a malformed conjugation of أذلّ (9), and **صِباح** “beautiful ones” rather than “morning” (12). The final poems remain dedicated to the patron after their author leaves. Tayy and Persia represent the kinship and friendship on which he had relied.

## Reading decisions

Review used two independent full transcriptions, per-half Cohere, widened Audar, equal-word-count forced fits, unconstrained phones, studio cards and the printed pages. **Direct playback was unavailable; no finding is represented as a direct listening judgement.** Forced scores are comparative model scores, not probabilities; they do not reliably distinguish vowel length.

- **1.2 في الصدر:** both full decoders, both clip decoders and the caption at original 9 s have **في الصدر**. The independent trace also has `f i`. Both printed diwans have **للصدر**. The recorded variant is grammatical and has the same metrical value; it is retained and explained in both cards. No unequal-token score was used to decide it.
- **4.1 لم يرع لي:** the full decoders and widened Audar merge the word boundary as «لم ير علي». Narrow Cohere recovers the exact printed wording. The aligned windows separate يرع at **29.20–29.68** and لي at **29.78–29.88 edited seconds**, with confidences **0.782** and **0.991**. Both witnesses and the sentence support the separation; no word is removed.
- **5.2 آيس:** leads يائس by **9.57**, and both clips agree. Both forms are lexical variants, but the performance follows the two printed lemmas.
- **6.1 واعدتني:** leads Cairo’s أوعدتني by **8.60**. The model ties واعدتني and وعدتني; that tie is not evidence about vowel length. Al-Sayrafi, the full Cohere transcript and the kamil foot support the retained long vowel. The shorter clipped spelling is documented below.
- **9.2 يَحسُد:** the full and clipped transcripts agree with Cairo and with al-Sayrafi’s printed «يَحسُدُ». His p. 1133 n. 9 records «يحسد فيهم». The active candidate scores **−15.24**, passive يُحسَد **−20.20**, and يُحمَد **−25.92**. The independent trace begins `j a`, supporting the active voice. The comparison candidate «يُحمَد» is not the printed reading on p. 1133.
- **11.1 وَشُهِرتُ:** the studio card is visibly passive; the independent trace also begins `u a ... u ...`, and both full and clip transcriptions preserve the verb. The translation means that the poet has become renowned, not that he has publicised an omitted object.
- **11.2 فكأنني:** leads Cairo’s وكأنني by only **0.71**, too small to decide. Both full decoders, narrow Cohere, widened Audar, al-Sayrafi and the studio card support f. The free phone trace instead begins with a b-like stop and does not independently resolve that consonant. The continuous ASRs’ final جارس is corrected by both clips to the attested جالس.
- **12.1 القوافي:** leads Cairo’s القصائد by **11.89**; both full and clipped transcriptions and the card agree with al-Sayrafi. The paired card records both readings. هذي is the printed and captioned form; widened هذه is a routine normalisation.

## Final half review

Release **`82c85dfdb49b2d62`** contains 13 bayts, 26 translated halves, 26 timed occurrences, 124 aligned words and 32 paired word notes. The final verifier flags **1.2 and 8.2**, with no separate edge warnings. Seven additional halves were widened for the source collation. All 26 narrow and nine widened clips are checked against the master bytes; current text, plan, timing and aligned words share one signature. The content and house checks pass, with audio publication deferred to the complete batch. The selected wide-spaced halves have been inspected in mobile and desktop proofs without wrapping.

| Half | Narrow Cohere | Widened Audar | Decision |
|---|---|---|---|
| 1.2 | وَتَذَكُّرٌ فِي الصَّدْرِ مِنْهُ وَسَاوِسُهُ | وتذكر في الصدر منه وساوس | Cohere appends a possessive h after the rhyme. Wider Audar and the free trace end in s plus u; both editions and the caption have وساوس, with no pronoun. Keep the recorded في الصدر as discussed above. |
| 4.1 | (لَمْ يَرْعَ لِي حَقَّ الْقَرَابَةِ طَيِّئٌ) | لم ير علي حق القرابة طيء | Extra collation review: the widened decoder merges يرع لي; the narrow output, two distinct aligned windows and both editions settle the written separation. |
| 5.2 | ضَيَّعْتَهَا مِنِّي فَإِنِّي آيِسٌ | ضيعتها مني فإني آيس | Extra review: both clips agree with آيس; the equal-word fit leads يائس by 9.57. |
| 6.1 | وَعَدْتَنِي يَوْمَ الْخَمِيسِ وَقَدْ مَضَى | وعدتني يوم الخميس وقد مضى | Extra review: both clips shorten the spelling to وعدتني. The long vowel in واعدتني follows al-Sayrafi, the full Cohere spelling and the kamil foot; the score does not distinguish these two lengths. |
| 8.2 | مُتَخَلِّفٌ عَنْ غَايَةِ مُتَقَاعِسٌ | متخلف عن غاية متقاعس | Both clips shorten غايتي to غاية. Full Cohere, both printed editions and the studio card preserve the first-person form. The free trace has ... j a t i ... but does not settle length; the fit favours غايةٍ by only 1.15. Retain غايتي and disclose the acoustic limitation in both cards. |
| 9.2 | مَنْ كَانَ يَحْسُدُ مِنْهُمْ وَيُنَافِسُ | من كان يحسد منهم وينافس | Extra review: both clips give يحسد, agreeing with Cairo. The active reading leads passive يُحسَد by 4.96 and يُحمَد by 10.68; see the note above. |
| 11.1 | وشهرت في شرق البلاد وغربها | وشهرت في شرق البلاد وغربها | Extra review: both clips preserve شهرت. The caption and free vowel trace support passive شُهِرت, as translated. |
| 11.2 | فكأنني في كل ناد جالس | فكأنني في كل ناد جالس | Extra review: both clips recover فكأنني ... جالس; the tiny forced f/w margin is not decisive independently. Both print and caption support جالس rather than continuous-ASR جارس. |
| 12.1 | هذي القوافي قد زففت صباحها | هذه القوافي قد زففت صباحها | Extra review: both clips preserve القوافي; widened هذه normalises printed/captioned هذي. The lexical variant القصائد is recorded in both word cards. |

## Listening edition review

Al-Sayrafi p. 1132 places the introduction to court in 233 AH tentatively and says Ali looked after al-Fath’s library. P. 1133 has the fifth Thursday and the change of addressee (6–7). Its printed 9 is «مَن كان يَحسُدُ مِنهم ويُنافِسُ», and n. 9 records «يحسد فيهم». The envy belongs to the rivals. The same page gives the bridal procession and the poems remaining with their recipient (12–13). [p. 1132](https://archive.org/details/20230507_20230507_1209/page/n1196/mode/1up) · [p. 1133](https://archive.org/details/20230507_20230507_1209/page/n1197/mode/1up)
