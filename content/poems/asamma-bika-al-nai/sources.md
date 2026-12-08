# أصمّ بك الناعي وإن كان أسمعا

## Recording and extent

Osama al-Nahari’s [recording a8VOF9iyZ4s](https://www.youtube.com/watch?v=a8VOF9iyZ4s), uploaded **30 January 2024**, performs all **ten bayts** of the elegy for Abu Nasr Muhammad ibn Humayd, once each and in the order of both inspected commentaries. There are no internal omissions, repeated verses or spoken introductions. The source is **101.248 s** long. The keep is **2.38–100.37 s**, leaving approximately half a second around the detected onset at 2.881 and final decay at 99.865. The app audio lasts **97.99 s**. A **1.5 dB** gain gives **−20 LUFS**, peak **−1.8 dBTP**.

The plan contains **20 half-line occurrences**. The full extent follows al-Tabrizi no. 197, independently corroborated by al-Suli no. 274. The primary purpose is elegy, with substantial martial praise.

The metre is **tawil**, scanned independently in the opening and 7.1. The opening divides `أَصَمْمَ / بِكَنْناعِي / وَإِنْ كا / نَ أَسْمَعا` as **فعولُ مفاعيلن فعولن مفاعلن**. The later sadr divides `فَتَنْ كُلْ / لَمَرْتادَشْ / شُجاعُ / مِنَرْرَدى` as **فعولن مفاعيلن فعولُ مفاعلن**. These strings represent metrical pronunciation, not the publication spelling. At 3.2 the possessive **بيومي** has a long final i, not consonantal y followed by a: that latter draft vocalisation adds a syllable. The rawiy is **ayn with a**.

## Sources inspected

1. **Al-Tabrizi, Sharh Diwan Abi Tammam**, edited by Muhammad Abduh Azzam, **IV, no. 197, printed pp. 99–100**. Both scanned pages, all ten verses and the commentary were visually read. The rubric names Abu Nasr Muhammad ibn Humayd. [P. 99](https://archive.org/details/3901pdf/page/n1415/mode/1up) · [p. 100](https://archive.org/details/3901pdf/page/n1416/mode/1up).
2. **Al-Suli, Sharh al-Suli li-Diwan Abi Tammam**, edited by Khalaf Rashid Nu'man, **III, no. 274, printed pp. 319–320**. Both pages and the beginning of the next poem were inspected in the merged three-volume PDF. It contains the same ten bayts in the same order. Its main readings **بيوم** at 3.2 and **فيه** at 9.2 differ from al-Tabrizi’s **بيومي** and **فيك**; the apparatus records the alternatives. [P. 319](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%20.pdf#page=1502) · [p. 320](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%20.pdf#page=1503).
3. **Al-Zirikli, al-A'lam VI, p. 110**, [entry for Muhammad ibn Humayd](https://shamela.ws/book/12286/5288). This supports his identification as al-Ma’mun’s commander and his death fighting Babak’s men in **214 AH (829 CE)**. Both introductions attribute the information to al-Zirikli.
4. **Al-Sharishi, Sharh Maqamat al-Hariri I, p. 184**, [text](https://shamela.ws/book/760/182). The discussion of the final sword image explains that he killed opponents before being killed. Its quoted variants are not silently substituted for the recitation.
5. **Shawqi Dayf, Tarikh al-Adab al-Arabi III, p. 171**, [text](https://shamela.ws/book/11996/1073). His gloss of **المنزع** as the draw of a bow supports the interpretation at 9.
6. **Al-Jarawi, al-Hamasa al-Maghribiyya II, pp. 858–859**, [beginning](https://shamela.ws/book/6902/800), [continuation](https://shamela.ws/book/6902/801). It preserves all ten verses, but reverses our 6 and 7 and has other variants. Its explicit passive **تُرمَ** supports the vocalisation at 9.1. The transcribed digital text contains evident typographical errors and is supplementary to the inspected scans.

The two main witness transcriptions and their automated bayt collation are retained under `media/research/asamma-bika-al-nai/`. The sharh explains the deafening force of news at 1, the rain blessing at 2, distorted time at 3, the eyes’ unpayable debt at 5, the transition from nourishing petitioners to feeding swords at 6, the contrast between dreadful sight and glorious report at 8, and the connected bow and sword images at 9–10.

## Acoustic decisions and limits

The review used full Cohere and Audar transcriptions, Cohere on every individual half, widened Audar clips, equal-word-count fits, unconstrained phone decoding, the studio cards and the scanned editions. **Direct playback was unavailable; no claim of direct listening is made.** Acoustic scores are comparative evidence, not probabilities.

- **3.2 بيومي / بيوم**: complete and narrow Cohere recover بيومي; complete and widened Audar give بيوم. The studio card at original 26 s and al-Tabrizi print بيومي. The free sequence gives `b i aː u m i m i n a…`, without an extra consonantal y/a, but cannot securely distinguish the length of the i or assimilated tanwin before m. The fit favours بيومٍ **−21.49** over correctly formed بيومي **−26.27**, a **4.78** margin. The edition follows al-Tabrizi and the studio card, explicitly disclosing the unresolved acoustic distinction in both word notes. The earlier draft’s incorrectly opened final ya scores **−32.83** and also fails the metre; it is removed.
- **6.1 شِرباً**: both scanned commentaries print the kasra, matching the lexical sense of a share of water. The fit is effectively tied, **−15.86** against **−16.23** for شُرباً. The free trace does not resolve this short vowel securely, so no claim of acoustic certainty is made.
- **6.2 مَرتَعاً**: the studio card has initial a, and the free trace gives `m a r…`. The fit favours **مَرتعا −15.77** over **مُرتعا −20.20**, margin **4.43**. Both al-Suli III p. 320 and al-Tabrizi IV p. 100 print the open initial vowel. The competing u was an acoustic candidate.
- **9.1 تُرمَ**: retain the passive jussive, explicitly supplied by al-Jarawi and consistent with the bow image. The fit favours it **−8.13** over active **تَرمِ −11.72**; the unconstrained trace has u in the consonant cluster. The narrow decoder joins ترم عن as ترمع; wider Audar recovers the separate عن after its imperfectly segmented verb.
- **9.2 فيك**: both full transcriptions, both clips and the independent `f iː k` trace agree with al-Tabrizi against al-Suli’s main فيه. The fit agrees, **−13.82** against **−19.04**, margin **5.22**.

## Final verification

Release **7dba97341066f9c7** has **3 flagged halves**, all reviewed with widened Audar, plus four additional widened comparisons. Refreshing 3.2 left its **23.50–27.40 s** interval unchanged. Refreshing 6.2 moved its start from **51.58 to 51.60 s**, leaving the end at **55.54 s**. That half was retranscribed by both engines; the other 19 narrow and six wide transcripts were reused only after exact PCM comparison. The preceding release `fb9ec1a303d5048e` preserves the initial draft and its evidence. There are no clip-edge warnings.

| Half | Narrow Cohere | Widened Audar | Decision |
|---|---|---|---|
| 2.1 · flag | لِلَحْدِ أَبِي نَصْرٍ تَحِيَّةُ مُزْنَتِيْ | للحدي أبينصر تحية مزنة | Wider and both full transcriptions recover مزنة; narrow مزنتي misreads the connected ending. The printed raincloud and the grammar agree. Wider للحدي أبينصر merges normal word boundaries. |
| 3.2 | بِيَوْمِي مِنَ الْيَوْمِ الَّذِي فِيهِ وَدَّعَا | بيوم من اليوم الذي فيه ودعى | Retain بيومي with long final i on the combined written/card and Cohere evidence; Audar and the fit favour بيوم. The remaining distinction is explicitly qualified above and in both cards. |
| 6.1 | فَتًا كَانَ شَرْبًا لِلْعُفَاةِ وَمَرْتَعًا | فتن كان شربا للعفات ومرتعا | Both clips recover the full wording. فتن and العفات are decoder spellings of فتى and العفاة. Keep printed شِرباً; the vowel comparison is inconclusive. |
| 6.2 | فَأَصْبَحَ لِلْهِنْدِيَّةِ الْبِيضِ مَرْتَعًا (2) | فأصبح للهندية البيض مرتعا | Both recover the full half. Initial a in مَرتعاً follows the free phones, studio card, both printed editions and the comparative fit. |
| 8.2 · flag | تَصَلَّاهُ عِلْمًا أَنْ سَيَحْسُنُ مَا اسْمَعًا | تصلى علما أن سيحسن مسمع | Wider recovers مسمع where narrow incorrectly divides ما أسمعا. The full recordings, two sources and the parallel منظراً / مسمعاً support the text. Wider تصلى drops the object suffix; full and narrow recover it. |
| 9.1 · flag | فَإِنْ تُرْمَعَ عُمْرٍ تَدَانَى بِهِ الْمَدَىٰ | فإن ترمع عن عمر تدان به المدى | Narrow joins ترم عن; wider recovers عن but still merges the verb ending. The passive reading, remaining words and their timing are supported above. |
| 9.2 | فَخَانَكَ حَتَّىٰ لَمْ يَجِدْ فِيكَ مَنْزَعَا | فخانك حتى لم يجد فيك من زعا | Both recover فيك. Wider من زعا is false segmentation of منزعا; retain the printed noun and its archery sense. |

## Editorial checks

The edition has **ten individual Arabic and English explanations, twenty separately translated English halves and 29 exact paired word notes**. House-diacritics and scoped content checks pass, with only the pending audio-upload warning. Integrity checks compare every aligned word, the full plan and timeline, the final release signature, both sets of exact note spans, and the PCM bytes of all **20 narrow and seven widened clips** with the master. The complete transcript is retained as `transcript.txt`. Kashida reports no unusually wide halves. Audio publication is deferred until the full approved batch is ready.

## Bilingual reading

Both editions print a fatḥa on the first m of the second «مَرتعاً» at 6 (al-Tabrizi IV p. 100 and al-Suli III p. 320). The earlier research note mistook that mark for ḍamma. Verse 3 really does differ: «بيومي» in al-Tabrizi IV p. 99 and «بيومٍ» in al-Suli III p. 319, with «بيومي» in the latter’s apparatus. The former measures the hour against a day of the speaker’s own life. At 9 the bow’s remaining draw follows Dayf’s «مكان نزع السهام من القوس» (III p. 171). Al-Zirikli dates the commander’s death in his entry. [Dayf](https://shamela.ws/book/11996/1073) · [Al-Zirikli](https://shamela.ws/book/12286/5288) [Al-Tabrizi IV, pp. 99-100](https://archive.org/details/3901pdf/page/n1415/mode/1up) · [Al-Suli III, pp. 319-320](https://archive.org/download/diwan-abo-tamam-shareh-alsouly/Diwan%20Abo%20Tamam%20Shareh%20Alsouly%203/page/n319.jpg)
