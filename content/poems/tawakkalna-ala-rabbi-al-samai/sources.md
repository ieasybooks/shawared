# تَوَكَّلنا عَلى رَبِّ السَّماءِ

## Recording and extent

Osama Al-Waaedh’s recording, uploaded 17 April 2026, runs 126.862 s. On the original, «توكّلنا» begins at about 2.48 s and the final «الوفاء» ends at about 124.48 s. The intake detects the end of the opening silence at 2.512 s and the start of the closing silence at 124.444 s. The single cut keeps 2.02–124.90 s, including the attack and decay of the voice. The edited track runs 122.88 s at −20 LUFS, with a gain of +6.9 dB and a peak of −1.6 dBTP. The source, intake, cut plan and verification are under `media/work/9rFXL42DyQY/`. In the second performance of the last bayt, the highlight follows the held final vowel of «الوفاء» to 122.46 s on the app clock. There are another 0.42 s of room sound. [Recording](https://www.youtube.com/watch?v=9rFXL42DyQY)

The reciter gives verses 1–14 of Mardam Bek’s poem 25 in order, then repeats **both halves of 14 once**. The wide clip of the two performances and the independent Audar transcript establish their extent across the intake transcriber’s segment break. The text has fourteen entries and the recitation thirty half-verse entries. Verses 15–29 are the unrecited remainder, from «توقّ الناس يا ابن أبي وأمي» through «وما حبس الخليفة لي بعار». They contain the advice to his brother, the poet’s accusations against former friends, and his closing profession of allegiance. There is no omission inside the recited passage.

## Text and occasion

- **Khalil Mardam Bek, ed., _Diwan Ali ibn al-Jahm_**, Damascus, al-Majma' al-Ilmi al-Arabi, 1949, poem 25, printed pp. 81–85. Page 81 has verses 1–3, p. 82 verses 4–11, p. 83 verses 12–20, p. 84 verses 21–26 and p. 85 verses 27–29. The next poem is numbered 26. This gives the full count of 29. Checked against images of all five printed pages in Columbia’s copy. [Scan, p. 81](https://mc.dlib.nyu.edu/files/books/columbia_aco000246/columbia_aco000246_lo.pdf#page=139)
- **Abu al-Faraj al-Isfahani, _Kitab al-Aghani_**, Cairo, Dar al-Kutub al-Misriyya, vol. 10, printed pp. 206–208, «أخبار علي بن الجهم ونسبه». The report of Muhammad ibn Sa'd al-Mani'i on p. 206 says Ali wrote the poem to his brother when first imprisoned by al-Mutawakkil. The anthology transmits 24 verses. Within the recorded passage it has our 1, 2, 3, 6, 8, 11, 14, 13, 12 in that order. It supplies a second early text for nine of the fourteen and a different order for the closing three. Its later account on p. 208 gives a different explanation for the caliph’s anger. The introduction follows the common ground, the imprisonment. [Scan, vol. 10, pp. 206–208](https://archive.org/download/aghani2014/10.pdf#page=214)
- **Muhammad ibn Aydamur, _al-Durr al-Farid wa-Bayt al-Qasid_**, ed. Kamil Salman al-Juburi, vol. 5, p. 450, no. 7032. Under «توقّ الناس» he attributes this letter from prison to Ali. His extracts include «محظور الثراء» as in the diwan, alongside «على غني» as in the _Aghani_. **Al-Tanukhi, _al-Faraj ba'd al-Shidda_**, vol. 5, p. 48, independently identifies «حلبنا الدهر أشطره» and «هي الأيام تكلمنا وتأسو» as verses of Ali’s poem beginning «توكلنا». He specifically questions the composite line «فلا تأسف على دنيا تولّت / ولا تفزع إلى غير الدعاء» in the report he quotes from Ibn Abi al-Dunya. It is not an omitted verse of this edition. [Ibn Aydamur, 5, p. 450](https://shamela.ws/book/20762/2430) · [Al-Tanukhi, 5, p. 48](https://shamela.ws/book/12828/1537)

- **_Al-Mahasin wa-l-Addad_**, Beirut, Dar wa-Maktabat al-Hilal, 1423 AH, p. 169. The compilation traditionally ascribed to al-Jahiz quotes 3–4 under «وقال آخر», then a different third verse ending «سوى من لا يصم عن الدعاء». It supplies another witness to 3–4 and leaves their poet unnamed. Its introduction discusses the disputed authorship of the book. [Poetry, p. 169](https://shamela.ws/book/10511/154) · [Introduction, p. 5](https://shamela.ws/book/10511/1)

Independent transcriptions of Mardam’s 29 verses and the 24 in the Cairo _Aghani_ went through `scripts/collate.py`. Both transcriptions, page images and the word-by-word comparison are in `media/research/tawakkalna-ala-rabbi-al-samai/`. For verse 5 the diwan supplies the full wording of the recorded bayt. Ahmad Qabish’s later anthology names Ali under 6–7 and again under 8–10. Its digital text drops a letter in «يبيد». [Qabish, _Majma' al-Hikam wa-l-Amthal_, vol. 5, p. 33](https://shamela.ws/book/12930/2033) · [Vol. 8, p. 136](https://shamela.ws/book/12930/3636)

## Readings and recording check

Each number is the alternative half’s alignment score minus the adopted half’s score. The comparisons use the same number of words on the same audio window, with the romanisation, margins, model and scoring routine of `scripts/variants.py`. The candidates, absolute scores and complete-couplet transcriptions are in `media/work/9rFXL42DyQY/review/`.

| Half | Recitation | Published readings and evidence |
| --- | --- | --- |
| 1.1 | تَوَكَّلنا | The manuscript's singular «توكّلت», reported in Mardam’s note 3, scores −12.18. The _Aghani_ also has the plural. |
| 2.1 | غَيرِ اللَّيالي | The diwan and the Cairo _Aghani_ print «غِيَرِ», which scores −6.81 on the original alignment window and −8.13 on the final clip (8.78–12.77 s). Mardam’s «غَدْرِ», from _Muhadarat al-Abrar_ (p. 81 n. 5), scores −3.72 and −4.50 respectively. Both full-track and both wider-couplet transcripts give the consonants «غير». The singer’s own «إِلى غَيرِ الدُّعاءِ» in 4.2 settles the vowels. |
| 3.1 | وَأَفنِيَةُ المُلوكِ | «وأبواب الملوك», Mardam p. 81 n. 6, scores −11.91. Both halves of the printed bayt use the image of the forecourt. |
| 4.2 | وَلَم أَفزَع | «ولا أفزع» in _al-Mahasin wa-l-Addad_ scores −5.68. Both full-track transcripts give «ولم أفزع» as in the diwan. |
| 6.2 | وَتَجري | «وتأتي», the _Aghani_, Ibn Aydamur and al-Tanukhi, scores −4.96. Both full-track transcripts give «وتجري». |
| 8.1–2 | وَلا يُجدي الثَّراءُ عَلى بَخيلٍ / مَحظورَ الثَّراءِ | The _Aghani_’s «وما … على غنيّ» scores −26.25. Its «محظور العطاء» scores −16.37. Both full-track transcripts give «بخيل» and repeat «الثراء». |
| 12.1 | فَلَم آسَف | The _Aghani_’s «ولم نحزن» scores −27.92. Mardam prints «فلم آسف» but suggests «فلم نأسف» in n. 1 on p. 83 to agree with the surrounding plurals. The proposed plural scores −12.64. Cohere’s complete-couplet transcript gives «فلم آسف», followed by «ولم نسبق» in the plural. The translation and card preserve the change of person. |
| 13.1 | وَلَم نَدَعِ الحَياءَ لِمَسِّ ضُرٍّ | Ibn Aydamur’s digital text has «ولم يدع», scoring −5.77. Both wide transcriptions give «ندع». They divide the next two words as «لماس ضر» or «لما سضر». The diwan and the _Aghani_ agree on «لمسّ ضرّ», the touch of distress. |
| 14.2, twice | فَلا شَيءٌ | Ibn Aydamur’s «ولا شيء» scores −6.51 and −5.74. Audar gives «فلا شيء» on each complete couplet. |

In both 2.1 and 4.2 the word follows a long ā in the second foot. The vowel before the r makes the same movement from an open vowel into a high front glide. In 2.1 its median second formant moves from 1.13 kHz at 10.66–10.72 s to 2.12 kHz at 10.82–10.92 s. In the undisputed «غَيرِ» of 4.2 the corresponding values are 1.00 and 2.19 kHz, and «غَيرِ» scores 8.80 points above a trial «غِيَرِ» there. In each case the glide leads straight to r, with no second open vowel between them. The sung reading gives ⏑––– in the second foot, and the printed «غِيَرِ» gives ⏑–⏑⏑–. Ibn Manzur transmits al-Lihyani’s «الغَيْرُ الاسمُ من التغيّر» on the same page where he glosses «غِيَرُ الدهر». The singer’s «غَيرِ اللَّيالي» therefore has the sense “the changing of the nights”. The time windows are in `media/work/9rFXL42DyQY/review/vowel-windows.tsv`. [Ibn Manzur, _Lisan al-Arab_, vol. 5, p. 40](https://shamela.ws/book/1687/2624)

The central verifier reports **30 clips, zero differences in 132 words**, with no edge flags. Both independent complete-couplet transcripts restore the weakly aligned 7.2.3 «بِهِ» between «يأتي» and «طول البقاء». One wider Cohere clip produces a programme credit over the final repeat. The independent Audar clip at that position, the longer clip spanning both performances, and the two separately verified halves all give the final bayt.

## Metre, vocabulary and interpretation

The metre is **wafir**, with a hamza as rawiy and a kasra after it. The first bayt rhymes at the caesura as well as at the close. In the scans below, ⏑ is a short syllable and – a long one.

- Both halves of 1 give ⏑––– | ⏑––– | ⏑––. In connected speech the first divides «تَوَكْكَلْنَا | عَلَى رَبْبِسْ | سَمَائِي». Both of the first two feet show the customary contraction of مُفاعَلَتُن.
- The middle bayt 8 opens «وَلَا يُجْدِثْ | ثَرَاءُ عَلَى | بَخِيلِنْ», giving ⏑––– | ⏑–⏑⏑– | ⏑––. Its second half returns to ⏑––– | ⏑––– | ⏑––. The rhyme vowel has been sounded long in this notation.

Mardam’s notes on pp. 81–82 gloss «غِيَر الليالي» as changes of fortune, «أفنية» as the spaces in front of houses, and «عُقَب» as successive turns. For 5, the phrase «بثّي وحزني» recalls Jacob’s words in Qur'an 12:86. Al-Tabari’s commentary identifies the speaker and the grief he pours out to God. [Al-Tabari, _Jami' al-Bayan_, vol. 16, pp. 225–226](https://shamela.ws/book/43/8977)

Ibn Manzur’s _Lisan al-Arab_ supplies «غِيَر» as a change of state, «كَلَمَ» as wounding and «أسا الجرح» as treating a wound. The two acts give verse 6 its image. The same dictionary glosses «حلب الدهر أشطره» as experiencing good and ill and explains the camel’s four teats, two to each half of the udder. It defines «العزاء» as bearing a loss patiently. [غير, 5, p. 40](https://shamela.ws/book/1687/2624) · [كلم, 12, pp. 524–525](https://shamela.ws/book/1687/6437) · [أسا, 14, p. 34](https://shamela.ws/book/1687/7158) · [The saying, 4, p. 199](https://shamela.ws/book/1687/2159) · [The udder, 4, p. 407](https://shamela.ws/book/1687/2367) · [عزاء, 15, p. 52](https://shamela.ws/book/1687/7664)

For «يُجدي» in 8 the verb belongs to ج د و. The _Aghani_’s «محظور العطاء» makes explicit the withheld gift, which in Mardam’s «محظور الثراء» is left for the following bayt to name. [Ahmad Mukhtar Umar, _Mu'jam al-Lugha al-Arabiyya al-Mu'asira_, vol. 1, p. 352](https://shamela.ws/book/29511/3904)

### Bilingual editorial review, verses 1–14

At 1–2 the verbs and «نفوساً» are plural. Mardam p. 81 gives «غِيَر الليالي» and the alternate «غدر الليالي». The cards explain the different pictures without an acoustic comparison. At 6 the same days dress the wounds they inflicted. At 8, p. 82, «الثراء … محظور الثراء» repeats the word for wealth to expose the miser’s predicament. Mardam p. 83 prints singular «فلم آسف» beside plural «لم نسبق» and suggests a plural in n. 1. The card helps the listener follow the person change.

[Mardam p. 81](https://archive.org/details/20201105_20201105_2037/page/n80/mode/1up) · [Mardam p. 82](https://archive.org/details/20201105_20201105_2037/page/n81/mode/1up) · [Mardam p. 83](https://archive.org/details/20201105_20201105_2037/page/n82/mode/1up) · [al-Tabari on Quran 12:86](https://shamela.ws/book/43/8977)

At 12.1.2 the alternative in Mardam p. 83 n. 1 retains the negation: «فلم نأسف», “we did not grieve”. Both cards now give the whole construction.
