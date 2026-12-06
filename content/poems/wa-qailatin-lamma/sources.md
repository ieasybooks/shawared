# وَقائِلَةٍ لَمّا أَرَدتُ وَداعَها

## Recording and extent

- Osama al-Waaedh, [his own-channel upload](https://www.youtube.com/watch?v=LFdv6xJItm8), 5 February 2025, 158.256 seconds. Fresh YouTube metadata identifies the channel as أسامة الواعظ; the description is empty.
- Source `LFdv6xJItm8.webm`, SHA-256 `c6f84dd2efbd6475bffae2b7bff5aefef24d260f91f3a100e55d17af760bcd35`, byte-checked against the approved download before reuse of the full Cohere transcript. A separate full Audar transcription was made.
- Keep original **0.96–158.256 s**, all nine bayts in order, then three further performances of bayt 9: **24 performed halves**. Text shows each bayt once. No narration or omitted internal verse.
- The closing repetitions fade progressively. A silence detector labels portions after 142.342 s as silence, but independent original-clock Cohere clips at 104–118, 118–132, 132–145 and 145–158.256 all recover the closing bayt. The final video card is still visible at 150 s. Alignment places the four closing bayts at app 105.18–117.94, 118.22–130.88, 131.16–143.68 and 144.00–156.82 s. The complete recorded fade is retained; it has not been amplified separately or mistaken for an extra verse.
- Gain +7.4 dB; export 157.296 s, **−20.0 LUFS / −1.9 dBTP**. First word at app 0.50 s. No internal cuts.

## Editions, attribution and extent

1. *Diwan Baha al-Din Zuhayr*, Dar Sadir, Beirut, **p. 197**, heading «الوداع الفاجع»: [page image](https://archive.org/details/3439pdf_202001/page/n196/mode/1up). All nine bayts, with two apparatus notes. No publication year is inferred from this scan. Its heading is editorial, so the app uses the opening half as its title.
2. *Diwan al-Baha Zuhayr*, edited by **Muhammad Tahir al-Jablawi and Muhammad Abu al-Fadl Ibrahim**, Dar al-Ma'arif, second edition, **p. 155**, heading «موقف وداع»: [page image](https://archive.org/details/3303pdf_202001/page/n154/mode/1up), [title leaf](https://archive.org/details/3303pdf_202001/page/n1/mode/1up). All nine bayts, in identical order. The title leaf identifies the editors and second edition; no date is supplied here.
3. Al-Umari, *Masalik al-Absar*, **XVIII, p. 153**, [electronic text](https://shamela.ws/book/30189/6428), quotes all nine under Zuhayr. This corroborates attribution and sequence but is not treated as a clean facsimile: electronic «بقائع» at 8.2 differs from both diwan scans.

Both diwan pages were inspected as images, not accepted from OCR. Separate transcriptions `sadir.txt` and `maarif.txt` were collated with `scripts/collate.py`: nine bayts in each, no addition or omission. Their substantive main-text differences are 4.1 «متناثراً / متساقطاً» and 4.2 «في / من». Apparatus variants include 6.2 «للمطالع», 8.2 «وقائع» and 9.1 «تصبح». The recorded text follows Sadir in each instance; the two main variants are retained in the local collation, and 4.1 has a bilingual note.

## Readings, metre and interpretation

Direct playback was unavailable. Decisions use full and isolated Cohere, widened Audar, independent phoneme decoding, word fits, printed images, grammar and metre. A stretched vowel is not by itself evidence for changing the printed word.

- **4.1 متناثراً:** fit −29.63 versus −38.49 for متساقطاً, a gap of 8.86; full and short transcriptions and independent θ phones support the retained word. Ma'arif records this from Palmer in its apparatus.
- **4.2 في:** fit −9.97 versus −12.93 for من, gap 2.96. Both full transcriptions and widened Audar give في; independent phones include f-i. Sadir prints it, Ma'arif prints من.
- **4.2 فالتقته:** both scans have the verb without a doubled ت. The house formatter mistakes its initial ال for the definite article and adds a false sun-letter shadda. That change was manually reversed; the correct text deliberately retains one documented house-style warning. The paired card identifies the verb. Do not apply the suggested doubling in a later mechanical pass.
- **6.2 المطالع:** fit −42.75 versus −40.82 for المطلع, gap 1.93, inconclusive. Full Cohere and both separate short backends have the plural; the full Audar singular is not enough to overturn both printed editions. The card makes the acoustic limit explicit.
- **3.2 نقبته:** both printed pages have the short-vowel verb, while the transcripts often write ناقبته. The independent phones also sustain the vowel. No secure lexical change follows from this chant-lengthening; the curtain is pierced/opened with her fingers.
- **8.2 نقائع:** both scans and their glosses identify pooled water, not events or patches of ground. Independent phones retain n-a-q before the ending; the n of ذاتَ نقائع is repeatedly swallowed into ذاتنا/ذاتها by the clip decoders. The full Cohere recovers نقائع. No textual change.
- **9.2 كثيرة خصب:** singular feminine كثيرة agrees with الأرض. The four narrow clips write كثيرات, while widened Audar's third instance gives كثيرة; independent phones sustain the vowel before t. Both scans have the singular, and the paired note discloses the transcription discrepancy. رائق النبت رائع describes the fertility and its pleasing growth; the English does not turn رائع into “terrifying”.
- The metre is **tawil**, scanned independently at 1.1: وَقائِ / لَتِن لَمّا / أَرَدتُ / وَداعَها = فعولُ / مفاعيلن / فعولُ / مفاعلن; and 5.1: فَلَمّا / رَأَت أَنَّل / فِراقَ / حَقيقَتُن = فعولن / مفاعيلن / فعولُ / مفاعلن. The rawiy is **ع**, with kasra and its lengthened ending. Sadir calls it ثاني الطويل and the rhyme المتدارك.
- The introductions do not invent a biographical occasion. Sharh follows the scene, the grammar and the two editions' glosses: المَقانع are coverings; فضولها their loose ends; نقائع are pools. All nine bayts have individual Arabic/English explanations and eighteen distinct translated halves.

## Final per-half review

Release `bb22c86becf1da0956007d2e863e7e054ab08b4b3bbf74c21e87b6df401eab2a`. The final narrow pass has **8 flagged occurrences at 5 distinct addresses**, with 14 widened clips including the extra checks 3.2, 6.2 and all four 9.1 occurrences. All 24 narrow and 14 widened clips were compared byte for byte with their exact export windows. Alignment contains 120 tokens; every repeated address follows the manifest. The retained low word scores at 9.1 belong to small words in the fading repeats, not absent verses.

| Occurrence / address | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 004_3.1 | وقامت وراء الستر تبكي حزينات | وقامت وراء الستر تبكي حزينة | Tanwin/lengthening misread as plural; widened reading and both editions have حزينة. |
| 005_3.2 | وقد ناقبته بيننا بالأصابع | وقد ناقبته بيننا بالأصابع | Extra check: retain نقبته; sustained vowel alone does not establish a different verb. |
| 006_4.1 | كتفى أرتني لؤلؤا متناثرا | عيبا كتفا أارتني لؤلؤا موتا ناثرا | Boundary misdivision; independent phones retain بكت فأرتني, and the word fit confirms متناثراً. |
| 007_4.2 | وَالْتَقَتْهُ فِي فُضُولِ الْمَقَانِعِ | وأنهى وفال تقاته في فضول المقانع | Narrow crop loses هوى. Widened output and phones retain h-w before فالتقته; printed verb and في retained. |
| 011_6.2 | إذا أشرقت أنوارها في المطالع | إذا أشرقت أنوارها في المطالع تبتسم | Extra check: widened plural agrees with both editions; short/long fit inconclusive. |
| 015_8.2 | إِلَىٰ أَنْ تَرَكْنَا الْأَرْضَ ذَاتَانَا قَائِعِينَ | إلى أن تركنا الأرض ذاتها قائع | Boundary absorbs initial n into ذات; independent phones and full Cohere preserve نقائع, matching both printed glosses. |
| 016_9.1 | ستصبح تلك الأرض من عبراتنا | أي ستصبح تلك الأرض من عبارتنا | Extra repeated-ending check: all four performances occupy distinct windows; full and short evidence recovers the line despite fade and عبرات/عبارات spelling. |
| 017_9.2 | كَثِيرَاتَ خِصْبٍ رَائِقٍ نَبْتِ رَائِعٍ | كثيرات خصب رائق ناب ترائع | Retain singular كثيرة and article in النبت; elongation/boundary errors recur in all four copies. Both editions and the isolated tail clips support the same closing line. |
| 018_9.1 | ستصبح تلك الأرض من عبراتنا | أي ستصبح تلك الأرض من عبارة كذا | Extra repeated-ending check: all four performances occupy distinct windows; full and short evidence recovers the line despite fade and عبرات/عبارات spelling. |
| 019_9.2 | كَثِيرَاتَ خِصْبٍ رَائِقٍ نَبْتِ رَائِعٍ | لا كافرات خصب رائق النابت رائعة | Retain singular كثيرة and article in النبت; elongation/boundary errors recur in all four copies. Both editions and the isolated tail clips support the same closing line. |
| 020_9.1 | ستصبح تلك الأرض من عبراتنا | أي ستصبح تلك الأرض من عبارة كذا | Extra repeated-ending check: all four performances occupy distinct windows; full and short evidence recovers the line despite fade and عبرات/عبارات spelling. |
| 021_9.2 | كثيرات خصب رائق النبت رائع | كثيرة خصب رائق نبت رائعا | Retain singular كثيرة and article in النبت; elongation/boundary errors recur in all four copies. Both editions and the isolated tail clips support the same closing line. |
| 022_9.1 | سَتُصْبِحُ تِلْكَ الْأَرْضُ مِنْ عَبَرَاتِنَا | ستصبح تلك الأرض من عبارة | Extra repeated-ending check: all four performances occupy distinct windows; full and short evidence recovers the line despite fade and عبرات/عبارات spelling. |
| 023_9.2 | كثيرات خصب رائق النبت رائع | يا كثيرات خصب رائق نبت راعي | Retain singular كثيرة and article in النبت; elongation/boundary errors recur in all four copies. Both editions and the isolated tail clips support the same closing line. |

## Completion checks

The scoped content check passes, with the documented formatter false positive and pending batch-upload notice. Every card repeats its exact Arabic span in both languages. The typesetting proof for 8.1 was inspected on mobile and desktop; neither wraps or collides. Working evidence is in `media/research/wa-qailatin-lamma/` and `media/work/LFdv6xJItm8/`, including original/full transcripts, tail clips, fits, phones, release snapshots, clip hashes and `integrity.json`. Publication is part of the complete fifty-poem batch.

## Reading notes

The two diwan pages give the woman’s prayer and the opening her fingers make in the curtain, «نقبته بيننا بالأصابع». At 4 Sadir has scattered pearls, «لؤلؤاً متناثراً», and al-Maarif prints falling pearls, «متساقطاً». At 6 both pages print the plural «المطالع». Al-Maarif p. 155 n. 3 reports «ل: للمطامع», with mim before the final ayn (hopes or objects of desire). This apparatus entry does not attest singular «المطلع». The singular remains an acoustic possibility in the existing listening record. At 8 «تبكي وأبكي … تركنا الأرض» gives the tears to both lovers. Sadir glosses the pool in 8 with «اجتمع فيه وطال مكثه». [Dar Sadir, p. 197](https://archive.org/details/3439pdf_202001/page/n196/mode/1up) · [Dar al-Maarif, p. 155](https://archive.org/details/3303pdf_202001/page/n154/mode/1up)
