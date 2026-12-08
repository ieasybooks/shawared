# إني لمهد من ثنائي فقاصد — تأبط شرًّا

## Recording and extent

- [Osama al-Nahari](https://www.youtube.com/watch?v=PwiPbCett0I), uploaded 4 February 2025. Original duration **120.047 s**. Keep **2.02–117.80 s**, with no internal cut or repeat. The app master is **115.78 s**; gain **+4.3 dB** gives **−20.6 LUFS / −1.2 dBTP**, respecting the peak limit.
- **10 distinct bayts, 20 performed halves**, all in the collected diwan's order. `abyat_in_full: 10` refers to Ali Dhu al-Fiqar Shakir's poem 23, not to the shorter Hamasa text. The Hamasa commentaries omit the wolf-sharing bayt, app 3. Shakir supplies it from other early witnesses, including Qudama's *Naqd al-Shi‘r*.
- The first word begins at app **0.54 s** and the last ends at **115.34 s**. Both ends retain a short audio margin. Audar's continuous output adds «الله أكبر» after the poem; Cohere's continuous output does not. The intake detects silence from original **117.307 s** to the end; an independent original-clock **116.90–120.047 s** crop yields only the last sustained vowel («إي إي»), not that phrase. No spoken ending is incorporated into the verse text.
- Original recording, both full transcripts, manifest, app master, word alignment, candidate fits and clips are saved under `media/work/PwiPbCett0I/`; `transcript.txt` preserves the original full Cohere transcript. Research and extracted verse comparisons are in `media/research/inni-lamuhdin/`.

## Written witnesses and attribution

1. **Ali Dhu al-Fiqar Shakir, Diwan Ta’abbata Sharran wa-Akhbaruhu**, Dar al-Gharb al-Islami, first edition **1404 AH / 1984 CE**, poem **23**, printed **pp. 148–156**. The title and imprint were checked in scan leaves 0–1; poem leaves **147–155** correspond to printed pp. 148–156 and were read as images. [Opening, p. 148](https://archive.org/details/20200905_20200905_2023/page/n147/mode/1up), [wolf-sharing bayt, p. 150](https://archive.org/details/20200905_20200905_2023/page/n149/mode/1up), [last bayt, p. 156](https://archive.org/details/20200905_20200905_2023/page/n155/mode/1up). Its apparatus quotes both versions of app 8; its main line there begins «إذا طلعت أولى العدي فنفره».
2. **Al-Marzuqi, Sharh Diwan al-Hamasa**, printed **pp. 70–74**, [opening](https://shamela.ws/book/26536/52), [continuation](https://shamela.ws/book/26536/53), [travel and vigilance](https://shamela.ws/book/26536/54), [eyes and heart](https://shamela.ws/book/26536/55), [conclusion](https://shamela.ws/book/26536/56). Nine bayts, without app 3. The heading reads **«قال آخر، ويقال إنها لتأبط شراً»**: both introductions retain this qualified attribution. References to pp. 93–99 inside Shakir refer to a differently paginated Marzuqi edition and are not silently treated as the pagination of this electronic text.
3. **Abu al-Qasim al-Farisi, Sharh Diwan al-Hamasa**, **II, pp. 98–100**, [pp. 98–100](https://shamela.ws/book/16435/89). It names Ta’abbata Sharran, transmits the same nine principal bayts and also gives the alternative eighth bayt. Only pages 89–91 belong to this poem; later pages in the saved fetch concern the next poem.
4. **Qudama ibn Ja‘far, Naqd al-Shi‘r**, printed **p. 29**, [text](https://shamela.ws/book/28181/28), independently includes the wolf-sharing bayt with **الحوايا**. Its selection has different pairings and an additional serpent image; it is not evidence that every bayt is performed here. Apparent electronic «ويسسق» and «شيخان» are not adopted as textual variants.
5. **Al-Bakri, al-Tanbih**, printed **pp. 107–108**, [p. 107](https://shamela.ws/book/6752/93), [p. 108](https://shamela.ws/book/6752/94), supplies another account of the name's vowel and the alternative eighth bayt. **Taj al-Arus**, **XXXVII, pp. 431–432**, [definitions](https://shamela.ws/book/7030/19742), distinguishes **الحشايا**, stuffed bedding, from **الحشا**, the contents of the belly, plural **أحشاء**.

The explanations draw chiefly on al-Marzuqi, al-Farisi and Shakir's lexical apparatus. No unverified tribal identification is added to Shams ibn Malik. Shakir's note on five recombined verses assigned to al-Sulayk in *al-Tijan* is evidence of varied transmission, not a warrant to reattribute this entire ten-bayt poem. The existing bilingual poet profile is reused.

Both the raw electronic collation and a comparison of isolated verse pairs are saved. The latter excludes commentary quotations and fixes only line separation and obvious electronic corruption; it distinguishes the nine-bayt Hamasa text from Shakir's ten and identifies the alternative eighth bayt. It is not a claim that the electronic witnesses supplied the house-style vowels.

## Metre and reading decisions

**Tawil; rawiy ك.** The opening sadr divides **إني / لمهدٍ من / ثنائي / فقاصدٌ**: **عولن مفاعيلن فعولن مفاعلن**, with initial kharm. The middle sadr **يظلُّ / بموماةٍ / ويمسي / بغيرها** scans **فعولُ مفاعيلن فعولن مفاعلن**. Qabd in its first foot is regular. The conventional spelling **بنِ** between the two names at 1.2 is the sole house-style prompt.

- **1.2 شَمس:** al-Marzuqi and Shakir record both Shams and Shums. The a-vowel fit leads by **4.35**, and independent phones give /ʃ-ə-m-s/; retain Shams, with the alternate in the paired card.
- **3.1 الحوايا:** both continuous ASRs, narrow Cohere and widened Audar give **الحشايا**; independent phones recover /h-a-ʃ-a-j-a/. The one-word fit favours that performed form by **2.52**, corroborative rather than decisive. The text restores the sources' **الحوايا**: Shakir p. 150 explicitly explains entrails and a lean belly, whereas *Taj al-Arus* defines الحشايا as stuffed bedding, which does not make the required bodily description. The word cards distinguish the printed entrails from the apparent sung word for stuffed bedding. The transcription evidence is recorded here. This is an editorial correction, not an assertion that the audio says the restored word. The following **يَقسِمُ** leads يُقَسِّمُ by **6.26** and has independent vowel support.
- **3.2 قَسمَ:** Shakir p. 150 marks the verbal noun with fatha, “division/sharing”, and distinguishes it from قِسم, a portion. The narrow clip explicitly vowels it قَسْمَ; the independent phones give /q-a-s-s-m-a/, and its fit leads the kasra by **3.72**. The final text and paired card correct the draft kasra.
- **5.1–2 موماة / يعروري:** the narrow clips substitute مومعة and يعروني, and widened Audar fragments the rare second verb. The wide first half restores the transmitted موماة; both written commentaries explain a waste. The independent second-half phones recover /j-a-a-r-a-u-r-iː/, supporting the two r sounds of يعروري. Its fit leads يعروني by **3.11**. Retain the bareback-riding metaphor.
- **6.1 ينتحي:** the narrow and widened clips both recover the printed verb; full Audar alone gives ينتهي. Candidate fits for ح and ه are identical because the aligner's romanization collapses that distinction; those scores cannot adjudicate it. The short clips and the commentaries support “heads towards”.
- **7.2 شيحانَ:** the scan and narrow clip mark the final a; the independent trace gives /ʃ-a-h-a-n-a/. Fits with and without tanwin are effectively tied. Widened Audar's «شيح نفاثين» is a word-boundary error across شيحان فاتك, not evidence for replacing either word.
- **8.1–2:** retain the performed **ويجعل عينيه ربيئة قلبه / إلى سلة من حد أخلق باتك**, transmitted and explained by both Hamasa commentators. Shakir prefers the alternate **إذا طلعت أولى العدي فنفره / إلى سلة من صارم الغرب باتك** but records the performed text in his apparatus. The written and independent vocal evidence support **أخلقَ**; the one-word fit leads أخضر by **6.90**. “Smooth” follows al-Marzuqi; Shakir also relates the word to marks left by use.
- **10.2 الشوابك:** both continuous ASRs and narrow Cohere recover it; only widened Audar gives الشبابك. Its fit leads the b-substitution by **4.60**. The independent phone trace does not cleanly resolve the glide, so the decision rests on the combined transcription and written evidence, not on that trace alone. The several explanations of أم النجوم remain explicit in both cards.

## Acoustic verification

Direct playback was unavailable. The audit uses two continuous transcripts, a Cohere transcript for every timed half, widened Audar for every flagged half and six supplementary checks, independent phoneme decoding, equal-word-count acoustic fits and the written witnesses. Numeric scores and decoder spelling are evidence with stated limits, not listening claims.

| Half | Equal-word-count candidate fits |
|---|---|
| 1.2 | شَمسِ -11.71; شُمسِ -16.06 |
| 3.1 | الحَشايا -22.14; الحَوايا -24.66 |
| 3.1 | يَقسِمُ -15.7; يُقَسِّمُ -21.96 |
| 6.1 | يَنتَحي -13.23; يَنتَهي -13.23; تَنتَحي -15.48 |
| 7.2 | شَيحانٍ -18.73; شَيحانَ -18.93 |
| 8.2 | أَخلَقَ -18.16; أَخلَقٍ -18.32; أَخضَرَ -25.06 |
| 5.2 | وَيَعرَوري -28.51; وَيَعروني -31.62 |
| 10.2 | الشَّوابِكِ -30.46; الشَّبابِكِ -35.06 |
| 3.2 | قَسمَ -11.79; قِسمَ -15.51 |

Final release **`d2b1f113962bda3383539a5ed31992ec83b5f49586b2a4cb0e19b186c38a1512`**: **20 timed halves, 3 flagged halves and no clip-edge warnings**. All **20 narrow and 9 widened** PCM excerpts were checked byte for byte against the app master. The initial release `5f368931c7099b41` is retained. The final vowel correction at 3.2 was independently realigned; its change is recorded in `half-refresh/changes.json`. 1 narrow and 1 widened clips were retranscribed; the remaining excerpts reused their outputs only after their PCM was shown identical.

| Half | Narrow Cohere, exact output | Widened Audar, exact output | Decision |
|---|---|---|---|
| 1.2 | به لابن عم الصدق شمس بن مالك | به لابن عم الصدق شمس بن مالك | Both clips preserve the full name; retain Shams with the vowel evidence and alternate Shums documented above. |
| 3.1 | لطيف الحشايا يقسم الزاد بينهم | لطيف الحشايا يقسم الزاد بينه | Both favour the performed الحشايا. Restore written الحوايا for the specific lexical reason above and disclose the correction in both cards. Wide retains بينه against narrow بينهم; the continuous outputs and the paired singular construction support بينه. |
| 3.2 | سَوَاءً وَبَيْنَ الذِّئْبِ قَسْمَ الْمُشَارِكِ | سواء وبين الذئب قسم المشاركيين | Retain the singular مشارك; the wide adds a stretched rhyme ending. Final قَسمَ follows the scanned vowel, narrow output and independent phones; the fit supports it. |
| 5.1 | يَظَلُّ بِمَوْمَعَةٍ وَيُمْسِي بِغَيْرِهَا | يظل بمومات ويمسي بغيرها | Narrow مومعة is not the transmitted desert noun. Wide موماة, the full sequence and both commentaries support the retained wording. |
| 5.2 | جَحِيشًا وَيَعْرَوْنِي ظُهُورَ الْمَهَالِكِ | جحيشا ويعرى ورده المهالكين | The rare verb is missegmented by both clips. Independent /r-a-u-r/ supports يعروري, with a modest fit lead over يعروني and agreement of the printed witnesses; retain all three following words. |
| 6.1 | وَيَسْبِقُ وَفْدَ الرِّيحِ مِنْ حَيْثُ يَنْتَحِي | ويسبق وفد الريح من حيث ينتحي | Both short clips recover ينتحي, against full Audar ينتهي. The aligner cannot separate the ح/ه romanization; the short transcripts and written meaning settle the reading. |
| 7.2 | لَهُ كَالِئٌ مِنْ قَلْبِ شَيْحَانَ فَاتِكِ | له كالئ من قلب شيح نفاثين | Narrow recovers the full phrase and final a of شيحانَ. Wide misdivides شيحان فاتك; keep the text with independent vocal and printed support. |
| 8.2 | إِلَىٰ سَلَّةٍ مِّنْ حَدِّ أَخْلَقَ بَاتِكِ | إلى سلة من حد أخلق باتك | Both clips recover the transmitted sword phrase. The recorded version is in the commentaries and Shakir’s apparatus; retain it rather than importing his alternate main verse. |
| 10.2 | بحيث اهتدت أم النجوم الشوابك | بحيث اهتدت أم النجوم الشبابك | The wide-only الشبابك substitution is contradicted by both full transcripts and narrow الشوابك. Retain the written clustered-stars adjective; the glide remains weak in the phone trace. |

## Editorial and display checks

The edition has **10 Arabic and English explanations, 20 individual English half-translations and 39 exact-span paired lexical cards**. The plan, recitation cues and 103 aligned words agree with the current Arabic. The scoped content check passes; the only notices are the conventional بنِ spelling and audio publication pending the batch release. The four wide-spacing candidates were inspected in mobile and desktop kashida proof images; no half wraps or clips. All ten bilingual explanations were checked against the cited meanings, with the two states of vigilance, the wolf-sharing image and the disputed astronomical name kept distinct. No new poet or reciter profile is required.

## Bilingual editorial review

Al-Marzuqi, pp. 70–71, introduces the poem with «ويقال إنها لتأبط شرّاً» and explains the gift at 2 as «أحرك بالثناء جانبه كما حرك جانبي بعطيته». The two vowels of Shams belong on the name card. [p. 70](https://shamela.ws/book/26536/52) · [p. 71](https://shamela.ws/book/26536/53)

Shakir, p. 150, prints «لطيف الحوايا» and glosses the division of the provisions as «سواء قسمة الشريك، وذلك كناية عن تفرده في القفار وإلفه للوحش». Qudama independently quotes the same verse. The card distinguishes the two words heard or printed, and the existing acoustic record above supplies the limits of that distinction. [Shakir, p. 150](https://archive.org/details/20200905_20200905_2023/page/n149/mode/1up) · [Qudama, p. 29](https://shamela.ws/book/28181/28)

At 4 al-Farisi describes «قلة الجزع والشكوى» and «كثرة الإرادات». At 6 al-Marzuqi writes «يجوز أن يكون للممدوح، ويجوز أن يكون لوفد الريح». At 7–8 his «صفة حال النوم» and «صفة حال اليقظة» explain why the watch passes from heart to eyes. At 10 he gives «الشمس» and «المجرة» and the diwan apparatus also records the Pleiades. [Al-Farisi, II, p. 98](https://shamela.ws/book/16435/89) · [Al-Marzuqi, p. 72](https://shamela.ws/book/26536/54) · [p. 73](https://shamela.ws/book/26536/55) · [p. 74](https://shamela.ws/book/26536/56) · [Shakir, p. 156](https://archive.org/details/20200905_20200905_2023/page/n155/mode/1up)
