# Tarafa's Muallaqa — editorial record

## Recording and scope

- Proposal 2 of the fifty approved recordings: [Osama al-Nahari, «لخولة أطلال ببرقة ثهمد | معلقة طرفة | ملحنة»](https://www.youtube.com/watch?v=eXURoe_0RIc), uploaded 2022-10-21.
- Original duration: 879.119 s. Keep **0.00–877.08 s**. The first detected speech begins after 0.512 s; the retained tail extends about half a second beyond the final detected sound. There is no spoken introduction or internal editorial cut.
- The app master has only a +0.7 dB gain adjustment: measured −20.1 LUFS, −2.5 dBTP, duration 877.08 s. Evidence: `media/work/eXURoe_0RIc/intake.json`, `audio.json`, `app16k.wav` and the source hash recorded in the approved manifest.
- **104 distinct bayts, 208 performed halves**, in the recording's order, without repeated halves. The plan is explicit in `edition.json`.
- The alignment was calculated in three portions, divided inside silences at **313.60@39.1** and **621.70@75.2**, on the unchanged app clock. The second division is between the halves of bayt 75; it is a computation boundary, not an audio edit.
- Review used two independent continuous transcriptions, per-half Cohere, widened Audar, word-level fits, independent phoneme traces and inspected page images. **Direct personal listening was unavailable.** A transcriber's output is evidence to assess, not a definitive hearing.

## Written witnesses and collation

1. **Al-Tabrizi, *Sharh al-qasa'id al-'ashr*, al-Matba'a al-Muniriyya, 1352 AH, pp. 55–101.** The chapter was read through [Shamela 37488/54](https://shamela.ws/book/37488/54)–[100](https://shamela.ws/book/37488/100). The working extract is `media/research/muallaqat-tarafa/tabrizi.txt`. Its poetic head lines were separated from illustrative quotations before `scripts/collate.py` compared them with the edition. The resulting working indices are not printed verse numbers. The two final additional bayts attributed to Adi ibn Zayd were excluded from this comparison register and are not performed.
2. **Al-Zawzani, *Sharh al-mu'allaqat al-sab'*, Columbia copy catalogued as Cairo, Matba'at al-Sa'ada, 1925, printed pp. 45–72.** [Scan, beginning at printed p. 45](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/49) · [PDF](https://dlib.nyu.edu/files/books/columbia_aco001333/columbia_aco001333_lo.pdf). Printed pages 45–72 are PDF leaves **49–76**. All those page images, not just OCR, were inspected. The numbered text ends at **104** on printed p. 72. The source is retained locally with the preceding Zuhayr research; rendered pages and the enlarged definition at p. 72 are in this poem's research directory.

The Arabic explanations, English explanations and translations are original editorial writing informed by both commentaries. They do not reproduce a modern translation. Their distinctions matter especially in the camel anatomy, the song at 51, the cousin's grievance, and the camel-slaughter episode: the latter preserves the owner's protest rather than turning the appropriation of his animal into uncomplicated generosity.

`abyat_in_full: 104` refers specifically to **Zawzani's numbered printing**, not a universal count for every transmission. Equal printed and performed totals conceal a different selection:

- Printed **13**, beginning «جمالية», and **101**, beginning «وأصفر مضبوح», are not performed.
- Performed **46**, beginning «متى تأتني», and **62**, beginning «فذرني أرو», are absent from this Zawzani printing, but both occur in Tabrizi, pp. 78 and 85 respectively.
- Performed **51**, the singing woman's voice, and **102**, death as unfailing water sources, are present in Zawzani, pp. 60 and 72; they are absent from Tabrizi's main text here.
- The eye/cheek description, the three muzzle-and-pace bayts, the complaint to Malik, and the two sword bayts change relative position. `media/research/muallaqat-tarafa/collation-map.json` records every performed-to-printed correspondence, the two omissions and the two additions. No verse has been silently reordered to match a preferred witness.

Zawzani's p. 72 explicitly explains **أعداد** as the plural of **عِدّ**, an unfailing water source which everyone comes to drink from. At performed 102, both explanations, the word card and English translation preserve that image; this is not interpreted as a numerical count of souls.

At performed **79**, Tabrizi, p. 93, reports an attribution of «وظلم ذوي القربى» to **Adi ibn Zayd**. It remains here as part of the recorded transmission of Tarafa's ode. Both explanations and the paired lexical card disclose the attribution caveat without claiming to resolve priority.

## Metre and textual decisions

The metre is **tawil**, with **dal** as rawiy and kasra in the rhyme. Manual checks included the opening sadr, whose feet are **فعولُ مفاعيلن فعولُ مفاعلن**, and performed 64.1, **فعولن مفاعيلن فعولن مفاعلن**. The text is not assigned its metre solely from an upload label.

### An explicit correction at 58.2

Both editions print **كميت متى ما تعل بالماء تزبد**. All four relevant transcriptions omit **ما**, and the independent phone trace at 479–483 s likewise passes from *mata* to *tu'la*. The forced alignment assigns the restored word only 480.50–480.54 s with confidence **0.000**. That is **not an audible word occurrence**. Removing the particle from this reading leaves the tawil foot short; the expanded **تُعَلَّ** alternative is not supported by the word fit or phones. The written text therefore restores **ما** as an explicit correction. Its Arabic and English cards tell the reader that it appears absent from the performance. There are 1,039 written word tokens, of which this one is editorially supplied.

### Performed readings and acoustic limits

The reader layers retain meaningful performed variants rather than replacing them automatically with an edition's main reading. These include **أُمِرّا** at 21.2; **لجرس** at 33.2; **من صفيح** at 35.2; **ذا غنى** at 46.2; **الشريف** at 47.2; **علينا** at 48.2; **فذرني** at 56.2; **الممدد** at 60.2; **على رمس** at 71.2; **شيء** at 72.1; **عهد** at 73.2; **بواديها** at 88.2; **لشارب / عليكم** at 91; **تكفوا** at 92.2; and **وصبري وإقدامي عليهم** at 98.2. Their relevant source differences are in the collation and notes below.

The pronunciation system collapses some distinctions: identical scores for sin and sad, or for a consonant with and without shadda, do not establish acoustic identity. Lengthened chant also makes long and short vowels hard to separate. Small score differences are not treated as decisive. The uncertain consonant in **نشدت** at 72.2 is expressly disclosed in both word cards; its transmitted, meaningful form is retained.

At **19.1**, the performed **الحَنِيّ** has an attested lexical meaning, “bows”; it is not corrected to Tabrizi's **الحُنِيّ / الحِنِيّ**. Nashwan al-Himyari explicitly gives **[الحَنيّ]: القسي** in *Shams al-'ulum*, **III, p. 1597**, [Shamela 23358/1526](https://shamela.ws/book/23358/1526). Ibn Malik also groups the three vowel forms under the same meaning in *Ikmal al-i'lam bi-tathlith al-kalam*, **I, p. 11**, [Shamela 7047/8](https://shamela.ws/book/7047/8). The first citation's explicit fatha and the independent phone trace support the retained reading. Both lexical extracts are saved in the research folder.

At **51.2**, the word **أظآر** is retained from the two commentaries. The independent acoustic evidence does not securely distinguish its emphatic interdental from dad; the 1.48-point difference is not decisive. Both word cards state that limit. At **94.1**, the score and independent phones support **مِتُّ**, while at **63.2** they support **مُتنا**: the edition preserves those two valid vowel forms separately instead of imposing uniformity.

The three house-style notices on **بن** at 70.2 and 81.1–2 concern its conventional spelling between personal names. The missing initial alif there is intentional.

## Release verification

Final text/manifest signature: **`53c29fcbcc9db38fe129975b8914a6cbcb598c58ba8ba2f094854d2918b3bf55`**. Initial evidence remains under `a77eb437eb8208c8`. The final pass has **51 flagged halves and no clip-edge warnings**, the same addresses as the initial pass. All **77 widened transcripts** are byte-identical to the initial widened outputs. The 26 additional halves were selected because of textual variants or vowel questions, even though the narrow comparison did not flag them.

The changes from the first Arabic draft are the vowels at 25.1 and 63.2. Those two halves were independently realigned against 0.4 s context; 25.1 ends 0.02 s later and 63.2 is unchanged. Other word timings were preserved from the matching original alignment portions. `half-refresh/changes.json` records both before/after intervals.

### All final verifier flags

| Half | Narrow Cohere, actual output | Widened Audar, actual output | Editorial decision |
| --- | --- | --- | --- |
| 3.2 | خلايا سفين بالنواصف مندد | خلايا سفين بالنواصف من دديه | The joined «مندد» divides into «من دد» in the widened result. Both editions support the place name; retain the two words and the existing boundary. |
| 5.2 | (1) كما قسم التربة المفايل باليد | كما قسم التربة المفايل باليد | Both decoders spell the final short vowel of «التربَ» as ta marbuta. The editions have the masculine collective; the metre and following noun do not require a new word. Retain «الترب». |
| 6.1 | وفي الحي أحوى ينفض المرد سادن | وفي الحي أحواه فضل مرد شاذن | The narrow result substitutes s for sh in «شادن»; the wide result is also unstable over the preceding words. Both full transcriptions recover the fawn description. Retain the printed lexical reading, not a new word inferred from the isolated errors. |
| 6.2 | مظاهر سمطي لؤلؤ وزبر جديد | مظاهر سم طيلؤلؤ وزبرجد | One decoder splits «زبرجد» into two words, the other joins «سمطي لؤلؤ». Both nevertheless recover the jewellery sequence; keep the exact printed word divisions. |
| 9.1 | ((سَقَتْهُ إِيَاتُ الشَّمْسِ إِلَّا لِثَاتِهِ ) | سقته إياد الشمس إلا لثاته | The ending of «إياة» is heard as t/d in connected speech. This is the known noun for sunlight in both editions, not a new form «إياد»; retain it. |
| 9.2 | (1) أُسِفَّ وَلَمْ تَكْدِمْ عَلَيْهِ بِإِثْمِ دِينٍ | أسف ولم تكدم عليه بإثم دينه | Both clips split «بإثمد» and add a rhyme consonant. The complete transcriptions and both lexical commentaries identify the kohl mineral; retain the word as one token. |
| 16.2 | ***حِفَافَيْهِ شُكَّا فِي الْعَسِيبِ بِمِصْرَدِ | حفافيه شكا في العسيب بمصرده | Both ASRs give «بمصرد». The scorer maps sin and sad identically, so its equal −14.35 scores provide no discrimination. The independent trace has s; both editions identify «مِسرد», an awl. Retain it and disclose the limitation in the card. |
| 18.1 | لَهَا فَخِذَانِ أُكْمِلَ النَّحْظُ فِيهِمَا | لها فخذان أكمل النحو فيهما | The ASRs replace the final emphatic in «النحض». The equal-word comparison favours the printed flesh word by 6.19 over «النحظ», and the phone trace ends in d. Retain «النحض». |
| 20.1 | [2] كَأَنَّ كِنَاسَيْضَالَةٍ يَكْنُفَانِهَا | كأنك ناس إضالة يكنفانها | The rare compound «كناسي ضالة» is variously joined or broken into common words. Both commentaries explain the paired animal shelters; the full transcription preserves the sequence. No timing change is needed. |
| 20.2 | وَأَطْرَقِ سِينٍ تَحْتَ صُلْبٍ مُؤَيَّدٍ | وأطرق سين تحت صلب مؤيد | Both ASRs misdivide «وأطر قسي» as «وأطرق سين». The two distinct aligned words, their grammar and both commentaries support the bent-bows image. Retain their division. |
| 21.2 | (وَمِنْ رَابِسَ الْمَيْدَالِجِ الْمُتَشَدِّدِ | ومن رابس الميدان متشددا | Both clips produce nonsense from the opening; full Cohere gives «أمرا». The word fit favours passive dual «أُمِرّا» over «تُمَرّ» by 5.32 and «تَمُرّ» by 8.09; the independent trace has an initial vowel before m and a long ending. Keep this meaningful performed variant and disclose printed «تمر». |
| 27.2 | بَلاَئِقُ غُرٌّ فِي قَمِيصٍ مُقَدَّدٍ | بنائك غر في قميص مقدد | The narrow decoder gives «بلائق», the wide one «بنائك». The latter recovers the n; both editions name «بنائق», shirt gussets. Retain the established word. |
| 30.1 | وَعَيْنَانِكَ الْمَاوِيَّتَيْنِ اسْتَكَنَّتَا | وعينانك الماويتين استكنتا | Both clips attach the comparison's k to «عينان» and turn it into a pronoun. The next noun is the dual «الماويتين» in both witnesses; retain «وعينان كالماويتين» and its proper boundaries. |
| 35.2 | كَمِرْدَاتِ صَخْرٍ مِّنْ صَفِيحٍ مُّصَمَّدٍ | كم ردات صخر من صفيح مصمديه | The first noun is split or given a plural-looking ending. Full and clipped results agree on performed «من صفيح» rather than Tabrizi's «في صفيح». Retain the singular pounding stone and the meaningful performed preposition. |
| 39.2 | (أَلَا لَيْتَنِي أَفْدِيكَ مِنْهَا وَأَفْتَدِيكَ) | ألا ليتني أفديك منها وأفتديه | Narrow Cohere adds k to the rhyme, making «وأفتديك». Widened Audar and both continuous versions recover the first-person reflexive. Retain «وأفتدي»; no neighbouring word has been cut into the half. |
| 41.1 | [ مِنْ قَوْمٍ إِذَا الْقَوْمُ قَالُوا مَنْ فَتَنْ خِلْتُ أَنَّنِي | إذا القوم قالوا من فتنخلت أنني | The narrow clip invents an opening phrase; widened Audar removes it and recovers the real beginning. Its remaining «فتنخلت» joins tanwin to the following word. Keep the text and boundary. |
| 43.1 | فَذَالَتْ كَمَا ذَالَتْ وَلِيدَةُ مَجْلِسِهِ | فذالت كما ذالت وليدة مجلس | Cohere adds a possessive ending to «مجلس». Widened Audar gives the unpossessed word of both sources. Retain the indefinite gathering. |
| 44.1 | ولست بحلى للتلاع مخافة | ولست بحلا للاتلاع مخافة | The two decoders break «بحلال التلاع» at different positions. They preserve its consonantal material; the two commentaries supply the grammatical dwelling-in-ravines phrase. Keep the existing division. |
| 45.2 | وَإِنْ تَقْتَنِصْنِي فِي الْحَوَانِيتِ تَصْقَدِ | وإن تقتنصني في الحوانيت تصطدي | Cohere substitutes q for the emphatic in «تصطد»; Audar restores the hunting verb. The word and imperative image are confirmed by both commentaries. |
| 46.1 | (مَتَا تَأْتِنِي أَصْبَحْتَ كَأْسًا غَوِيَّةً ) | متى تأتني أصبح ككأسا غوية | Both clips confuse «روية» with «غوية». The equal-word fit favours r by 6.98 and the independent phone trace also has r. Retain the brimming, thirst-quenching cup; the following k belongs to «أصبحك», not a second-person verb ending. |
| 46.2 | وَإِنْ كُنْتَ عَنْ هَـ | وإن كنت عن هذا غنى فاغنى وازداديه | Narrow Cohere stops after «عن». The widened clip and both full recordings continue through «ذا غنى فاغن وازدد». Retain the complete performed line; the card notes Tabrizi's synonymous «غانياً». |
| 48.1 | نَدَا مَا يَبِيضُ كَالنُّجُومِ وَقَيْنَةٌ | ندى ما يبيض كالنجوم وقينة تروى | The decoders split «نداماي بيض» into common words. The full context, aligned lexical units and both commentaries establish the companions and their brightness. Retain the possessive and adjective. |
| 49.2 | بجس الندى ما بضة المتجرد | بجس ندى ما بضت المتجرد | «الندامى» is split as «الندى ما» or «ندى ما». This is a boundary error inside a word, not a missing particle; retain the complete noun of both editions. |
| 51.2 | تَجَاوُبَ أَظْآرٍ عَلَىٰ رُبَعٍ رَدِيعٍ | تجاوب أضآر على ربع ردي | Both clips recover the responding-camels image, with disagreement over the emphatic consonant and added rhyme material. The d/za fit differs by only 1.48 and the phone trace is inconclusive. Retain the meaningful «أظآر» and «ردي» of the witnesses; disclose the consonant limit in both cards. |
| 52.1 | ومازال تشرى بالخمور ولذته | وما زالت تشرب الخمور ولذته | The decoders divide «تشرابي» and shift final possessives to a third person. Full Cohere and the surrounding first-person sentence support the printed first-person list. Retain it; the sentence intentionally continues into 53. |
| 54.2 | وَلَا أَهْلُ هَذَا كَاطِّرَافِ الْمُمَدَّدِ | ولا أهل هذا كالطراف الممددة | Both clips misdivide «هذاك الطراف» as «هذا كالطراف». The demonstrative and tent noun are established by both witnesses and by the sense; no extra comparison is introduced. |
| 56.1 | فَإِن كُنْتَ لَا تَسْطِيعُ دَفْعَ مَنِيَّتِكَ | فإن كنت لا تستطيع دفع منيتي | Narrow Cohere changes «منيتي» to «منيتك». Widened Audar restores the first person. Its expanded «تستطيع» is ASR normalisation: the performed and printed contracted form is «تسطيع». |
| 57.1 | فَلَوْلَا ثَلَاثٌ هُنَّ مِنْ عِيشَةِ الْفَتَاوَاتِ | فلولا ثلاثهن من عيشة الفتى | Narrow Cohere invents a plural at the rhyme. Widened Audar has singular «الفتى», agreeing with both witnesses. Retain it. |
| 57.2 | وَجَدِّكَ لَمْ أَحْفِلْ مَتَا طَا مَعُوَدٍ | وجدك لم أحفل متى قام عودي | The narrow clip loses consonants in «قام عودي»; the widened result recovers them. Retain the sickbed visitors/mourners and their verb. |
| 58.2 | ((كُمَيْتٍ مَتَا تُعْلَى بِالْمَاءِ تُزْبِدِ) | كميت متى تعلب الماء تزبد | Actual apparent omission: «ما» has no supported audio segment. Both continuous and both clip decoders omit it, as does the phone trace; its forced fit is 0.000. Both editions and the tawil foot require it. Restore it explicitly, with a paired reader card, and do not count its forced 40 ms slot as evidence that it was spoken. |
| 60.1 | وَتَقْصِيرُ يَوْمِ الدَّزْنِ وَالدَّزْنُ مُعْجِبٌ | وتقصير يوم الدجن والدجن معجب | Narrow Cohere substitutes z for j in «الدجن» twice. Widened Audar recovers both occurrences, matching the two commentaries. Keep the cloudy-day reading. |
| 61.2 | (عَلَىٰ عُسَرٍ أَوْ خِرْوَعٍ لَمْ يُخَضَّدِ ) | على عشر أو خروع لم يخض | Cohere substitutes s in the tree name «عشر»; Audar has the printed sh. Its truncated closing word is recovered by Cohere and both full versions. Retain the two plant names and «يخضد». |
| 62.2 | مَخَافَةَ سِرْبٍ فِي الْحَيَاةِ مُصَرَّدٍ | مخافة شرب في الحياة مسردة | One clip loses sh in «شرب», the other changes the emphatic in «مصرد». The two results complement each other and the full transcriptions recover the phrase. Retain Tabrizi's scant-drink reading. |
| 63.2 | سَتَعْلَمُ إِنْ مُتْنَا غَدًا أَيُّنَا الصَّدِيقُ ۖ | ستعلم إن متنا غدا أي نصدي | The rhyme is expanded or misdivided by both decoders. Retain the printed thirst word. The internal vowel is corrected to performed «مُتنا»: score −9.78 versus −12.19 for kasra, with independent /m u t n a/ support. The half was independently realigned without boundary movement. |
| 64.1 | أرى قبر نحى من بخيل بماله | أرى طبر نحا من بخيل بماله | Both decoders split «نحام» into common words; the widened result also substitutes a consonant in «قبر». Both full versions and the lexical explanation identify the miser. Keep the established noun and grave image. |
| 67.2 | وَمَا تُنْقِصِ الْأَيَّامُ وَالدَّهْرُ يَنْفَدِرُ | وما تنقص الأيام والدهر ينفذه | Both clips append material to the rhyme of «ينفد». The complete transcriptions and conditional syntax support the unextended verb. Retain it. |
| 68.2 | لَكَ الطِّوَلِ الْمُرْخَى وَثِنْيَاهُ بِالْيَدِ | لك الطول المرخى وثنياه باليد | Both decoders split «لكالطول» into «لك الطول». The simile requires the k of comparison and both commentaries explain the tether. Retain the joined written form. |
| 69.2 | (مَتَا أَدْنُ مِنْهُ يَنْأَعَنِّي وَيَبْعُدِي) | متى أدن منه ينأعني ويبعديه | The verb and preposition are joined as «ينأعني». The consonants and both sources establish «ينأ عني»; preserve the proper word boundary. |
| 72.2 | نسَدْتُ فَلَمْ أُغْفِلْ حَمُولَةَ مَعْبَدِي | نست فلم أغفي الحمولة معبد | The narrow and widened outputs lose sh in «نشدت», and the phone trace also has a s-like onset. The s/sh fits differ by only 0.99, so the consonant remains uncertain. Retain the meaningful search verb of both editions and disclose the uncertainty in its paired card. |
| 74.1 | وَإِنْ أُدْعَلِ الْجُلَّىٰ أَكُنْ مِنْ حُمَاتِهَا | وإن أجعل الجل أكن من حماتها | Both decoders misdivide the conditional verb and «للجلى». The full transcriptions and a reading explicitly recorded by Tabrizi support this preposition; retain the valid performed line. |
| 77.2 | (لَفَرَّجَ كَرْبِي أَوْ لَأَنْظَرَنِي غَدِيرٌ ) | لفرج كربي أو لأنظرني غديه | Cohere adds r to the rhyme «غدي»; Audar and the complete transcriptions preserve it. The commentary supplies the missing printed word in the digital head line. Retain the respite-until-tomorrow reading. |
| 80.2 | وَلَوْ حَلَّ بَيْتِي نَائِيًا عِندَ ضَرَّدٍ | ولو حل بيتي نائيا عند ضرغدي | Cohere loses gh in the place name; Audar recovers «ضرغد». Retain the name explained in both commentaries. |
| 81.2 | وَلَوْ شَاءَ رَبِّي كُنْتُ عَمْرَ بْنَ مَرْسَدٍ | ولو شاء ربي كنت عمرو بن مرثدي | Cohere gives sin in «مرثد»; Audar gives tha. The named man is independently identified by the commentary, so retain the established name. |
| 84.2 | لعظب رقيق الشفرتين مهند | لعذب رقيق الشفرتين مهند | Cohere gives za, Audar dhal, and the phone trace is not decisive. The printed word for a sharp sword is meaningful and has the best fit, though its margin over za is only 1.49. Retain «عضب»; do not manufacture a different lexical item from conflicting decoders. |
| 85.2 | إذا قيل مهلا قال حاجزه قدير | إذا قيل مهلا قال حاجزه قديه | Cohere adds r after the final vowel; Audar retains the short response «قدي». Both commentaries explain that response, so keep it without the extra consonant. |
| 86.2 | (1) فالعود منه البدء ليس بمعضد | كفى العود منه البدء ليس بمعضدي | Cohere clips the opening as «فالعود»; widened Audar restores «كفى العود». Retain the complete printed phrase and existing boundary. |
| 89.1 | فَمَرَّتْكَ هَاتٌ ذَاتُ خَيْفٍ جُلَالَةٌ | فمرت كهات ذات خيف جلالة | Both decoders divide «فمرت كهاة» as «فمرتك هات». The rare camel noun is documented in both sources and has its own aligned interval. Preserve the correct boundaries. |
| 93.2 | وَيُسْعَى عَلَيْنَا بِالسَّدِي فِي الْمُسَرْهَدِ | ويسعى علينا بالسدي في المسرهدي | Both decoders split «بالسديف» as «بالسدي في». The substantive is camel fat in both commentaries; its adjective follows directly. Retain the single word. |
| 98.1 | وَلَٰكِنْ نَفَى عَنِّ الرِّجَالَ جَرَاءَةٍ | ولكن نفعني الرجال جرأتي | The clips lose the first-person ending of the final noun or misdivide the preceding words. Both full transcriptions preserve the complete line. The long/short lexical-form fit differs by less than one point and cannot settle chant length; retain «جراءتي» and the performed continuation in 98.2. |
| 102.2 | لفضيلة الدكتور محمد راتب النابلسي | بعيدا غدا ما أقرب اليوم من غد | Narrow Cohere hallucinates an unrelated attribution. Widened Audar and both continuous transcripts give the whole intended half exactly. Its PCM interval matches the master; this is a decoder failure, not spoken narration to cut. |
| 104.1 | وَيَأْتِيكَ بِالْأَخْبَارِ مَنْ لَمْ تَبِعْ لَهُمْ | ويأتيك بالأخبار من لم تبع له | Cohere adds m to «له»; Audar and both complete transcripts have the singular pronoun. Keep the text of the closing verse. |

### Additional widened checks

| Half | Widened Audar, actual output | Decision |
| --- | --- | --- |
| 4.1 | عدولية أو من سفين بن يامين | The narrow clip explicitly vowels «عدوليةٌ». It can stand as a resumed description of the ships; retain the nominative performed construction, rather than imposing Tabrizi's genitive adjective. |
| 23.1 | صهابية العثنون موجدة القرى | Both clips give «موجدة القرا». The fit favours the unbroken long-vowel form by 2.49; retain the performed form. The meaning remains a firm back. |
| 25.1 | جنوح دفاق عن دل ثم أفرعت | Correct «دِفاق» to «دُفاق»: the u candidate leads by 2.15, the independent trace has /d o f a q/, and this form is printed by Tabrizi. The refreshed half's end moves only 0.02 s. |
| 28.1 | وأتلعنه هاض إذا صعدت به كسك | The narrow clip gives «صعّدت»; the long-vowel/sonorant evidence does not resolve gemination by itself. The scorer collapses the two candidates, so equal scores are not claimed as evidence. Retain the causative reading supported by the text and explanation. |
| 32.2 | كسبت اليمان قده لم يجرد | Both clips give «يجرد», as in the Zawzani printing. It leads Tabrizi's «يحرد» by 4.56. Retain it with the distinct lexical explanations in the note. |
| 33.2 | لجرس خفي أو لصوت منددا | Both clipped and full results give «لجرس». It is a valid word for sound; keep it and note the commentaries' «لهجس». |
| 47.2 | وأدخلناه في قنيله إلى ذروة البيت الشريف المصمد | Both clips preserve «الشريف المصمد», although widened Audar invents an unrelated opening. The full versions independently recover the line. Keep performed «الشريف» against Tabrizi's «الرفيع». |
| 48.2 | تروح علينا بين برد ومجزة | Both clips and both full results support «علينا». Tabrizi expressly records it beside main-text «إلينا»; retain the performed variant. |
| 51.1 | الدديه إذا رجعت في صوتها خلت صوتها | Both clips preserve the complete singing-voice half; narrow Cohere explicitly gives second-person «خلتَ». The wider clip also includes a fragment of the preceding rhyme, inside the deliberate 0.4 s context, not inside the narrow half. |
| 55.1 | ألا أيها الزاجر أحضر الوضع | Keep the transmitted «أيهذا الزاجري أحضر». Cohere preserves its consonants; Audar simplifies the vocative and mishears the last word. Tabrizi discusses this grammatical reading explicitly. |
| 56.2 | فذرني أبادرها بما ملكت يدي | Both clips recover performed «فذرني» exactly. It is synonymous with the printed main reading «فدعني» and fits the metre; retain it. |
| 58.1 | فمنهن سبق العاذلات بشربة | The possessive «سبقي» is supported by the independent /s a b q i/ trace and the complete transcriptions. Its 1.32-point fit advantage alone would not decide vowel length; the combined evidence supports it. |
| 60.2 | ببهكنة تحت الطراف الممدد | Both clipped and full transcriptions agree on «الممدد». It describes a stretched tent and fits the verse; retain it against the commentaries' «المعمد». |
| 69.1 | فما لي أراني وابن عمي مالكا | Both clips preserve the full cousin-address half. Keep its performed position before «يلوم», the reverse of this Zawzani printing. |
| 70.1 | يلوم وما أدري على ما يلومني | Cohere writes «علام», Audar «على ما». Retain the conventional interrogative spelling with the shortened ma, printed in both witnesses; the continuous phrase has the same sense. |
| 71.2 | كأنى وضعناه على رمث الحدي | Both full recordings and narrow Cohere recover «على رمس»; the wider result is less clear over the noun. Retain the meaningful performed preposition against printed «إلى». |
| 72.1 | على غير شيء قلته غير أنني | Both clips exactly recover «غير شيء قلته». The word is grammatical and meaningful; retain it against printed «ذنب». |
| 73.2 | متى يك وعهد للنكيثة أشهديه | Both clips and both full transcriptions give «عهد». The 3.05-point lead supports them, although not independently decisive. Keep it and explain printed «أمر» in the card. |
| 78.2 | على الشكر والتسأل أو أنا مفتديه | Both clips recover the appeal-and-ransom phrase. Keep its transmitted wording; the shortened spellings in ASR do not justify changing the written hamza in «التسآل». |
| 84.1 | وآليت لا ينفك كشحي بطانة | Both clips preserve the opening «وآليت». Retain that performed conjunction rather than Tabrizi's main «فآليت». |
| 88.2 | بوادي ها أمشي بغضب مجرد | Both clipped and full transcriptions give «بواديها»; the independent trace has /b a w a d i.../. It leads «نواديها» by 4.84 and «هواديها» by 4.16. Keep the meaningful performed form and disclose both source alternatives. |
| 90.2 | ألا تستترى أن قد أتيت بمؤيدي | The narrow clip and full transcriptions preserve the reproach. The fit favours «مؤيد» without the doubled ya by 5.27; keep the noun for a grave deed, not the passive participle meaning supported. |
| 91.1 | وقال ألا ماذا ترون لشارب | Both clips preserve «لشارب». Retain the meaningful performed preposition against printed «بشارب». |
| 91.2 | شديد عليكم بغيه متعمده | Both clips and both continuous results give «عليكم». The score marginally favours «علينا» by 0.83, which is not decisive. Follow the independent transcriptions and disclose the printed first-person plural in the paired note. |
| 92.2 | وإلا تكف قاصي البرك يزدده | Both clips preserve «تكفوا»; it is a valid verb of restraint. Retain it against Tabrizi's «تردوا», and preserve the separate interpretive uncertainty over who benefits from the camel. |
| 98.2 | وصبري وإقدامي عليهم ومحتدي | Both clips exactly recover «وصبري وإقدامي عليهم ومحتدي». Preserve this performed arrangement and its qualities instead of imposing either printed list. |

### Equal-word fit comparisons

Higher scores fit the selected word window better. These are candidate comparisons, not probabilities. The input windows, every candidate and the independent phone traces are saved locally. No missing-word decision was made by comparing unequal token counts.

| Half | App-clock word interval (s) | Candidates and log scores |
| --- | --- | --- |
| 16.2 | 133.08–133.82 | بِمِسرَدِ -14.35; بِمِصرَدِ -14.35 |
| 18.1 | 144.30–144.84 | النَّحضُ -15.81; النَّحظُ -22.0 |
| 21.2 | 169.18–170.40 | أُمِرّا -14.28; أَمَرّا -18.59; تُمَرُّ -19.6; تَمُرُّ -22.37 |
| 23.1 | 183.80–184.58 | موجَدَةُ -15.42; مُؤجَدَةُ -17.91 |
| 25.1 | 198.78–199.38 | دُفاقٌ -13.98; دِفاقٌ -16.13 |
| 28.1 | 224.90–225.60 | صَعَّدَت -20.43; صَعَدَت -20.43 |
| 32.2 | 263.30–264.04 | يُجَرَّدِ -16.3; يُحَرَّدِ -20.86 |
| 46.1 | 375.88–376.58 | رَوِيَّةً -16.18; غَوِيَّةً -23.16 |
| 51.2 | 421.78–422.46 | أَضآرٍ -16.06; أَظآرٍ -17.54 |
| 58.1 | 476.18–476.64 | سَبقي -13.36; سَبقُ -14.68 |
| 58.2 | 480.64–481.00 | تُعلَ -16.56; تُعلى -16.56; تُعَلَّ -19.35; تَعلُ -21.09 |
| 63.2 | 521.26–521.70 | مُتنا -9.78; مِتنا -12.19 |
| 72.2 | 596.74–597.32 | نَسَدتُ -20.54; نَشَدتُ -21.53 |
| 73.2 | 605.80–606.12 | عَهدٌ -14.54; أَمرٌ -17.59 |
| 84.2 | 698.64–699.16 | لِعَضبٍ -19.63; لِعَظبٍ -21.12; لِعَذبٍ -24.7 |
| 88.2 | 731.58–732.58 | بَواديَها -11.84; هَواديَها -16.0; نَواديَها -16.68 |
| 90.2 | 750.90–751.64 | بِمُؤيِدِ -22.25; بِمُؤَيَّدِ -27.52 |
| 91.2 | 757.32–757.96 | عَلَينا -17.05; عَلَيكُم -17.88 |
| 98.1 | 814.88–815.62 | جُرأَتي -17.72; جَراءَتي -18.56 |
| 19.1 | 151.38–152.22 | كَالحَنِيِّ -21.59; كَالحِنِيِّ -24.73; كَالحُنِيِّ -25.65 |
| 94.1 | 779.12–779.52 | مِتُّ -7.29; مُتُّ -11.1 |

### Integrity and presentation

- `check-one.py` checks the exact plan, text, aligned word sequence, timeline and all 306 bilingual note spans. Every one of **208 narrow clips and 77 widened clips** matches the selected master interval byte for byte. The restored word at 58.2 is the explicit exception to audible word coverage described above, not an exception hidden by these structural checks.
- All 104 bayts have independent Arabic and English explanations, and all 208 halves have English translations. There are 306 identical paired word-note addresses. No new poet or reciter profile is required.
- The scoped content and house-style checks pass. The remaining notices are the three conventional **بن** spellings and pending batch audio publication.
- The kashida proof was examined at 390 px and 760 px with the app font. No flagged half wrapped or showed colliding or clipped marks. This is a static typesetting proof, **not a native-device playback test**.
- The complete original Cohere transcription is retained as `media/work/eXURoe_0RIc/transcript.txt`; the independent full Audar output remains under `audar/`. Frozen releases contain poem, plan, recitation, alignment, verifier report, widened outputs and audio hashes.

### Khawla and the caravan, 1–10

Al-Tabrizi explicitly restores the ordinary order «حدوج المالكية غدوة بالنواصف من دد خلايا سفين». P. 60 glosses the work of sunlight «حسّنته وبيّضته» and the biting as «لم تعضض عظماً». The howdahs are in the broad valley of Dad. Sunlight whitens the teeth while the gums remain dark. [Edition, p. 57](https://shamela.ws/book/37488/56) · [Edition, p. 59](https://shamela.ws/book/37488/58) · [Edition, p. 60](https://shamela.ws/book/37488/59)

The opening now gives the argument of 64–68 and 102. Al-Tabrizi p. 87, «ما تنقصه الأيام ينفد».

### The travelling camel, 11–38

Al-Tabrizi p. 65 says «المسرد: المخصف، وهي الإشفى» and «لا زميل هناك، وإنما أراد موضع الزميل». P. 75 has «إذا أومأت برأسها إلى الأرض ازدادت سيراً». Distinguish the imagined passenger’s place from an actual passenger. The awl fixes the two fans of hair in place in the poet’s comparison. [Edition, p. 62](https://shamela.ws/book/37488/61) · [Edition, p. 65](https://shamela.ws/book/37488/64) · [Edition, p. 68](https://shamela.ws/book/37488/67) · [Edition, p. 75](https://shamela.ws/book/37488/74)

At 21 and 33 the cards identify the words printed in both commentaries alongside the words sung here.

### The rider and his companions, 39–55

At 40 al-Tabrizi p. 75 glosses «وخاله» as «وخال نفسه». For 47 he says «إنما يريد بالبيت هنا الأشراف». At 49 he records touch and requests to sing. Distinguish the fearful companion from Tarafa and the house of standing from a building. [Edition, p. 75](https://shamela.ws/book/37488/74) · [Edition, p. 76](https://shamela.ws/book/37488/75) · [Edition, p. 79](https://shamela.ws/book/37488/78) · [Edition, p. 80](https://shamela.ws/book/37488/79)

Al-Tabrizi p. 79, «وذروة كل شيء: أعلاه», places Tarafa at the summit.

### The three pleasures and the tether, 56–68

Al-Tabrizi p. 83 and al-Zawzani p. 62 both print «كميت متى ما تعل بالماء تزبد». The former glosses «متى تمزج به». The existing recording dossier documents the apparent omission of ما and the assigned 480.50–480.54 second slot with confidence 0.000. A short card preserves the reason for the supplied conditional particle. The slot is not evidence that it was pronounced. [Edition, p. 83](https://shamela.ws/book/37488/82) · [Edition, p. 87](https://shamela.ws/book/37488/86) · [Edition, p. Zawzani, p. 62](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/66)

Al-Tabrizi p. 87 «ما تنقصه الأيام ينفد» describes the exhaustion of a finite lifetime.

### The quarrel with Malik, 69–82

Al-Tabrizi p. 89 contrasts camels taken by men of Mudar with «إبل ضلت لمعبد، فسأل طرفة ابن عمه مالكاً أن يعينه في طلبها». P. 93 records «قيل إن هذا البيت لعدي بن زيد» at 79. Both accounts of the loss lead to the same reproach. The separate attribution stays briefly attached to the proverb. [Edition, p. 88](https://shamela.ws/book/37488/87) · [Edition, p. 89](https://shamela.ws/book/37488/88) · [Edition, p. 93](https://shamela.ws/book/37488/92)

The word for a pledge is the one sung at 73. Both commentaries have «أمر».

### The sword and the camel-owner, 83–93

At 92 al-Tabrizi p. 97 gives the pronoun to Tarafa and quotes Abu al-Hasan giving it to «الشيخ». He also prefers plural «فقالوا» to singular «فقال». The owner’s protest is audible as a distinct voice. The answer leaves both possible beneficiaries open. [Edition, p. 94](https://shamela.ws/book/37488/93) · [Edition, p. 96](https://shamela.ws/book/37488/95) · [Edition, p. 97](https://shamela.ws/book/37488/96)

The addressee at 91 differs from the inclusive «علينا» printed in both commentaries.

### His own lament and the unlooked-for news, 94–104

Al-Tabrizi p. 101 glosses «تبع له بتاتاً» as «تشتر له زاداً». Al-Zawzani p. 72 explains «أعداد» as unfailing sources of water to which the souls must come. Keep the water in the image of death and give the last two verses the plain sense of a traveller arriving without arrangements. [Edition, p. 98](https://shamela.ws/book/37488/97) · [Edition, p. 101](https://shamela.ws/book/37488/100) · [Edition, p. Zawzani, p. 72](https://sites.dlib.nyu.edu/viewer/books/columbia_aco001333/76)
