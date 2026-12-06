# الوَطَن

## Recording and extent

Osama al-Waaedh, [own-channel recording](https://www.youtube.com/watch?v=iOTOQG1RVpE), uploaded **5 September 2022**, titled «عصفورتان في الحِجاز | أحمد شوقي | إلقاء أسامة الواعظ». Source duration 66.456 s. Its SHA-256 is `f3c4c03a6a6c23d5f6cff13eb91b6b38cb783910a705868709857c011ec822cf`; it was checked byte for byte against the approved source before reusing the full Cohere transcript. Full Audar was run separately.

Keep **1.23–66.456 s** on the original clock. First aligned word is at app 0.50 s; the last ends at 63.22 s, followed by the recorded decay. All **13 bayts / 26 halves** occur once, with no internal omission or spoken introduction. Export 65.225521 s, gain +8.8 dB, **−20.6 LUFS / −1.1 dBTP**; the peak ceiling limits the gain. There are no internal audio joins.

## Written witnesses

1. Ahmad Shawqi, *al-Shawqiyyat*, **part IV, p. 190**, Dar al-Awda, Beirut, 1988, «ديوان الأطفال», heading **الوطن**. [Full page](https://archive.org/details/BBib-Alex-02915/page/n385/mode/1up). All thirteen bayts are on the page. The next page starts a different poem, «الرفق بالحيوان».
2. *Al-Shawqiyyat*, Hindawi Foundation for Education and Culture, Cairo, 2012, **pp. 904–905**, [p. 904](https://archive.org/details/alshawkeyat/page/n904/mode/1up), [p. 905](https://archive.org/details/alshawkeyat/page/n905/mode/1up). The first eleven bayts are on 904; the last two are at the top of 905. [Electronic chapter](https://www.safahat.org/books/70706142/144/).

Both sets of page images were read directly. Separate local transcriptions were collated: the thirteen bayts have identical words and order. These are two printings of the same diwan tradition, not claimed to be independent manuscript witnesses. The title **الوطن** is shared by both editions, so it is used instead of the upload's opening words. The collection itself places the piece in «ديوان الأطفال»; the introduction does not invent a date or a particular political occasion.

The printed caesuras divide الحجا / ز, الريا / ض, تنتجيا / ن, درتا / ن, صن / عاء and السبي / ل. These divisions are preserved at 1, 2, 3, 5, 6 and 12, and both portions have exact-span word cards with the complete form. English translates each half naturally without breaking names into nonsense fragments.

## Text and interpretation

Direct playback was unavailable. Review used full and per-half transcriptions, widened Audar, unconstrained phoneme decoding, fits, the two printed pages, grammar and metre.

- **3.2 الغُصُن:** both printed pages vowel it with two dammas. The single-u candidate scores −17.12 versus −19.66 for الغُصُن, gap 2.54; independent phones recover l-oː-s-o-n with a vowel after the second consonant. The metrical ending على الغُصُن needs the second short vowel. Retain the printed poetic form, not an automatically simplified spelling.
- **8.1 الحَبّ:** grain, not love. The phone sequence h-a-b and context agree; the paired note prevents that common misreading.
- **8.2 شَهد:** both prints have شُهد. The audio fit favours a, −14.04 versus −17.98, gap 3.94, with independent phones s-j-a-d. Both forms mean honey. The text follows the evidence of the recording, and both cards state the printed u alternative.
- **10.1 اركباني نأتها:** two birds are addressed. Full Audar, the isolated and widened checks, and the independent n-a-t-i-h-a sequence support the printed invitation. A truncated ASR suffix does not justify singular اركبا or a change to نأتيها in the verse.
- **Metre:** shortened rajaz, two feet per half. At 1.1 عُصفورَتا / نِ فِل حِجا gives **– – ⏑ – / ⏑ – ⏑ –** (مستفعلن / متفعلن); 1.2 زِ حَللَتا / عَلا فَنَن gives **⏑ – ⏑ – / ⏑ – ⏑ –**. At 8.1 الحَبُّ في / ها سُكَّرُن gives **– – ⏑ – / – – ⏑ –**; 8.2 وَلماءُ شَه / دُن وَلَبَن gives **– – ⏑ – / – ⏑ ⏑ –**. Rawiy **ن**, paused without a following vowel. The internal splits follow metre, even though the voice connects the words.
- The notes on Sanaa, Aden and Dhu Yazan follow the two footnotes in the Dar al-Awda edition, IV, p. 190; the last evokes ancient Yemeni royalty without claiming a specific surviving garden. Sharh explains the wind's flattering comparison, food, transport and the bird's answer. Yemen's beauty is conceded, not dismissed, and هب means “suppose”, not “give”.

## Final verification

Release `4fc19b1d341f8b26827038cd56bb242038c55c626508c47b57b5d8bbf39f2e97`. All 26 narrow clips and 22 widened clips match their exact export windows byte for byte. The verifier flags **12 halves** and one extra edge observation at 9.2. Most flags are inevitable when the recogniser completes a word that is deliberately divided across the metrical halves. No repeated or missing bayt is inferred from those completions.

| Occurrence / half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 000_1.1 | عصفورتان في الحجاز | عصفورتان في الحجاز | Full word الحجاز is completed by ASR; retain printed split. |
| 001_1.2 | نازحاً لتا على فنن | جاز حلتا على فن النفخ | Initial z continues الحجا; full transcript recovers حلتا على فنن. |
| 002_2.1 | في خامل من الرياض | في خامل من الرياض | ASR completes الرياض across the caesura; no extra word. |
| 003_2.2 | (النَّاضِلَا نَدٍ وَلَا حَسَنٍ) | يا ظل ندي ولا حسن بين | Initial d belongs to الرياض; both complete readings recover لا ند ولا حسن. |
| 004_3.1 | بينهما تنتجيان | ليس بينهما تنتجان | بينا هما is misjoined as بينهما; both scans and the complete reading support the temporal clause. |
| 005_3.2 | (2) سَحَرًا عَلَى الْغُصُنِ | يعني سحرا على الغصن | Initial n finishes تنتجيا; independent phones recover it. Keep two-vowel الغُصُن as discussed above. |
| 006_4.1 | مر على أيتهما | مر على أيكهما رحمة | Widened أيكهما and both full transcripts correct the narrow t-for-k substitution. |
| 008_5.1 | حيا وقال درة | من حيا وقال درتان | Widened output restores the dual درتان, divided after درتا. |
| 009_5.2 | في وعاء ممتهن | تاني في وعاء ممتهن لق | Initial n completes درتا, not a missing independent word. |
| 011_6.2 | دعاء وفي ظل عدن | في صنعاء وفي ظل عدن | Widened output restores صنعاء across the printed split; no دعا is present. |
| 013_7.2 | بقية من ذي يزن | منها بقية من ذي زن | Extra weak-word check: full line and print give من ذي يزن; Audar loses initial y in the name. |
| 014_8.1 | الحب فيها سكر | الحب فيها سكر | Extra vowel check: grain, الحَبّ, supported by independent phones. |
| 015_8.2 | والماء شهد ولبن | والماء شهد ولبن لم | Extra vowel check: retain شَهد with explicit printed شُهد alternative in both cards. |
| 016_9.1 | لم يرها الطير ولم | لم يراها الطير ولم يسمعها | Widened clip enters the next half; text remains لم يرها الطير ولم. |
| 017_9.2 | لم يسمع بها إلا افتتن | ولم يسمع بها إلا افتتا | Edge لم belongs to the preceding half; no additional word. The invitation remains conditional on seeing or hearing. |
| 018_10.1 | هيا اركبان نأتها | هيا اركبان نأتيها | Extra check of dual imperative and jussive نأتها; phones and full transcripts support the printed syntax. |
| 019_10.2 | في ساعة من الزمن | في ساعة من الزمن قال | Extra weak-word check: من is present; final قال belongs to the following half. |
| 020_11.1 | قالت له إحداهما | من قالت له إحداهما | Extra weak-word check: leading من is from الزمن in the preceding half. |
| 021_11.2 | وَالطَّيْرُ مِنْهُنَّ الْفَطِنُّ | وما والطير منهن الفطن ير | Extra weak-word check: full line is intact; extra ending ير begins the next address. |
| 022_12.1 | يَا رِيحُ أَنْتَ ابْنُ السَّبِيلِ | يا ريح أنت ابن السبيل | ASR completes السبيل; retain the printed division before l. |
| 023_12.2 | لِمَا عَرَفْتَ مَا السَّكَنْ | لما عرفت مسك | Initial l completes السبيل; it is not a conjunction لما. The print and full transcripts give ما عرفت ما السكن. |
| 025_13.2 | لَا شَيْءَ يَعْدِلُ الْوَطَنَّ | من لا شيء يعدل الوطن | Extra closing check: the previous اليمن supplies the leading remnant من. The full moral is intact. |

All thirteen bayts have individual bilingual sharh, twenty-six English half translations and thirty-three paired lexical addresses. Scoped content and harakat checks pass, with only the pending batch-upload notice. Mobile and desktop typesetting proofs of all seven flagged spacious halves were inspected: no wraps or collisions. Local evidence is in `media/research/al-watan/` and `media/work/iOTOQG1RVpE/`, including two collations, full and narrow transcripts, widened clips, phones, fit results and the signed integrity digest.

## Bilingual reading

At 2 «في خامل من الرياض، لا ندٍ ولا حسن» describes the sparrows’ garden. At 4 the wind «سرى من اليمن», travelling by night. It offers to carry both birds in «اركباني نأتها». Dar al-Awda’s note 2 calls Dhu Yazan «من ألقاب ملوك اليمن في التاريخ القديم». The wind sees groves «كأنّها بقيّة» of that realm. The answer turns on «ما عرفت ما السكن» and the concession «هب جنة الخلد اليمن». The page headed «ديوان الأطفال» carries the last two verses in Hindawi. [Dar al-Awda IV, p. 190](https://archive.org/details/BBib-Alex-02915/page/n385/mode/1up) · [Hindawi, p. 904](https://archive.org/details/alshawkeyat/page/n904/mode/1up) · [P. 905](https://archive.org/details/alshawkeyat/page/n905/mode/1up)
