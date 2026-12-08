# أَعِد يا دَهرُ أَيّامَ الشَّبابِ

## Text and performance

The diwan edited and annotated by Ali al-Jarim and Muhammad Shafiq Ma‘ruf, pp. 64–66, prints all 32 verses under «وقال يذكر أيام الشباب». The Hindawi diwan prints them on pp. 49–50. It is the next poem on printed p. 66 of the annotated edition, not this one, which the rubric expressly places in Ceylon. We therefore introduce the work as a recollection of youth. The singer and the two editions agree on its extent and ending. [Annotated p. 64](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=64) · [P. 65](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=65) · [P. 66](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=66) · [Reciter’s performance and printed lyrics](https://www.youtube.com/watch?v=agpaxhp53BY)

The notes on pp. 64–66 are especially valuable. The words for the rising sun, morning and evening travel, pure cloud water, the drunken man, the reddish wine figured as a chestnut horse, water as its bridle and bubbles as its necklace inform the two commentaries (notes 8–9, 13, 16–18). Note 24 glosses the two tastes as honey and a bitter tree. The closing تغابي means deliberate overlooking (note 26). Two openers of the wafir pattern are «أعد يا دهر» and «وسقت مع الغواة», with a final فعولن in each half; the rawiy is ba. The final compromise in company belongs in the translation as firmly as the preceding warning to live alone. [Hindawi, ba section](https://downloads.hindawi.org/books/41969168.pdf#page=49)

## Audio and readings

The retained source interval is 1.75–226.55 s. The app recording runs 224.80 s at -20.1 LUFS. Its 64 cues cover 32 displayed pairs and 282 performed words. Times below refer to this listening copy. [Recording](https://www.youtube.com/watch?v=agpaxhp53BY)

Each row compares equally long candidates against the same isolated PCM interval with 0.30 s of context on either side. Less negative scores fit better within one row. The first column identifies the word in the displayed poem.

| Word | Edited seconds | Candidate scores | Decision |
|---|---:|---|---|
| 5.1.5 | 31.28–31.94 | «عَجزٍ» -15.87 · «عاجِزٍ» -17.15 | Both printed editions give عجز. The studio lyric and wafir ending preserve the noun for inability. An extra long syllable for an incapable person would disturb the cadence. |
| 6.2.3 | 41.28–41.66 | «روحَ» -12.90 · «رَوحَ» -14.54 | The weak preference for long u in the model does not settle this vowel. The edition gives رَوح, the relief he found in youth. |
| 10.2.1 | 67.98–68.44 | «لِعابٌ» -13.27 · «لُعابٌ» -16.02 · «لَعِبٌ» -18.38 | Read لِعاب, “play”, three times. Al-Barudi is describing days and nights spent in amusement. |
| 15.1.3 | 100.28–101.16 | «ريقَها» -13.49 · «رَيِّقَها» -16.21 | The cloud lets the branches drink its pure water. Note 13 explicitly glosses رَيِّق, supporting the pointed form over the slightly higher ungeminated model output. |
| 19.2.2 | 131.40–131.52 | «لا» -5.18 · «لَم» -10.17 | Both books and the local comparison have لا. The unruly horse does not heed the reins. |
| 31.1.5 | 212.22–213.08 | «نَدباً» -13.06 · «نادِباً» -14.02 | The model barely separates the alternatives. The printed نَدب and the search for a dependable friend give the sense. |

## Per-half verification

Release `42620efd90e03e63` compares a fresh narrow Cohere cut at every occurrence with the edited text. Widened Audar cuts cover 14 occurrences, including repeats of a flagged address and boundary controls. The final comparison marks 12 distinct halves. An em dash records a decoder returning no words. The interpretations below use the written witnesses and surrounding performance alongside the clip readings.

| Cue | Half | Edited seconds | Narrow Cohere | Wider Audar | Editorial reading |
|---:|---|---:|---|---|---|
| 1 | 1.1 | 0.78–3.70 | أعد يا دهر أيام الشباب | أعد يا دهر أيام الشباب | The opening address to time appears intact in both clips and on the first printed page. |
| 7 | 4.1 | 21.98–24.98 | وكيف تلذ بعد الشيب نفسك | وكيف تلذ بعد الشيب نفسي | The wide pass restores نَفسي, the speaker’s own soul, which the narrow pass turns into a second-person possessive. |
| 8 | 4.2 | 25.48–28.46 | وَفِي اللَّذَّاتِ إِنْ سَنَحَتْ عَذَابِهِ | وفي اللذات إن سنحت عذاب | With the age of grey hair, the pleasures themselves now contain the speaker’s suffering, عذابي. The printed rhyme explains the weak final first-person vowel. |
| 14 | 7.2 | 46.68–49.78 | وَالْإِنسَانُ إِنَّهُ يَوْمَ الْأَرْضِ وَالْإِنسَانُ | به سلفت وأيام عذاب | The wide pass restores the phrase about his past nights and their sweet days. The narrow transcript contains unrelated words. |
| 21 | 11.1 | 71.56–74.50 | وَرُبَّةَ رَوْضَةٍ مِنْ لَا إِلَيْهَا | ورب ترضى منا إليها | «وربّت روضة ملنا إليها» introduces one garden out of many. Both editions and the remaining sentence support the verb of turning aside towards it. |
| 24 | 12.2 | 81.84–84.80 | (الساحات أمثال القباب) | على الساحات أمثال القباب | The wide clip restores the preposition على before الساحات. The domes are a comparison for the trees spread across the open ground. |
| 34 | 17.2 | 116.80–119.82 | عَليلِ الجَوِّ هَلهَانِ الرَّبابِ | الليل الجو هلهل الرباب | هلهال الرباب is thinly scattered cloud, a collocation explained in the annotated diwan. The held internal l becomes an n in the narrow pass. |
| 37 | 19.1 | 127.14–130.10 | وَسُقْتُ مَعَ الْغُوَاتِ كُمَيْتَ لَهُ | وسقتم مع الغواتكم إتلاهوا | كُمَيتَ لَهوٍ introduces the chestnut-coloured wine as the mount of the revels; the following verse continues that very image. There is no independent pronoun after the word for horse. |
| 44 | 22.2 | 151.38–154.40 | هذه اللذات واضعة النقاب | ما به اللذة واضعة النقاب | Both books continue «به اللذات واضعة النقاب». The clip borrows sounds at the boundary before the b and the recognisers alter the article and the plural. |
| 48 | 24.2 | 165.32–168.28 | (1) لديم الراح والهيف الكعابي | لديم الراح والهيف الكعاب | نديم الراح is the wine-companion. The following slim young women are a second object. Both clips mishear the n of the companion as l. |
| 54 | 27.2 | 186.10–189.20 | يغر أخ الطماعة بالكتاب | يغرؤ أخط ماعتي بالكذاب | الكذاب expresses the deceit of the flatterer, as in both editions. The wider words favour ذ, while the isolated recogniser produces الكتاب. |
| 58 | 29.2 | 199.62–202.78 | من يسرك في بعاد واقتراب | يسرك في بعاد واقتراب | The wide clip begins يسرك. The extra من in the narrow clip is absent from both books and from the preceding half, which ends خلّ. The same line considers both absence and proximity. |
| 61 | 31.1 | 209.96–213.08 | فَمَا أَبْصَرْتُ فِي الْإِخْوَانِنَا عَذْبًا | فما أبصرت في الإخوان نادبا | Both editions have نَدباً, a man ready to aid a friend. A lengthened first syllable produces نادباً in the wide clip, which would make him a mourner instead. |
| 64 | 32.2 | 220.48–223.70 | وَالتَّغَابِيُّ | على حكم المروءة والتغابي | The wider clip recovers the complete closing formula. The narrow clip catches only التغابي, the practice of deliberately overlooking faults. |

## Bilingual editorial review

The rubric is «وقال يذكر أيام الشباب». The next poem alone receives the Ceylon rubric, «وقال وهو بسرنديب يتشوق إلى مصر», on p. 66. Keeping that bibliographical distinction here lets the introductions follow the garden, the wine and the friends. At 2 the editors gloss مخايل as «ذكرياته وصوره». At 5 the poem says «صدود عجز», and «صاب: مائل». At 10 «غدوتنا وروحتنا» are the morning departure and evening return. At 11 قرن الشمس is «أول شعاعها». [Al-Jarim and Shafiq, p. 64](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=64) · [Al-Jarim and Shafiq, p. 66](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=66)

At 13 the bank’s blossoms smile while the stream’s رضاب is «الريق المرشوف». At 14 the flowered gowns and the women’s supple gait are the branches in blossom. At 17 «ناد: بليل الهواء» and الرباب «السحاب الأبيض». At 18 the poet as a young man is up «بكوراً قبل تنعاب الغراب». He is recalling actual youthful pleasure. At 20 «اللّبب: موضع القلادة من العنق … أطلقه على القلادة نفسها» and الحباب is the ring of bubbles. At 21 the flush belongs to the red wine in a hand, «موردة … بكف … في خضاب»; the editors gloss the dye as «كالحناء ونحوه». [Al-Jarim and Shafiq, p. 65](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=65)

At 23 «لا نحابي» is explained by «نسامح ونجامل». At 28 everything «يؤول إلى ذهاب». At 31–32 the ندب is «الظريف والنجيب», though even a worthy friend gives cause for blame. The close’s «التغابي: التغافل» already makes the speaker’s practical answer clear. [Al-Jarim and Shafiq, p. 66](https://archive.org/download/DWBaRoDi/BaRoDi.pdf#page=66)
