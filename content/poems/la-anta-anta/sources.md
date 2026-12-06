# لا أنت أنت ولا الديار ديار

## Recording and extent

[Osama al-Nahari’s recording](https://www.youtube.com/watch?v=PbZQiQ7OHWs), approved proposal 29. It performs **all 64 bayts in order, 128 halves**, without an internal omission or repeat. Original-clock keep **5.77–632.06 seconds**, edited duration **626.29 seconds**, retains approximately half a second beyond the speech at either end. The opening cards, all 64 verse cards and both complete-recording transcriptions were checked against the sequence.

Gain **+4.8 dB** produces **−22.7 LUFS / −1.1 dBTP**. Peak headroom prevents reaching −20 LUFS through gain alone; no additional compression was introduced. `audio.json` records the export. The original video, full transcriptions, alignment, every-half Cohere and widened Audar outputs, 64 complete-bayt controls from each backend, word comparisons and unprompted phonetic probes are retained in `media/work/PbZQiQ7OHWs`. The page photographs and editorial working files are in `media/research/la-anta-anta`.

**Direct playback was unavailable.** The review uses the inspected editions and cards, independent transcriptions, measured word windows and phonetic evidence. Short vowels and consonants that remain uncertain are identified in both reader layers, rather than described as settled by human listening.

## Scholarly sources and attribution

1. **Al-Tabrizi, Sharh Diwan Abi Tammam**, ed. Muhammad Abduh Azzam, **II, poem 68, printed pp.166–182**. All seventeen page images were inspected. Page 183 begins poem 69, establishing the complete count of **64**. [Opening p.166](https://archive.org/details/3901pdf/page/n654/mode/1up) · [p.169](https://archive.org/details/3901pdf/page/n657/mode/1up) · [p.173](https://archive.org/details/3901pdf/page/n661/mode/1up) · [p.177](https://archive.org/details/3901pdf/page/n665/mode/1up) · [Ending p.182](https://archive.org/details/3901pdf/page/n670/mode/1up).
2. **Al-Suli, Sharh Diwan Abi Tammam**, ed. Khalaf Rashid Nu'man, **I, poem 70, printed pp.520–529**. All ten page images were inspected; p.530 begins poem 71. This text has the same 64 bayts in the same order. [Opening p.520](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n520.jpg) · [p.524](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n524.jpg) · [p.526](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n526.jpg) · [Ending p.529](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n529.jpg).

The two editions share material: al-Tabrizi quotes al-Suli, and the modern apparatus compares the commentaries. They are not represented as independent manuscript witnesses. Their explanations inform the sharh and dictionary notes. Source-specific lexical transcriptions and the `scripts/collate.py` report are retained locally; orthographic normalisation does not supersede the photographed vocalisation or apparatus.

The nearby headings identify **Abu Sa'id Muhammad ibn Yusuf al-Thaghri**: al-Tabrizi II p.136 names Abu Sa'id al-Thaghri, p.161 continues the Abu Sa'id sequence; al-Suli I p.516 and its apparatus explicitly connect the kunya with Muhammad ibn Yusuf. [Al-Tabrizi p.136](https://archive.org/details/3901pdf/page/n624/mode/1up) · [p.161](https://archive.org/details/3901pdf/page/n649/mode/1up) · [Al-Suli p.516](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n516.jpg). The poem itself names Abu Sa'id and Manuel. No exact campaign date is inferred without further evidence. Verse 12 names Constantinople. The note in al-Tabrizi II p.169 assigns verse 14 to al-Khalij: fear has become a siege for its people. Al-Khalij is retained as a place name without assigning a modern location that these passages do not establish.

The old-Shamela/Abu Dhabi transcription, book 4387, digital pp.450–456, was used for discovery only. Its missing كنت at 28.2 and corrupt النقص at 30.2 illustrate why it cannot replace the page photographs.

## Textual and interpretive decisions

| Passage | Decision and evidence |
| --- | --- |
| 1.1 | Masculine أنتَ أنتَ follows al-Suli and the card, as self-address. Al-Tabrizi p.166 prints feminine أنتِ أنتِ and discusses the other address. The masculine comparison leads by only 0.64; the recorded short vowels are not independently decisive. Both layers disclose this. |
| 5 | رُمِقن is passive and رَمَقن active. The word windows favour these vowels by 3.53 and 6.56 respectively, with supporting unprompted phones. The translation preserves the reversal of who looks at whom. |
| 6.1; 9.2; 19.2 | في حيث and منه follow al-Tabrizi/card and the recording, against al-Suli’s من حيث and فيه. Gaps are 2.08, 10.30 and 3.35, respectively; the smaller gaps are supporting evidence only. |
| 6.2; 7.2 | The two identical الأسرار denote confidences and sexual intimacy in the commentaries. نضار is choice timber in al-Tabrizi and gold in al-Suli; the word card retains both interpretations. |
| 11.2 | درولية is one place name after بقرى. The independent phones give d a r a uː l i j a; the recorded form is not the transcribers’ several invented word divisions. |
| 12.2 | قسطنطينة follows al-Tabrizi and the word comparison, 9.88 ahead of the longer form. Al-Suli and the card print قسطنطينية; the paired note identifies both forms as Constantinople. |
| 14.2; 26.2 | الحصار and كيف follow al-Tabrizi/card and the recording, against al-Suli’s الطريق and وهي. Comparisons lead by 8.36 and 8.26. |
| 20.1 | Both books/card have الصوى. Although continuous and clipped ASRs substitute الصور or الصواب, the exact 182.54–183.18 edited window favours الصُّوى at −18.77 over الصور at −25.48/−27.09. Unprompted phones end s s u a without r. Retain the route markers and document the decoder disagreement. An accidentally selected أعلام window was discarded, explicitly labelled, and plays no part in this result. |
| 24 | منويل is Manuel, not من ويل. The latter has a different word count, so its forced-score comparison is not decisive. تُثن is jussive passive under the conditional; the recording stretches its last vowel, but that alone does not justify writing تثنى. |
| 28 | Retain light emphatic ن in فلتعلمن: the full-bayt Cohere also supplies the light ending, whereas the score gap is just 0.14. أن in the following half follows al-Tabrizi/card rather than al-Suli’s إن. |
| 30–31 | النقض والإمرار is untying and tightly twisting rope, a metaphor for strategy. The following maxims are Manuel’s consolation to defeated men, not detached advice from the poet. Both translations preserve the quoted speech. |
| 32.2; 33.1 | الأسنة follows al-Tabrizi/card and the recording, 19.87 ahead of al-Suli’s main الشجاعة, which also records الأسنة in the apparatus. فمضى follows al-Tabrizi/card against al-Suli’s يمضي. Ordinary fire is contrasted with Hellfire: the commentators read the exception as restraint against sin. |
| 34.1 | Retain يؤوب. A final magnification confirms that **both photographed main texts print يؤوب**, not يثوب. Al-Tabrizi’s apparatus instead records حتى استفاد الحق. An earlier working interpretation of the small print was corrected in the collation and both word notes before sign-off. The 13.48-point comparison against يثوب is an exploratory acoustic comparison, not evidence of a printed variant. |
| 35 | Al-Amidi, quoted in al-Tabrizi p.173, identifies the “guest” as Manuel and the Byzantines. The pure-milk image therefore admits fierce, ironic hospitality, as well as unadulterated generosity. Both explanations retain that contextual reading. |
| 36 | الجِوار is neighbourhood; جُوار is loud outcry with the hamza of جؤار eased. A separate comparison of the **first** word modestly favours i by 2.65. The earlier comparison sampled the **second** word and must not be used as evidence for the first. Both i and u are recognised for neighbourhood. |
| 38.1 | أن لست follows both editions/card and whole-bayt Cohere. The joined n+l readily becomes ألست in shorter decoding. Comparing two words with one biases forced scores, so the extra comparison is not used to prove a missing word. |
| 39–41 | يقظ is supported by cards, full transcriptions and phones; the 0.79 gap against قصد is weak. المشركون is 4.36 ahead of al-Suli’s المسرفون. ذُلُل is the short plural, supported by phones and the 3.12 gap against ذلول. حين leads al-Suli’s حيث by 11.38. Final يُغار has limited rounded-vowel support and a 2.47 gap; the note also records interpretations involving a star’s setting and jealousy. |
| 44 | مُتَبَهِّم في غرسه is not a corrupt text. Al-Tabrizi p.177 explains the formidable leader among men he cultivated. Card, both full-bayt outputs and phones support it; gaps are 4.35 against متهم and 4.03 for في against al-Suli’s من. The Ansar comparison describes loyal support, not genealogy. |
| 46.1 | مُجَرِّبون, active kasra, follows al-Tabrizi’s express preference, the card and vowelled complete-bayt Cohere. The 0.60 score gap cannot decide the short vowel independently; the word note says so. |
| 47–48 | بِجِذل and ذمار retain the books’ and cards’ dh, while the transcribers and phonetic trace often yield d. The distinction remains qualified in both languages. The 0.19 vowel gap for جذل is not treated as decisive. |
| 50 | All ASRs lose or alter the first ض of ضمنت, and the phonetic pass is imperfect there. The word-window decoder even favours ومنت by 2.42. Retain ضمنت because the printed/card reading supplies the required coherent verb, whereas the alternative does not; disclose this exception explicitly. أعجاسها has s, 3.39 ahead of z, with phone support. تُنقض is passive, 5.22 ahead of active. |
| 56–57 | المُلك is the realm, and جابر عظمه the caliph, in al-Tabrizi’s explanation. Pregnant and nursing meadows are followed by rain-clouds as pregnant she-camels. These images are retained individually in the two translated halves. |
| 59.1 | عُفاتُك is nominative in the magnified editions/card and supported by the phone trace and vowelled whole-bayt Cohere. The earlier drafting case error was corrected **before** the release alignment. |
| 62.1 | The app text begins الناس without و. Most transcriptions, the single-word comparison (10.55) and a same-length three-word comparison (8.40) favour it. Both editions/card and whole-bayt Audar retain والناس. The note preserves this mixed evidence; the initial phonetic fragment may overlap the preceding sound. |
| 64 | يحظوك means passes by or misses here, not favours. The ending asks that death miss the patron and that disasters fall short of him. |

## Metre and rhyme

**Kamil**, rawiy **ر**, checked on the opening and bayt 32. With normal connected pronunciation and rhyme lengthening, the opening sadr scans `ــبـ | ببـبـ | ببــ` (مُتْفاعلن / مُتَفاعلن / مُتَفاعلْ); its ajuz scans `ــبـ | ببـبـ | ـــ` (the last foot with idmar and qat'). The opening is rhymed in both halves. At 32, `هيهات جاذبك الأعنة باسل` scans `ــبـ | ببـبـ | ببـبـ`, and `يعطي الأسنة كل ما تختار` scans `ــبـ | ببـبـ | ـــ`. The commentary text and performed sequence support the same metre.

<!-- release-tables -->

## Final release verification

Release **`0443f8d9c118179e`** contains **64 bayts, 128 translated and performed halves, 179 paired word notes and 609 aligned words**. Every bayt has its own Arabic and English explanation. The final audit checks the current text, manifest, recitation, aligned words, paired note spans and every excerpt. No Arabic change followed this initial release.

All **19 narrow flags** are adjudicated below. The additional 13.1 and 26.1 onset observations are explicitly included in the wider-review table.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 5.1 | بضنفهن اذا رمقن سوافرا | والأعور بيضننهن إذا رمقن سوافرا | The narrow output joins the tanwin of بيض to فهن. Widened Audar adds unrelated words at the edge. Whole-bayt controls retain the intended sequence; the passive رُمِقن is supported by its word-window and independent phones. |
| 7.1 | اذ في القتاده وهي ابخل اي كتير | وارء في القتادة وهي أبخل أيكة | Narrow Cohere splits أيكة into اي كتير; widened Audar recovers it but invents an onset. Both whole-bayt controls recover the tree image and complete sequence in the books/card. |
| 11.1 | قد الجياد كانهن اجادل | قد تلجياد كأنهن أجادل | The two short clips divide قدت الجياد poorly or drop the final t. Complete-bayt controls and both full transcriptions recover the verb; the exact written sequence is on the card and in both sources. |
| 11.2 | بقراد روليه لها اوكار | بقرادرا وليه لها أوكار | بقرى درولية is misdivided into several invented words. Whole-bayt controls retain the sound sequence, and the independent phones support the one place name detailed above. |
| 20.1 | ان يبتكر ترشده اعلام الصور | إن يبتكر ترشده أعلام الصواب | The narrow clip gives الصور and widened Audar الصواب. Both books/card, the correct 182.54–183.18 word-window comparison and independent final phones s s u a support الصوى. See the explicit comparison above; no r is recovered in the unprompted trace. |
| 24.1 | الا تنا المنويل اطراه القني | إلا تنل من ويل أطراف القنا | The narrow clip damages تنل, منويل and أطراف; widened Audar recovers the phrase but splits Manuel’s name. Both full transcriptions, cards, editions and complete-bayt controls support the retained words. The unequal-word-count score is not decisive. |
| 29.1 | لما اتتك فلولهم امدثتهم | لما أتتك فلولهم أمدتهم | Narrow Cohere gives أمدثتهم, and widened Audar أمدتهم. Whole-bayt Audar recovers أمددتهم; the books/card and ironic military-reinforcement metaphor support that form. |
| 32.1 | هيهات جاذبك الاعن تباسل | هيه تجاذبك الأعنة تباسل يعتق | الأعنة باسل is misdivided, and widened Audar adds a final attempt at the following يعطي. Whole-bayt controls preserve the intended words and the reins metaphor in both commentaries. |
| 32.2 | اعط الاسنه كلما تختار | الله يعطي الأسنة كلما تختار | كلما is a joined spelling of كل ما; widened Audar also adds الله. The full controls and printed/card text support the complete half without that addition. الأسنة has separate strong support against الشجاعة. |
| 33.1 | فمضال وان النار دونك خاضها | فمضى لونا النار دونك خاضها | Both short decodes join فمضى لو أن. The complete-recording transcripts and complete-bayt Audar preserve the phrase. Whole-bayt Cohere adds unrelated English, absent from Audar and both full recordings; that output is not treated as performed material. |
| 36.2 | للروم من داك الجوار جوار | للروم من ذاك الجوار جوار | Narrow داك substitutes d for the short dh in ذاك; widened Audar recovers ذاك. Both source texts/card agree. The two جوار words have different senses; the correct separate vowel comparison is described above. |
| 38.1 | الست نعم الجار للسنن الاولي | الجار ألست نعم الجار للسنن الأولى | Narrow and wider decoding merge أن لست to ألست; widened Audar also admits the preceding الجار. Whole-bayt Cohere has أن لست, agreeing with both books/card. The two-word versus one-word forced comparison cannot decide omission. |
| 40.2 | اسفاره فهمومه اسفاره | أسفاره فهمومه أسفار | The narrow clip adds h to the terminal أسفار; widened Audar has أسفار. One whole-bayt decoder also adds h, but the written witnesses and rhyme support no possessive pronoun. The same breath-related effect appears at 48.2. |
| 48.2 | متسلهن ولا اضيع دمارهن | مدسلهن ولا أضيع دمار | Narrow decoding merges مذ سلهن and appends a pronoun to ذمار; wider Audar recovers the overall structure without the pronoun but still gives d. The underlying noun is in both sources/card, and its consonant remains qualified in both layers. |
| 50.1 | ومنت له اعجاسها وتكفلت | ومنة له أعجازها وتكفلت | All decoders obscure the first ض and sometimes substitute z in أعجاسها. Retain ضمنت as the coherent printed/card verb, while explicitly recording that the audio comparisons do not securely recover its onset. The independent word comparison and phones support s in أعجاسها. |
| 51.2 | انا يقاد الجحفل الجرار | من النايقاد الجحفل الجرار | Narrow أنا and wider من النا are misdivisions of أنى. The full controls, both books/card and the syntax retain the interrogative meaning “how”; no added noun or prefix belongs here. |
| 59.1 | تنداعفاتك للعفات وتغتدي | تندع فاتك للعفات وتغتدي | Both short decodes join تندى عفاتك and render the connected t of العفاة inconsistently. Whole-bayt Cohere and the magnified source/card vowels support nominative عُفاتُك; no word is missing. |
| 61.1 | ومودتي لك لا تعار بلايذا | ومودتي لك لا تعار بلائى | بلايذا/بلائى joins بلى إذا. Whole-bayt Cohere recovers the explicit exception and the source/card sequence. |
| 61.2 | ما كان تامور الفواد يعارق | ما كان تامور الفؤاد يعار | Only the narrow clip appends q to يعار. Neither the wider nor the whole-bayt controls contains it; no additional letter or word is justified. |

## All-half wider review

All 128 halves received a widened Audar decode, including the unflagged halves. The table records every additional normalised difference. Many are adjacent-word fragments admitted by the 0.4-second margins. Both backends also decoded all 64 complete bayts independently; their exact outputs appear below. The unrelated output at 31.2 disappears in those controls; one whole-bayt Cohere output at 33 also introduces unrelated English, absent from Audar and both full-recording outputs. Neither is treated as performed text.

| Half | Widened Audar | Decision |
| --- | --- | --- |
| 3.1 | أيام تدمي عينه تلك الدما | الدما is an orthographic approximation to الدمى, the beautiful figures in both sources/card. Complete-bayt controls preserve the image; no blood noun replaces the women here. |
| 3.2 | فيها وتقوم ربه الأقمار | Widened Audar misdivides وتقمر لبه as وتقوم ربه. Both whole-bayt controls recover the gambling verb and his reason, as explained by both commentaries. |
| 4.1 | إذ لا صدوف ولا كنود اسمهما | اسمهما shortens the dual vocalisation of اسماهما. The two named women and both source texts require the dual; the full-bayt controls preserve the construction. |
| 4.2 | كالمعنين ولا نوار نوار | المعنين contracts the long vowel of المعنيين. Nawar is repeated with two different senses, as both books explicitly explain. |
| 5.2 | صور وهن إذا رمقن صوار في حي | في حي is an edge fragment of في حيث at 6.1. The women actively look in this half; the active رَمَقن has separate vowel support. No extra phrase belongs to this half. |
| 6.1 | أرأيت حيث يمتهن الحديث لذي الصبا | Widened Audar invents أرأيت. Complete-bayt Audar and the full recording preserve في حيث; the card/al-Tabrizi agree, and the modest score favours في over al-Suli’s من. |
| 6.2 | وتحصن الأسرار والأسرار إذ | The final إذ is the start of 7.1, admitted by the wider margin. Both occurrences of الأسرار belong here and have distinct meanings in the commentaries. |
| 8.1 | قد صرحات عن محضها الأخبار | صرحات spells out a stretched vowel of صرحت; the singular feminine verb agrees with الأخبار. The books/card and full-bayt controls support it. |
| 8.2 | واستبشرت بفتوحك الأمصار خبر | The trailing خبر begins 9.1. It is not part of this half, which is complete in the narrow and whole-bayt controls. |
| 9.1 | خبر جلى صدى القلوب ضياؤه | صدى replaces صدأ in widened decoding. Both whole-bayt controls and both commentaries preserve the rust-cleansing metaphor. |
| 12.1 | حتى التوى من نقع قسط لها على | قسط لها divides قسطلها. Complete-bayt Cohere recovers the noun, and both sources/card identify dense dust. The phrase does not contain a separate لها. |
| 13.1 | أوقدت من دون الخليج لأهلها | The narrow onset أو is an edge observation. Whole-bayt controls recover أوقدت; the aligned first word and source/card text support the intact verb. |
| 14.2 | من خوف طارئة الحصار حصار | طارئة substitutes for قارعة in widened Audar. Both whole-bayt controls preserve قارعة; الحصار is separately supported against the printed variant الطريق. |
| 17.1 | هناك نار وغنت شب وها هنا جيد | وغنت divides the tanwin of وغىً and the following verb; the final جيد is an edge fragment from جيش. Whole-bayt Cohere preserves the initial ف and intended sequence; Audar omits that short prefix. |
| 19.2 | بعرمرم للأرض منه خوار إن | Trailing إن is the beginning of 20.1. The large-army and bellowing-earth image is otherwise intact; the recorded منه differs from al-Suli’s فيه. |
| 20.2 | أو يسري ليلا فالنجوم منار | يسري spells a lengthened chant vowel for jussive يسر. The conditional syntax and both printed texts retain the shortened form. |
| 21.1 | فالحمات البيضاء ميعاد لهم | الحمات is a vowel-length/word-boundary error for الحمة. Complete-bayt Cohere recovers the singular place name; the editions and card agree. |
| 22.1 | اعلموا بأن الغزو كان كمثله | اعلموا is a decoding error for علموا. Vowelled complete-bayt Cohere recovers the past-tense verb, as required by the narrative and both sources/card. |
| 22.2 | غزوا وأن الغزو منك بوار فلم | Trailing فلم is an attempted completion from the start of 23.1. The half ends with بوار, as in both whole-bayt controls and written witnesses. |
| 23.2 | خوفا تقامك والحديث سرار | خوفا تقامك misdivides خوف انتقامك. Complete-bayt Cohere restores the full noun and its possessive ending; both sources explain the fear-driven whispering. |
| 24.2 | أنا أو تثنى عنه البيض وهي حرار | Initial أنا is a spurious edge completion. تثنى renders the stretched final vowel of conditional تُثن; the source form and grammatical shortening are retained with a bilingual note. |
| 26.1 | لا تفر فقد أقمت وقد رأت | Narrow initial أن and widened لا are incomplete renderings of إلا, the merged conditional إن لا. Whole-bayt controls recover the conditional sentence. No introductory word is missing from the retained clip. |
| 27.1 | في حيث تستمع الهري إذا على | الهري shortens الهرير; complete-bayt Cohere recovers the growling noun. The final على/علا is an orthographic ASR distinction, not a different performed word. |
| 27.2 | وترى عجاج الموت حين يثار فانصرف | فانصرف is a false completion from the start of فانظر in 28.1. Both whole-bayt controls retain only the intended half. |
| 28.2 | لمن أن المقام بحيث كنت فرار | Leading لمن is the tail of فلتعلمن from the preceding half. The actual half begins أن المقام; no independent word is added. |
| 29.2 | بالسوابق العبرات وهي غزار | بالسوابق adds an article to بسوابق. Full controls and both written witnesses preserve the indefinite adjective modifying the tears. |
| 30.2 | أن غير ذاك النقض والإمرار أصغر | Trailing أصغر is a false completion from the onset of الصبر at 31.1. النقض والإمرار is intact and independently explained in the two commentaries. |
| 31.2 | الله عز وجل خالق كل شيء، فرضوا به والشر فيه خيار | Widened Audar invents الله عز وجل خالق كل شيء. Neither full-bayt backend contains that phrase. It is a decoder hallucination, not recited narration or a reason for an audio cut. |
| 34.1 | حتى يئوب الحق وهو المستفي | المستفي is a consonant error for المشتفي; complete-bayt Cohere recovers it. The two magnified main texts both have يؤوب, and the recorded verb strongly supports it. |
| 35.1 | للله در أبي سعيد إنه | للله is a spelling error for لله. The idiom of praise and all subsequent words agree with the source/card text and complete-bayt controls. |
| 38.2 | ولا إذا ما كنت بئس الجار | ولا replaces إلا in widened Audar. The full-bayt construction and both written witnesses retain the exception إلا إذا, completing the previous half’s negative statement. |
| 39.1 | يقض يخاف المشركون شذاته | يقض is a spelling/consonant approximation to يقظ. Whole recordings, card and phonetic evidence support يقظ; its weak score gap against قصد is not used alone. |
| 39.2 | متواضع يعنون له الجبار | يعنون is a lengthened/false-ending decode of يعنو. Complete-bayt Cohere recovers the singular verb, agreeing with الجبار and both sources/card. |
| 40.1 | ذلوا ركائبه إذا ما استأخرت | ذلوا is an automatic rendering of ذُلُل. The card, sources and targeted phones support the short plural, whose comparison also favours it over singular ذلول. |
| 41.2 | نجم الدجى و يغي رحين يغار سم | Widened Audar divides ويغير حين and admits the onset of سمقت from 42.1. Both whole-bayt controls preserve the sequence. The short passive vowel in يُغار remains qualified in the note. |
| 42.1 | سمقت به أعراقه في معشر قط | Trailing قط is the onset of قطب at 42.2. Narrow and whole-bayt controls cover the complete intended half. |
| 42.2 | من قطب الوغى نصب لهم ودوار لا ينقطع | Widened Audar adds material at both edges, including لا ينقطع. Complete-bayt Audar recovers the text. Whole-bayt Cohere adds قد, but neither full-recording transcript nor the books/card corroborates it. |
| 43.1 | لا يأسفون إذا هم سمنت لهم أحسن | Trailing أحسن is an attempted decoding of أحسابهم at the next half’s onset. The intended half is complete in the other controls. |
| 45.2 | لغدا بما ادخر له ولتجاره | Widened Audar loses endings and merges words in لغداً بما ادخروا له لتجار. Complete-bayt Cohere recovers the sequence, which both commentaries explain as spiritual commerce for tomorrow. |
| 47.1 | وعكف بجدل للطعان لقاؤه | Widened and whole-bayt Audar add an initial و, absent from Cohere and both books/card. Retain عكف. The d-like sound in جذل remains explicitly qualified; the short-vowel comparison is inconclusive. |
| 48.1 | والبيض تعلم أن دينا لم يضيع | يَضيع writes out a stretched vowel where the jussive construction has يَضِع. Both printed sources/card have the shortened form; length alone is not evidence of another verb form. |
| 49.1 | وإذا القسي والعوج طارت نبلها | The apparent extra و before العوج comes from spelling the connected vowel of القسي. The full controls and both books/card have the plural bow noun followed directly by its adjective. |
| 51.1 | فدعوا الطريق بن الطريق لعالم | بن is an incomplete rendering of بني. Both books/card and complete-bayt controls preserve the plural vocative بني الطريق, which al-Tabrizi explains as guides. |
| 52.1 | لو أن أيديكم طوال قصرت عنكم | The wider final عنكم is an over-completion from عنه in the next half. Both whole-bayt controls preserve the actual sequence. |
| 52.2 | وإن طغت عنه فكيف تكون وهي قصار | The wider beginning وإن طغت is invented at the boundary. Whole-bayt controls recover عنه فكيف تكون وهي قصار, agreeing with both sources/card. |
| 53.1 | وكوكب الإسلام أية ظلمة يخرج | وكوكب contracts هو كوكب, and trailing يخرج comes from the next half. Both whole-bayt controls recover هو كوكب الإسلام; no pronoun is omitted in the edition. |
| 53.2 | يخرق فم خ الكفر في هرار | فم خ الكفر في هرار misdivides فمخ الكفر فيها رار. Whole-bayt controls and the printed commentaries identify the marrow and its melting state. |
| 57.2 | منذ كنت فيها والسحاب عشار | Audar expands مذ to منذ. Cohere, both books and the card retain مذ; the extra n is not independently supported. |
| 58.1 | أيامنا مصفولة أطرافها | مصفولة substitutes f for q in مصقولة. Cohere recovers the word, and both printed texts/card support polished edges. |
| 60.1 | إمامي معلقة عليك رقابها | إمامي misdecodes هممي in widened Audar. Both whole-bayt controls recover the poet’s ambitions, as in the written texts/card. |
| 60.2 | مغلولة إن الوفاء إيثار | إيثار/إثارة replace إسار in Audar outputs. Whole-bayt Cohere has إسار; the fetter-and-captivity image in the commentary independently confirms the noun. |
| 63.1 | ولذاك شعري فيك قد سمعوا به سحرا | The wider final سحرا begins the following half سحر. The two halves remain correctly divided in the plan and aligned timeline. |
| 64.1 | فسلم ولا ينفك يحظوك الردى | فسلم contracts فاسلم. Both printed sources/card give the imperative of سلامة, and the complete-bayt controls support the closing prayer without an extra verb. |

## Complete-bayt controls

All 64 complete-bayt clips have independent Cohere and Audar outputs. Errors and uncertainties are retained verbatim, without silently replacing them by the edition. Each control is byte-verified against the edited master. These controls do not rely on the written verse as a prompt.

| Bayt | Edited interval | Cohere | Audar |
| --- | --- | --- | --- |
| 1 | 0.37–9.13 | لا أنت أنت ولا الديار ديار .. خف الهوى وتولت الأوطار | لا أنت أنت ولد ديار خف الهوى وتولت الأوطار |
| 2 | 8.99–17.83 | كانت مجاورة الطلول وأهلها زمنا عذاب الورد فهي بحار | كانت مجاورة الطلول وأهلها زمنا عذاب الورد فهي بحار |
| 3 | 17.55–27.21 | أيام تدمي عينه تلك الدمى فيها وتقمر لبه الأقمار | أيام تدمي عينه تلك الدما فيها وتقمر لبه الأقمار |
| 4 | 27.37–36.19 | إذ لا صدوف ولا كنود أسماهما كالمعنيين ولا نوار نوار. | إذ لا صدوف ولا كنود اسماهما كالمعنين ولا نوار نوار |
| 5 | 36.11–45.28 | بِضُ فَهُنَّ إِذَا رُمِقْنَ سَوَافِرًا صُوَرٌ وَهُنَّ إِذَا رَمَقْنَ سِوَارُ | بيض فهن إذا رمقن سوافرا صور وهن إذا رمقن صوار |
| 6 | 45.13–54.77 | بحيث يمتهن الحديث لذي الصبا وتحصن الأسرار والأسرار | في حيث يمتهن الحديث لذي الصبا وتحصن الأسرار والأسرار |
| 7 | 54.49–64.26 | إِذْ فِي الْقَتَادَةِ وَهِيَ أَبْخَلُ أَيْكَةٍ ثَمَرٌ وَإِذْ عُودُ الزَّمَانِ نُضَارُ | إذ في القتادة وهي أبخل أيكة ثمر وإذ عود الزمان نضار |
| 8 | 64.53–74.11 | قَدْ صَرَّحَتْ عَنْ مَحْضِهَا الْأَخْبَارُ، وَاسْتَبْشَرَتْ بِفُتُوحِكَ الْأَمْصَارُ. | قد صرحات عن محضها الأخبار واستبشرات بفتوحك الأمصار |
| 9 | 73.97–83.46 | خبر جلا صدأ القلوب ضياؤه إذ لاح أن الصدق منه نهار | خبر جلى صدأ القلوب ضياؤه إذ لاح أن الصدق منه نهار |
| 10 | 83.71–92.90 | لولا جلاد أبي سعيد لم يزل للثغر صدر ما عليه صدار | لولا جلاد أبي سعيد لم يزل للثغر صدر ما عليه صدار |
| 11 | 93.09–102.46 | (1) قُدَّ الجِيادَ كَأَنَّهُنَّ أَجَادِلٌ بِقُرَادَ رَوْلِيَةٍ لَهَا أَوْكَارُ | قد تلجياد كأنهن أجادل بقراد رولية لها أوكار |
| 12 | 102.69–112.05 | حَتَّى التَوَى مِن نَقْعِ قَسْطَلِهَا عَلَى حِيطَانِ قُسْطَنْطِينَةَ الْإِعْصَارُ | حتى التوام النقع قسط لها على حيطان قسطا طينة الإعصار |
| 13 | 111.77–121.67 | أوقدت من دون الخليج لأهلها نارا لها خلف الخليج شرار | أوقدت من دون الخليج لأهلها نارا لها خلف الخليج شرار |
| 14 | 121.53–131.12 | إِلاّ تَكُنْ حُصِرَتْ فَقَدْ أَضْحَى لَهَا مِنْ خَوْفِ قَارِعَةِ الْحِصَارِ حِصَارُ | إلا تكن حصرت فقد أضحى لها من خوف قارعة الحصار حصار |
| 15 | 131.31–140.67 | لو طاوعتك الخيل لم تقفل بها والقفل فيه شبا ولا مسمار | لو طاوعتك الخيل لم تقفل بها والقفل فيه شبا ولا مسمار |
| 16 | 140.61–150.13 | لَمَّا لَقُوكَ تَوَاكَلُوكَ وَأَعْذَرُوا هَرَبًا فَلَمْ يَنْفَعْهُمُ الْإِعْذَارُ | لما لقوك تواكلوك وأعذروا هربا فلم ينفعهم الإعذار |
| 17 | 149.95–159.06 | فَهُنَاكَ نَارُ وَغَنْ تُشَبُّ وَهَا هُنَا جَيْشٌ لَهُ لَجَبٌ وَثَمَّ مُغَارُ | هناك نار وغنت شب وها هنا جيش له لجب وثم مغار |
| 18 | 159.27–169.24 | خشعوا لصولتك التي هي عندهم كالموت يأتي ليس فيه عار | خشعوا لصولتك التي هي عندهم كالموت يأتي ليس فيه عار |
| 19 | 169.37–178.94 | لما فصلت من الدروب إليهم بعرمرم للأرض منه خوار | لما فصلت من الدروب إليهم بعرمرم للأرض منه خوار |
| 20 | 178.69–188.12 | إن يبتكر ترشده أعلام الصور أو يسري ليلا فالنجوم منار | إن يبتكر ترشده أعلام الصور أو يسري ليلا فالنجوم منار |
| 21 | 188.29–197.76 | فَالْحَمَّةُ الْبَيْضَاءُ مِيعَادٌ لَّهُمْ وَالْقُفْلُ حَتْمٌ وَالْخَلِيجُ شِعَارُ | فالحمات البيضاء ميعاد لهم والقفل حتم والخليج شعار |
| 22 | 197.95–207.43 | عَلِمُوا بِأَنَّ الْغَزْوَ كَانَ كَمِثْلِهِ غَزْوًا وَأَنَّ الْغَزْوَ مِنْكَ بَوَارُ. | اعلموا بأن الغزو كان كمثله غزوة وأن الغزو منك بوار |
| 23 | 207.29–216.97 | فالمشي همس والنداء إشارة خوف انتقامك والحديث سرار | فالمشي همس والنداء إشارة خوفا تقامك والحديث سرار |
| 24 | 216.77–226.77 | إِلاَّ تَنَى الْمَنْوِيلَ أَطْرَافُ الْقَنَىٰ أَوْ تُثْنَىٰ عَنْهُ الْبِيضُ وَهِيَ حِرَارُ | إلا تنل من ويل أطراف القنا أو تثنى عنه البيض وهي حرار |
| 25 | 226.95–236.72 | فلقد تمنى أن كل مدينة جبل أصم وكل حصن غار | فلقد تمنى أن كل مدينة جبل أصم وكل حصين غار |
| 26 | 236.63–246.18 | إِلَّا تَفِرَّ فَقَدْ أَقَمْتَ وَقَدْ رَأَتْ عَيْنَاكَ قِدْرَ الْحَرُوبِ كَيْفَ تُفَارُ - 36:16 And the Lord of the world is the most important thing to do, and the Lord of the world is the most important thing to do. | إلا تفر فقد أقمت وقد رأت عيناك قدر الحرب كيف تفار |
| 27 | 246.31–256.21 | فِي حَيْثُ تَسْتَمِعُ الْهَرِيرَ إِذَا عَلَا وَتَرَى عَجَاجَ الْمَوْتِ حِينَ يُثَارُ | في حيث تستمع الهري إذا على وترى عجاج الموت حين يثار |
| 28 | 256.09–265.37 | فَانْظُرْ بِعَيْنِ شَجَاعَةٍ فَلَتَعْلَمَنْ أَنَّ الْمُقَامَ بِحَيْثُ كُنْتَ فِرَارُهُ | فانظر بعين شجاعة فلتعلما أن المقام بحيث كنت فرار |
| 29 | 265.61–275.21 | لما أتتك فلولهم أمدتهم بسوابق العبرات وهي غزار | لما أتتك فلولهم أمددتهم بسوابق العبرات وهي غزار |
| 30 | 275.39–285.04 | وَضَرَبْتَ أَمْثَالَ الذَّلِيلِ وَقَدْ تَرَى أَنْ غَيْرُ ذَاكَ النَّقْضُ وَالإِمْرَارُ؟ | وضربت أمثال الذليل وقد ترى أن غير ذاك النقض والإمرار |
| 31 | 284.91–294.65 | الصبر أجمل والقضاء مسلط فارضوا به والشر فيه خيار | الصبر أجمل والقضاء مسلط فرضوا به والشر فيه خيار |
| 32 | 294.57–304.12 | هَيْهَا تَجَاذَبَكَ الْأَعِنَّةَ بَاسِلٌ يُعْطِي الْأَسِنَّةَ كُلَّمَا تَخْتَارُ | هيهات جاذبك الأعنة تباسل يعطي الأسنة كلما تختار |
| 33 | 304.25–314.16 | فَمَضَالَ وَنَّ النَّارَ دُونَكَ خَاضَهَا بِالسَّيْفِ إِلَّا أَنْ تَكُونَ النَّارُ - 36:41 And the earth is not the same, and the earth is not the same, and the earth is not the same. | فمضى لونا النار دونك خاضها بالسيف إلا أن تكون النار |
| 34 | 314.43–323.81 | حَتَّى يَأُوبَ الْحَقُّ وَهُوَ الْمُشْتَفِي مِنْكُمْ وَمَا لِلدِّينِ فِيكُمْ ثَارُ | حتى يئوب الحق وهو المستفي منكم وما للدين فيكم ثار |
| 35 | 323.99–333.52 | لله در أبي سعيد إنه للضيف محض ليس فيه سمار | لله در أبي سعيد إنه للضيف محض ليس فيه سمار |
| 36 | 333.45–343.34 | لما حللت الثغر أصبح عاليا ** للروم من ذاك الجوار جوار | لما حللت الثغر أصبح عاليا للروم من ذاك الجوار جوار |
| 37 | 343.23–353.43 | وَاسْتَيْقَنُوا إِذْ جَاشَ بَحْرُكَ وَارْتَقَىٰ ذاكَ الزَّئِيرُ وَعَزَّ ذاكَ الزَّارُ | واستيقنوا إذ جا ش بحرك وارتقى ذاك الزئير وعز ذاك الزار |
| 38 | 353.15–363.47 | 3] أن لست نعم الجار للسنن الأولى إلا إذا ما كنت بئس الجار | اللذة نعم الجار للسنن الأولى إلا إذا ما كنت بئس الجار |
| 39 | 363.63–374.05 | يقظ يخاف المشركون شذاته متواضع يعنو له الجبار | يقظ يخاف المشركون شذاته متواضع يعنوا له الجبار |
| 40 | 374.25–384.25 | ذُلُلٌ رَكَائِبُهُ إِذَا مَا اسْتَأْخَرَتْ أَسْفَارُهُ فَهُمُومُهُ أَسْفَارُهُ | ذلوا ركائبه إذا ما استأخرت أسفاره فهمومه أسفار |
| 41 | 384.31–394.19 | يسري إذا سرت الهموم كأنه نجم الدجى ويغير حين يغار | يسري إذا سرت الهموم كأنه نجم الدجا ويغير حين يغار |
| 42 | 394.09–403.95 | (قَدْ سَمَقَتْ بِهِ أَعْرَاقُهُ فِي مَعْشَرٍ قُطْبُ الْوَغَى نُصُبٌ لَهُمْ وَدَوَارُ) | سمقت به أعراقه في معشر قطب الوغى نصب لهم ودوار |
| 43 | 403.85–413.21 | لا يأسفون إذا هم سمنت لهم أحسابهم أن تهزل الأعمار | لا يأسفون إذا هم سمنت لهم أحسابهم أن تهزل الأعمار |
| 44 | 413.31–423.30 | مُتَبَهِّمٌ فِي غَرْسِهِ أَنْصَارُهُ، عِنْدَ النِّزَالِ كَأَنَّهُمْ أَنْصَارُ. | متبهم في غرسه أنصاره عند النزال كأنهم أنصار |
| 45 | 423.51–433.57 | لفظ لأخلاق التجار وإنهم لغدا بما ادخروا له لتجار | لفض لأخلاق التجار وإنهم لغدا بما ادخروله لتجار |
| 46 | 433.89–444.31 | وَمُجَرِّبُونَ سَقَاهُمُ مِنْ بَأْسِهِ فَإِذَا لُقُوا فَكَأَنَّهُمْ أَغْمَارُ | ومجربون سقاهم من بأسه فإذا لقوا فكأنهم أغمار |
| 47 | 444.43–454.59 | عكف بجدل للطعان لقاؤه خطر إذا خطر القنا الخطار | وعكف بجدل للطعان لقاؤه خطر إذا خطر القنا الخطار |
| 48 | 454.87–464.53 | وَالْبِيضُ تَعْلَمُ أَنَّ دِينًا لَمْ يَضِعْ مُدْسَلَّهُنَّ وَلَا أُضِيعَ ذِمَارُهُ | والبيض تعلم أن دينا لم يضيع مذ سلهن ولا أضيع دماره |
| 49 | 464.25–474.87 | وَإِذَا الْقِيسِيُّ الْعُوجُ طَارَتْ نَبْلُهَا سَوْمَ الْجَرَادِ يَسِيحُ حِينَ يُطَارُ | وإذا القسي والعوج طارت نبلها سوم الجراد يسيح حين يطار |
| 50 | 475.15–485.15 | ومنت له أعجاسها وتكفلت أوتارها أن تنقض الأوتار | ومنة له أعجازها وتكفلت أوتارها أن تنقض الأوتار |
| 51 | 485.29–495.23 | فَدَعُوا الطَّرِيقَ بَنِ الطَّرِيقِ لِعَالِمٍ أَنَّا يُقَادُ الْجَحْفَلُ الْجَرَّارُ | فدعوا الطريق بن الطريق لعالم أن يقاد الجهل الجرار |
| 52 | 495.43–505.08 | لَوْ أَنَّ أَيْدِيَكُمْ طِوَالٌ قَصَّرَتْ عَنْهُ فَكَيْفَ تَكُونُ وَهِيَ قِصَارُ؟ | لو أن أيديكم طوال قصرت عنه فكيف تكون وهي قصار |
| 53 | 504.93–514.84 | هو كوكب الإسلام أية ظلمة يخرق فمخ الكفر فيها رار | هو كوكب الإسلام أية ظلمة يخرق فمخ الكفر فيها رار |
| 54 | 515.07–524.81 | غادرت أرضهم بخيلك في الوغى وكأن أمنعها لها مضمار | غادرت أرضهم بخيلك في الوغى وكأن أمنعها لها مضمار |
| 55 | 524.53–535.07 | وَأَقَمْتَ فِيهَا وَادِعًا مُتَمَهِّلًا *** حَتَّى ظَنَنَّا أَنَّهَا لَكَ دَارُ | وأقمت فيها وادعا متمهلا حتى ظننا أنها لك دار |
| 56 | 535.25–544.95 | بالملك عنك رضا وجابر عظمه أرضى وبالدنيا عليك قرار | بالملك عنك رضا وجابر عظمي أرضى وبالدنيا عليك قرار |
| 57 | 545.15–555.35 | وأرى الرياض حواملا ومطافلا مذ كنت فيها والسحاب عشار | وأرى الرياض حواملا ومطافلا منذ كنت فيها والسحاب عشار |
| 58 | 555.07–565.18 | أيامنا مصقولة أطرافها بك والليالي كلها أسحار | أيامنا مصفولة أطرافها بك والليالي كلها أسحار |
| 59 | 565.29–575.35 | تَنْدَا عُفَاتُكَ لِلْعُفَاةِ وَتَغْتَدِي رُفَقًا إِلَى زُوَّارِكَ الزُّوَّارُ | تندع فاتك للعفات وتغتدي رفقا إلى زوارك الزوار |
| 60 | 575.55–585.51 | هِمَمِي مُعَلَّقَةٌ عَلَيْكَ رِقَابُهَا مَغْلُولَةٌ إِنَّ الْوَفَاءَ إِسَارُ | هممي معلقة عليك رقابها مغلولة إن الوفاء إثارة |
| 61 | 585.41–595.75 | ومودتي لك لا تعار بلى إذا ما كان تامور الفؤاد يعار | ومودتي لك لا تعار بلائذا ما كانت أمور الفؤاد يعار |
| 62 | 595.47–605.55 | الناس غيرك ما تغير حبوتي .. لفراقهم هل أنجدوا أو غاروا | والناس غيرك ما تغيروا حبوتي لفراقهم هل أنجدوا أو غاروا |
| 63 | 605.67–615.38 | وَلِذَاكَ شِعْرِي فِيكَ قَدْ سَمِعُوا بِهِ سِحْرٌ وَأَشْعَارِي لَهُمْ أَشْعَارُ | ولذاك شعري فيك قد سمعوا به سحر وأشعاري لهم أشعار |
| 64 | 615.63–625.96 | تسلم ولا ينفك يحظوك الردى فينا وتسقط دونك الأقدار | فسلم ولا ينفك يحظوك الردى فينا وتسقط دونك الأقدار |

## Fixed-window comparisons

Higher scores fit better. Each candidate set uses an identical interval with 0.3-second margins. All windows measure the same edited master. Unequal-word-count comparisons at 24.1 and 38.1 are retained as exploratory outputs only; they are not evidence of an omitted or added word. Small gaps do not decide a reading alone, and the model is not reliable for vowel length, gemination or dh.

| Half | Edited interval | Candidate | Score |
| --- | --- | --- | ---: |
| 1.1 | 0.86–2.04 | أَنتَ أَنتَ | -25.54 |
| 1.1 | 0.86–2.04 | أَنتِ أَنتِ | -26.18 |
| 5.1 | 38.42–39.20 | رُمِقنَ | -14.77 |
| 5.1 | 38.42–39.20 | رَمَقنَ | -18.30 |
| 5.2 | 43.20–43.86 | رَمَقنَ | -17.72 |
| 5.2 | 43.20–43.86 | رُمِقنَ | -24.28 |
| 6.1 | 45.28–45.38 | في | -11.33 |
| 6.1 | 45.28–45.38 | مِن | -13.41 |
| 9.2 | 81.50–81.98 | مِنهُ | -10.61 |
| 9.2 | 81.50–81.98 | فيهِ | -20.91 |
| 11.2 | 98.60–99.84 | دَرَولِيَةٍ | -19.07 |
| 11.2 | 98.60–99.84 | دَرَوَلِيَةٍ | -21.06 |
| 11.2 | 98.60–99.84 | دُرُولِيَةٍ | -28.20 |
| 12.2 | 108.56–110.22 | قُسطَنطينَةَ | -26.68 |
| 12.2 | 108.56–110.22 | قُسطَنطينِيَةَ | -36.56 |
| 14.2 | 128.62–129.60 | الحِصارِ | -21.22 |
| 14.2 | 128.62–129.60 | الطَّريقِ | -29.58 |
| 19.2 | 176.92–177.40 | مِنهُ | -14.32 |
| 19.2 | 176.92–177.40 | فيهِ | -17.67 |
| 24.1 | 218.76–219.64 | مَنويلَ | -18.99 |
| 24.1 | 218.76–219.64 | مِن ويلِ | -23.76 |
| 24.2 | 222.40–222.88 | تُثنَ | -19.29 |
| 24.2 | 222.40–222.88 | تُثنى | -19.29 |
| 24.2 | 222.40–222.88 | تُثنِ | -21.24 |
| 26.2 | 244.16–244.66 | كَيفَ | -11.68 |
| 26.2 | 244.16–244.66 | وَهيَ | -19.94 |
| 28.2 | 260.58–261.14 | أَنَّ | -10.49 |
| 28.2 | 260.58–261.14 | إِنَّ | -13.88 |
| 30.2 | 282.00–282.96 | النَّقضُ | -23.01 |
| 30.2 | 282.00–282.96 | النَّقصُ | -27.00 |
| 32.2 | 299.80–301.02 | الأَسِنَّةَ | -15.67 |
| 32.2 | 299.80–301.02 | الشَّجاعَةَ | -35.54 |
| 33.1 | 304.40–304.98 | فَمَضى | -19.94 |
| 33.1 | 304.40–304.98 | يَمضي | -23.43 |
| 34.1 | 315.22–316.12 | يَؤوبَ | -19.63 |
| 34.1 | 315.22–316.12 | يُثَوَّبَ | -33.11 |
| 36.2 | 341.86–343.19 | الجُوارِ | -24.85 |
| 36.2 | 341.86–343.19 | الجِوارِ | -26.37 |
| 39.1 | 363.78–364.26 | يَقِظٌ | -18.24 |
| 39.1 | 363.78–364.26 | قَصدٌ | -19.03 |
| 40.1 | 374.40–374.80 | ذُلُلٌ | -21.55 |
| 40.1 | 374.40–374.80 | ذَلولٌ | -24.67 |
| 41.2 | 392.10–392.62 | حينَ | -10.70 |
| 41.2 | 392.10–392.62 | حَيثُ | -22.08 |
| 44.1 | 413.46–414.62 | مُتَبَهِّمٌ | -13.87 |
| 44.1 | 413.46–414.62 | مُتَهَمٌ | -18.22 |
| 44.1 | 413.46–414.62 | مُتَيَمِّمٌ | -23.75 |
| 46.1 | 434.04–435.82 | وَمُجَرِّبونَ | -23.23 |
| 46.1 | 434.04–435.82 | وَمُجَرَّبونَ | -23.83 |
| 47.1 | 445.50–446.40 | بِجِذلٍ | -25.92 |
| 47.1 | 445.50–446.40 | بِجَذلٍ | -26.11 |
| 47.1 | 445.50–446.40 | بِجَذَلٍ | -28.77 |
| 50.1 | 476.50–478.10 | أَعجاسُها | -23.92 |
| 50.1 | 476.50–478.10 | أَعجازُها | -27.31 |
| 50.2 | 482.38–483.20 | تُنقَضَ | -16.32 |
| 50.2 | 482.38–483.20 | تَنقُضَ | -21.54 |
| 59.1 | 566.08–567.32 | عُفاتُكَ | -19.06 |
| 59.1 | 566.08–567.32 | عُفاتَكَ | -20.31 |
| 62.1 | 595.62–596.26 | النّاسُ | -18.79 |
| 62.1 | 595.62–596.26 | وَالنّاسُ | -29.34 |
| 28.1 | 259.32–260.56 | فَلَتَعلَمَن | -22.08 |
| 28.1 | 259.32–260.56 | فَلَتَعلَمَنَّ | -22.22 |
| 36.2 | 340.70–341.78 | الجِوارِ | -15.86 |
| 36.2 | 340.70–341.78 | الجُوارِ | -18.51 |
| 39.1 | 365.72–367.34 | المُشرِكونَ | -28.86 |
| 39.1 | 365.72–367.34 | المُسرِفونَ | -33.22 |
| 41.2 | 392.70–394.04 | يُغارُ | -15.74 |
| 41.2 | 392.70–394.04 | يَغارُ | -18.21 |
| 44.1 | 415.12–415.24 | في | -10.05 |
| 44.1 | 415.12–415.24 | مِن | -14.08 |
| 50.1 | 475.30–475.92 | وَمِنَت | -13.80 |
| 50.1 | 475.30–475.92 | ضَمِنَت | -16.22 |
| 50.1 | 475.30–475.92 | ظَمِنَت | -19.16 |
| 38.1 | 353.30–354.66 | أَلَستَ | -13.31 |
| 38.1 | 353.30–354.66 | أَن لَستَ | -15.47 |
| 62.1 | 595.62–597.64 | النّاسُ غَيرَكَ ما | -28.20 |
| 62.1 | 595.62–597.64 | وَالنّاسُ غَيرَكَ ما | -36.60 |
| 20.1 | 182.54–183.18 | الصُّوى | -18.77 |
| 20.1 | 182.54–183.18 | الصّورِ | -25.48 |
| 20.1 | 182.54–183.18 | الصُّوَرِ | -27.09 |

The unprompted phonetic review is retained in `phones.json` and `phones-20.json`, including timestamps and posterior values. It is supporting evidence, not a human listening verdict. Scoped content and house-style checks pass; the sole content notice is the pending audio upload.

## Bilingual reading

At 1 al-Tabrizi II p. 166 explains the feminine «ما أنتِ التي أعرف», while his note explains the masculine as the man he once was, «في زمانك وشدّة حبك». Al-Suli I p. 520 prints the masculine. At 3 the moons win his wits («وتقمر لبّه أي يذهبن به», p. 166). At 13–14 al-Kharzanji distinguishes the army’s lamp fire from its sparks «في قلوب أعدائك» (II p. 169). The note to 14 explicitly says «إن لم يحصر الخليج، فقد صار خوف أهلها من أبي سعيد حصاراً لهم» and the commentary glosses قارعة as people who tread the road. Al-Suli I p. 522 prints «قارعة الطريق» and cites «الحصار» as the alternative. No inference about an actual siege of Constantinople follows. At 19 the commentator hears the hoofbeats as bellowing or the earth’s inability to bear the weight («لأن حوافر الخيل قد ألجأتها إلى ذلك، وقيل لأنها لا تقلّهم», II p. 170).

At 41 the discussion distinguishes a raid, the stirring of jealousy and the setting of a star («أن يكون من غار النجم», II pp. 175–176). At 44 al-Tabrizi’s II pp. 177–178 distinguish «القوم الذين اصطنعهم وغرسهم» from «الجلدة التي تخرج على الولد». Al-Suli’s printed «مِن غرسه» refers to «جنسه وحاشيته وخدامه ومن تشجع به» (I p. 526). The comparison with the Ansar holds in either construction. At 46 «كسر الراء أبلغ من فتحها» (II p. 178) distinguishes those who have tried war from men whom war has tried. The acoustic record alone does not decide that vowel. For the word cards, compare II p. 174 on proximity and outcry, p. 179 on أعجاس («حيث يقبض الرامي من القوس»), and p. 182, which prints والناس at 62. The initial conjunction is uncertain in the recording. [Al-Tabrizi II, p. 166](https://archive.org/details/3901pdf/page/n654/mode/1up) · [Al-Tabrizi II, pp. 169-170](https://archive.org/details/3901pdf/page/n657/mode/1up) · [Al-Tabrizi II, pp. 174-179](https://archive.org/details/3901pdf/page/n662/mode/1up) · [Al-Suli I, p. 520](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n520.jpg) · [Al-Suli I, p. 522](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n522.jpg) · [Al-Suli I, pp. 525-527](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%201/page/n525.jpg)

At 13 the fire is «ناراً لعسكر يستضيئون بها» (II p. 169). At 14 n. 3 preserves «إن لم يُحصر الخليج». At 50, «الأوتار الأولى جمع وتر القوس» and the second names the claims for revenge (II p. 179). Both instances fall in the same half. [Al-Tabrizi II, p. 169](https://archive.org/details/3901pdf/page/n657/mode/1up) · [Al-Tabrizi II, p. 179](https://archive.org/details/3901pdf/page/n667/mode/1up) · [Al-Tabrizi II, p. 182](https://archive.org/details/3901pdf/page/n670/mode/1up)
