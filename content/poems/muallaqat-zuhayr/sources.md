# Zuhayr's Muallaqa — editorial record

## Recording and scope

- [Osama al-Nahari's recording](https://www.youtube.com/watch?v=rbH1WN16fU8), uploaded with the opening as its title. The cached original's SHA-256 is `83b7dd62768bf94d0148f5b316832e7b217a764dc8cd1db730d72657e26a1b49`.
- Source duration: 535.394 s. Keep **0.48–531.32 s**. The source begins with poetry; no spoken introduction or internal narration is retained. The omitted ending is silence. The first detected onset is approximately 0.985 s and the final silence starts at 530.811 s, leaving about half a second at each end.
- App master: **530.84 s**, mono AAC, **−20.0 LUFS**, **−3.3 dBTP**, obtained with a plain −0.7 dB gain. The timing reference is decoded from that encoded master, not from the original-clock waveform.
- **61 distinct bayts, 122 performed halves**, once each, in the saved order. `media/work/rbH1WN16fU8/edition.json` contains the keep and explicit plan. `transcript.txt` beside it preserves the complete continuous transcription.
- The original-audio screening, full Cohere and Audar transcriptions, per-half Cohere checks, widened Audar checks, forced-alignment comparisons and independent phone decoding are automated evidence. **Direct personal listening was unavailable.** A transcription is not treated as proof of a difficult consonant or of a long vowel.

## Sources inspected

1. **Al-Tabrizi, *Sharh al-qasa'id al-ashr***, al-Muniriyya, 1352 AH, pp. **101–129**. [Opening and occasion](https://shamela.ws/book/37488/100); [first bayt](https://shamela.ws/book/37488/101). The complete chapter was read in the digitised edition; `media/research/muallaqat-zuhayr/tabrizi.txt` preserves the retrieval. Its transmitted alternatives are distinguished from the text it heads each discussion with.
2. **Al-Zawzani, *Sharh al-muallaqat al-sab'***, the Columbia copy catalogued as Cairo, Matba'at al-Sa'ada, **1925**, printed pp. **73–91**. [Catalogue and page viewer](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/77); [scanned volume](https://dlib.nyu.edu/files/books/columbia_aco001333/columbia_aco001333_lo.pdf). Every page of the Zuhayr section was inspected as an image: PDF leaves 77–95 correspond to printed pp. 73–91. The final commentary continues on p. 91 below the opening of Labid's poem. The verses and their sequence were read from the images, not inferred from OCR. `zawzani-columbia.pdf` and `scan-77.png` through `scan-95.png` retain those witnesses locally.
3. **Al-Baghdadi, *Khizanat al-adab***, ed. Abd al-Salam Harun, 4th ed., al-Khanji, 1997, **III, 4–6**. [III, 5](https://shamela.ws/book/12732/939) explicitly attributes the two-bayt form used at our **43–44** to al-A'lam. III, 4 explains the compensation and the phrase describing fully paid wealth; III, 6 recounts the peacemaking. This is independent evidence for retaining the extra bayt rather than silently joining two different halves.
4. **Sibawayh, *al-Kitab***, ed. Abd al-Salam Harun, 3rd ed., al-Khanji, 1988, **III, 85**. [Citation and grammatical explanation](https://shamela.ws/book/23018/938). It explicitly credits Zuhayr with the closing bayt in the performed wording and explains why **يستحملُ** is nominative: it is the predicate of *la yazal*, not another jussive coordinated with the condition.
5. Supplementary collation: ***Sharh al-muallaqat al-tis'***, ed. Abd al-Majid Hammu, al-A'lami, 2001, pp. **182–213**, [opening](https://shamela.ws/book/21574/165). The book is **incorrectly attributed to Abu Amr al-Shaybani**, as its editor and catalogue explicitly acknowledge; it is not represented here as an independent early witness by that author. Its digital text also has evident transcription defects. It was used to locate variants and compare sequence, with the Tabrizi chapter and the photographed Zawzani pages controlling the reading.

The machine collation is saved as `collation-raw.txt`; the two retrieved chapter ranges include neighbouring poems and illustrative quotations, which are not counted as extra Zuhayr verses. The image-based numerical mapping is `collation-status.json`. No claim is made to have produced a full diplomatic transcription of the Zawzani scan.

## Why the recorded and printed counts differ

`abyat_in_full: 62` refers specifically to **the 62 numbered bayts in the inspected Zawzani copy**, not to a reconstructed universal text of the Muallaqa. The 61 performed bayts are not simply its first 61:

| Printed Zawzani number | Performed number |
| --- | --- |
| 1–7 | 1–7 |
| 8, 9 | 11, 8 |
| 10 | omitted |
| 11–15 | 10, 9, 13, 14, 12 |
| 16–21 | 16–21 |
| 22–24 | 23, 24, 22 |
| 25–42 | 25–42 |
| 43 | our 43 has its opening; its other half belongs to our 44 in the two-bayt transmission |
| 44–46 | 45–47 |
| 47, 48 | 49, 48 |
| 49–53 | 50, 52, 51, 56, 54 |
| 54 | omitted |
| 55–60 | 55, 53, 57–60 |
| 61–62 | omitted |

- Printed **10**, the women's ease on their litters, **54**, kindness bestowed on the undeserving, **61**, an old man's folly, and **62**, renewed requests for gifts, are not recited.
- Our **15**, the two peacemakers, is present in Zawzani's footnote on p. 78, outside the numbered sequence, and in Tabrizi's main text on p. 111. The recording places it before the oath.
- Our **43–44** follow the two-bayt transmission cited by Baghdadi. Zawzani p. 86 combines our 43's first half with our 44's second half in one numbered bayt.
- Our **61** is the old grammatical witness cited by Sibawayh; Tabrizi also includes the bayt with different wording. It is not in this Zawzani copy's numbered sequence.

## Metre, spelling and interpretation

- **Tawil**, rawiy **mim**, with the rhyme's final kasra prolonged in performance. The opening scans **فعولن مفاعيلن فعولن مفاعلن** in each half. Our 30.1 scans **فعولن مفاعيلن فعولُ مفاعلن**, with the connected/prolonged plural mim before the following word. Its written short vowel is retained without spelling the performance's prolongation as a new waw.
- The first foot of 32.1 requires the uncontracted jussive **فَتُغلِل**; the initial draft's contracted spelling was corrected before final release. Both main commentaries support it and the independent phone sequence preserves the second l.
- The final bayt's **يستحملُ** follows the explicit grammatical witness in Sibawayh. The kasra in the initial draft was an editorial error and has been corrected.
- The house checker only queries conventional **بن** between names at 15.1 and 33.2. The alif is correctly absent; inserting it would change the established spelling.
- The verse text preserves the recording's plausible readings rather than silently replacing them with the head readings of either commentary. Examples with explicit reader-facing notes include **9.1** (friend/lover), **12.2** (two adjectives without the printed conjunction), **30.2** (carrying young), **39.2** (waters flowing with spears), **42.1** (plural subject), and **45.2** (arrival rather than coming by night). Numerous other recorded forms are alternatives already cited by Tabrizi.
- The animal metaphor for war, the proverbial perfume, and the reference to the she-camel's killer draw on both commentaries. The competing explanations of the tribal name in 31 are attributed, rather than reconciled by inventing a single history.
- At 44 the explanation follows Baghdadi: the wealth is delivered in full without promise or delay. It is not restricted to an unsupported claim about the animals' physical health.
- The harsh maxim at 53 is translated without softening its sense; both explanations identify its setting in a society of force and feud, alongside the poem's sustained argument for peace.
- Existing sourced bilingual poet and reciter profiles are reused.

## Acoustic comparisons

Comparisons use equal-word-count candidates in the actual word or phrase window, with 0.30 s context on either side. A higher score is less negative. The independent phone model is `facebook/wav2vec2-xlsr-53-espeak-cv-ft`; its output was decoded without supplying either candidate. It supplies supporting evidence, not a human-listening verdict.

| Location | Evidence and decision |
| --- | --- |
| 4.2 | The two clipped recognisers insert an article before the final noun. The attested form without an article scores −22.63 against −31.60; the unconstrained phones give a single t after the preceding vowel. Retain the printed form. |
| 7.1 | Both recognisers write dad for the initial consonant of the women-in-litters word. The pair scores −23.92 for dad and −27.35 for za, within the aligner's known weakness for the latter; the phone output does not resolve it. Retain the lexical and printed form; both word cards state the acoustic uncertainty. |
| 14.1 | Both clipped recognisers write d at the start of the pools word. The j/d comparison is −20.63/−20.92, effectively tied; phone decoding also returns a d-like consonant. The printed j-reading gives the required word for accumulated water. Retain it with the unresolved consonant explicitly noted in both cards. |
| 21.2 | Active “becomes great” scores −24.51; passive and causative candidates score −27.03 and −27.24. Tabrizi discusses all three vocalisations. Retain the active reading without claiming that this small gap alone settles the vowel. |
| 28.1 | Recognisers append a pronoun after the prolonged plural ending. The text's plural ending scores −19.15 against −31.03 with the pronoun; independent phones end in m-o, with no h. Do not add a word or pronoun from the recogniser's spelling of the chant. |
| 30.2 | The recorded carrying/pregnancy verb scores −11.72 against −24.20 for the printed birth verb. Both full transcripts and the wider clip recover it. Preserve the recorded reading and explain the printed alternative in both cards. |
| 31.1 | Passive birth scores −16.36 against −20.02 for the active candidate. Retain the passive supported by the commentary's explicit lexical discussion. |
| 32.1 | Contracted/uncontracted scores are −21.95/−22.22, so the acoustic score is not decisive. Both editions, the metre and the unconstrained l-e-l sequence support the uncontracted jussive. Correct the draft accordingly. |
| 35.2 | The passive horse adjective scores −12.70, against −16.32 for the active rider adjective; the independent phones give m-u-l-dʒ-a-m-i. Both readings are transmitted by Tabrizi. Adopt the passive and translate a thousand bridled horses. |
| 36.1 | Active “become alarmed” leads the passive by 5.78 in the contextual phrase and 3.45 in the word-only window. The unconstrained phones give t-a-f-z-a. Adopt the active vowel; the household noun remains nominative. |
| 42.1 | Both continuous transcriptions, the clipped transcription and Audar recover the plural verb. The printed feminine singular leads the word comparison by only 2.47; the phones have k-o without the singular t. Preserve the performed plural and identify the printed subject, “spears”, in the reader note. |
| 43.1 | The initial fa leads wa by 2.36 and appears in the phone sequence. The plural pronoun's lead is only 0.69, but both full transcripts, Audar and the phones recover it; Baghdadi III, 5 quotes it in this transmission. |
| 45.2 | Both full and clipped evidence recover the arriving/appearing verb. The printed visiting-at-night verb leads the numerical fit by only 2.94; the phones preserve l and ayn, rather than r and q. Follow the recording and disclose the printed alternative. |
| 55.1 | The kasra in the spear-butt plural leads damma by 2.57; retain the commentary's vocalisation. |
| 61.1–2 | The phone sequence supports nominative **يستحملُ**, independently of the grammatical witness. The recorded independence verb scores −19.38 against −25.74 for the alternative sparing verb; Sibawayh quotes the recorded form. |

## Verification history

Initial review: text/manifest signature `5d6253176a574ad0…`, **122 narrow clips, 26 flagged halves**, no additional clip-edge flags. A separate Audar pass covered all 26, plus ten unflagged halves selected for editorial comparison. The archived release retains its text, plan, alignment, clip hashes and both reports; subsequent corrections do not overwrite that evidence.

| Initial flag | Decision after independent comparison |
| --- | --- |
| 2.2 | Cohere adds a final h to the wrist word. Audar gives the expected word; the continuous transcription and both commentaries agree. Rhyme-tail artefact. |
| 4.2 | Article insertion; see the scored and phonetic comparison above. |
| 5.1 | Cohere misreads the hearthstone word's consonants. Audar recovers it; both commentaries support it and explain the objects. |
| 6.2 | Cohere merges the particle and shortened greeting. Audar separates them; Tabrizi explicitly transmits the shortened form. No missing word. |
| 7.1 | Za/dad uncertainty is disclosed in both word cards; see above. |
| 7.2 | Cohere adds a pronoun to the place-name. Audar and both full transcriptions recover the name; the apparent addition belongs to the prolonged rhyme. |
| 8.1 | Cohere prefixes extra syllables to the opening verb. Audar gives the expected opening and Zawzani p. 76 supplies the same construction. |
| 10.1 | The narrow Cohere output is unrelated speech. Both full transcripts and widened Audar recover the dawn-departure half; aligned words all score at least 0.461. The failure is confined to that isolated decoding. |
| 12.1 | Cohere appends m to the closing pronoun. Audar and the continuous transcript recover the singular object referring to the valley. |
| 14.1 | The initial consonant of the pools word is unresolved; the editorial limit is explicit in both cards. |
| 15.1 | Cohere confuses the name's emphatic consonant. Audar restores the established tribal name; the conventional written **بن** remains unchanged. |
| 17.1 | Cohere corrupts the finding/proving verb. Audar and both continuous transcripts recover it; the printed witnesses agree. |
| 18.1 | Cohere separates the temporal conjunction into two tokens. Audar and the written witnesses have the normal joined spelling. |
| 18.2 | Cohere distorts the perfume name; Audar splits it into ordinary words. Both continuous transcription and the cited lexical discussion support the proper name. No added syllables are written into the rhyme. |
| 28.1 | False pronoun after the prolonged plural ending; see above. |
| 30.1 | Both recognisers misdivide the mill and the following preposition. The words are individually anchored, and both commentaries explain the mill-sheet construction. The plural mim's connected vowel was supplied in the final spelling. |
| 32.1 | Correct the initial draft to the uncontracted jussive, supported by metre, print and phones. |
| 36.1 | Cohere substitutes a dental fricative for the attack verb's final consonant. Audar recovers it. The separate vowel review changes the following verb to active. |
| 41.2 | Cohere merges “blood of the son” into an invented token. Audar resolves the words and the proper name in their expected order. |
| 43.1 | Cohere changes the conjunction to wa; Audar corrupts the first token. The continuous transcription, the consonant fit and the independent phones support fa. |
| 46.1 | Cohere merges two words. Audar retains both, although it drops an article. The aligner gives a very low score to **ذو**, a documented blind spot in romanisation of the dental consonant; both transcribers nevertheless recover the word. |
| 48.1 | Cohere drops b from the blind-camel image. Audar restores it; both written commentaries explain the same image. |
| 49.1 | Cohere adds m after the pronoun. Audar and the continuous transcript recover the expected form. |
| 49.2 | Cohere turns the rhyme into a personal name. Audar gives the adjective meaning blind; the image and the printed commentary agree. |
| 55.2 | Cohere splits the spearhead word into two ordinary words. Audar and the full transcription recover its consonants; the word card supplies the lexical sense. |
| 61.1 | Cohere adds m after the final pronoun. Audar and Sibawayh's citation support the singular form; the phone review additionally confirms the earlier verb's nominative ending. |

The final release and its exact transcriptions follow.

## Final release

Text/manifest signature: `c103d64b63ada14eee413547f88deaf412dfb7061274da50ba1c7c4cac9ae27b`. All **122** halves were realigned and retranscribed after the final Arabic corrections. The final pass has **25** flagged halves and **no clip-edge flags**. The old 32.1 flag clears; no new address is flagged. Every final widened transcript is unchanged from its initial adjudication above. A fresh Audar pass covers all 25 final flags and ten additional editorial comparisons.

**122 narrow clips and 35 widened clips were compared byte for byte with their intended PCM intervals in the app master.** The saved plan, recitation timeline and word alignment agree on all 122 occurrences and 630 words. Both layers have 61 individual explanations, all 122 English half-translations and 135 matching bilingual note addresses.

The scoped content check passes. Its remaining notices concern the two conventional spellings of **بن** described above and the batch lead’s pending audio publication.

| Half | Final narrow Cohere | Final widened Audar |
| --- | --- | --- |
| 2.2 | مَرَاجِعُ وَشْمٍ فِي نَوَاشِرِ مِعْصَمِهِ | مراجع وشم في نواشر معصم |
| 4.2 | فلأين عرفت الدار بعد التوهم | فلأي عرفت الدار بعد التوهم |
| 5.1 | (1) أفافي يسفعا في معرس مرجل | أثافي سفعا في معرس مرجلا |
| 6.2 | ألاعم صباحا أيها الربع واسلم | ألا عم صباحا أيها الربع وسلمي |
| 7.1 | تَبَصَّرْ خَلِيلِي هَلْ تَرَى مِنْ ضَعَائِنِ | تبصر خليل هل ترى من ضعائن |
| 7.2 | (تَحَمَّلْنَ بِالْعَلْيَاءِ مِنْ فَوْقِ جُرْثُمِهِمْ) | تحملن بالعلياء من فوق جرثمي |
| 8.1 | ((يَتَعْلَوْنَ بِأَنْمَاطٍ عِتَاقٍ وَكِلَّةٍ ) | علون بأنماط عتاق وكلة |
| 10.1 | وَالْإِنسَانُ إِلَّا مَنْ أَعْلَمَنَّهُمْ بِالْإِنسَانِ | بكرنا بكورا واستحرونا بسحرة |
| 12.1 | (ظَهَرْنَ مِنَ السُّبَانِ ثُمَّ جَزَعْنَهُمْ) | ظهرنا من السوبان ثم جزعنه |
| 14.1 | فَلَمَّا وَرَدْنَا الْمَاءَ زُرْقًا دِمَامُهُ | فلما وردنا الماء زرقا دمامه |
| 15.1 | (سَعَى سَاعِيَا غَيْضِ ابْنِ مُرَّةَ بَعْدَمَا ) | سعى ساعيا غيظ ابن مرة بعدما |
| 17.1 | يَمِينًا لَنِعْمَ السَّيِّدَانِ وُدِثْتُمَا | يمينا لنعمة السيدان وجدتما |
| 18.1 | تَدَارَكْتُمَا عَبْسًا وَذُبْيَانَ بَعْدَ مَا | تداركتما عبسا وذبيانا بعدما |
| 18.2 | تفانوا ودقوا بينهم عطر منسمين | تفانوا ودقوا بينهم عطر من شميه |
| 28.1 | وَمَا الْحَرْبُ إِلَّا مَا عَلِمْتُمْ وَذُقْتُمُوهُ | وما الحرب إلا ما علمتم وذقتموه |
| 30.1 | فَتَعْرُكْكُمُوا عَرْكَ الرَّحَابِ ثِفَالِهَا | فتعركمو عركا رحاب ثفالها |
| 36.1 | فَشَذَّ وَلَمْ تَفْزَعْ بُيُوْتٌ كَثِيرَةٌ | فشد ولم تفزع بيوت كثيرة |
| 41.2 | دا مبنى ناهيك أو قتيل المثلم | دم ابن نهيك أو قتيل المثلم |
| 43.1 | وَكُلًّا أَرَاهُمْ أَصْبَحُوا يَعْقِلُونَهُمْ | فكن أراهم أصبحوا يعقلونهم |
| 46.1 | (1) كِرَامٍ فَلَاذُو الْوِتْرِ يُدْرِكُ وِتْرَهُ | كرام فلا ذو وتر يدرك وتره |
| 48.1 | رأيت المنايا خط عشواء من تصب | رأيت المنايا خبط عشواء من تصب |
| 49.1 | وَأَعْلَمُ عِلْمَ الْيَوْمِ وَالْأَمْسِ قَبْلَهُمْ | وأعلم علم اليوم والأمس قبله |
| 49.2 | وَلَكِنَّنِي عَنْ عِلْمِ مَا فِي غَدٍ عَمِيرٌ | ولكنني عن علم ما في غد عمي |
| 55.2 | **يطيع العوالي ركبت كل له ذم | يطيع العوالي ركبت كل له ذمي |
| 61.1 | وَمَنْ لَا يَزَلْ يَسْتَحْمِلُ النَّاسَ نَفْسَهُمْ | ومن لا يزال يستحمل الناس نفسه |

Additional biographical reference for the Umm Awfa note: Abd Allah Abd al-Jabbar, [*Qissat al-adab fi al-Hijaz*, p. 476](https://shamela.ws/book/7454/469), which identifies her as Zuhayr’s wife and records their separation.

The local typesetting proof was inspected at 390 px and 760 px widths using the app’s Amiri font and generated kashida plan. All 26 flagged wide-space halves remain on one line, with no colliding words or clipped marks. These are typography proofs, not native-device playback tests.

### Reading the poem

Al-Tabrizi p. 114 glosses the instalments «يغرمها من لم يجرم ذنباً» and records a named stallion or a mark on a fine camel’s ear for «المزنّم». The multiplication of disaster in 30 joins the grinding mill to a she-camel pregnant again too soon (p. 117). At 42 the two peacemakers are the subject of this text; the commentary has a singular verb referring to their spears. At 61 p. 126 also has «يسترحل الناس نفسه», the man who lets others ride him like a mount. [Al-Tabrizi, pp. 112–114](https://shamela.ws/book/37488/113) · [pp. 116–117](https://shamela.ws/book/37488/116) · [pp. 123–124](https://shamela.ws/book/37488/122) · [p. 126](https://shamela.ws/book/37488/125)
