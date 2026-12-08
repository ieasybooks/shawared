# سَلِ القَصرَ أَودى أَهلُهُ أَينَ أَهلُهُ

## Recording and extent

[Abd al-Rahman al-Humayn, al-Shankabutiyya](https://www.youtube.com/watch?v=hPnPMcJ9txw). The recording performs **all 22 bayts**, once in printed order: **44 half-line occurrences**. The scroll's numbered text also reaches 22. No internal omissions or repetitions were found.

Keep original **17.32–172.95 s**, duration **155.63 s**. The first word begins at original 17.92 s; the final rhyme tail ends at 172.31 s, leaving **0.60 / 0.64 s**. Plain **+5.2 dB** gain produces **−20.1 LUFS / −6.4 dBTP**, with no compressor, limiter, pitch correction or speed change. The signed manifest includes the per-half RMS tail audit, bounded before the following onset.

Direct playback was unavailable. Review used the continuous Cohere and Audar transcriptions, narrow Cohere on every half, Audar on every widened half, exact word windows, independent phoneme decoding, printed images and the studio scroll. These are instrumental and textual checks, not a claimed human listening pass.

## Inspected witnesses

1. Shukri Faisal, *Abu al-Atahiya: ash'aruhu wa-akhbaruhu*, Damascus University, 1965, **no. 344, pp. 336–337**. Page 336 prints 1–5; 337 prints 6–22. [336](https://archive.org/details/0017pdf_202002/page/n376/mode/1up) · [337](https://archive.org/details/0017pdf_202002/page/n377/mode/1up).
2. *Al-Anwar al-zahiya fi Diwan Abi al-Atahiya*, Catholic Press, Beirut, 1888, **pp. 234–236**, all 22 in the same order. Page 234 has 1–4, 235 has 5–20, and 236 has 21–22. [234](https://archive.org/details/in.ernet.dli.2015.361423/page/n248/mode/1up) · [235](https://archive.org/details/in.ernet.dli.2015.361423/page/n249/mode/1up) · [236](https://archive.org/details/in.ernet.dli.2015.361423/page/n250/mode/1up).
3. Abd al-Aziz al-Salman, *Majmu'at al-qasa'id al-zuhdiyyat*, **II, pp. 267–268**, quotes 18 bayts, omitting recorded 3, 4, 20 and 21. It is a shorter selection, not evidence that those four recorded bayts are additions. [267](https://shamela.ws/book/38155/852) · [268](https://shamela.ws/book/38155/853).
4. Ibn Abd al-Barr, *Al-Istidhkar*, **VIII, p. 551**, cites 1, 3, 20 and 21 as Abu al-Atahiya's verse in a discussion of references to time. His distinction between blaming time as an independent actor and taking instruction from events in time informs the note at 20. The online text has several obvious transcription errors, so it is not substituted for the scanned diwan. [Text](https://shamela.ws/book/1722/4086).

Faisal's collection uses Beirut as witness ل, so these two printed witnesses are related. Both scans were read visually. Their local `faisal.txt` and `beirut.txt`, with editorial pointing and modern orthography, were compared using `scripts/collate.py`. Beirut's main text has **مات أصله** at 5.2, **زهر الشباب** at 7.2 and **يخط** at 20.2; its margin supplies the recorded **بان وصله** and **زهو**. It also mispoints تشمير in its main line and records the accusative in its apparatus. The recitation and Faisal agree on the retained sequence. No source inspected identifies the palace or a particular occasion; the introductions do not invent one.

## Metre, rhyme and meaning

**Tawil**, rawiy **ل**, followed by pronominal h; primary purpose **zuhd**, with substantial **hikma**. The opening scans phonetically سَلِلْقَصْ / رَ أَودى أَهْ / لُهُو أَيْ / نَ أَهْلُهُو: **فعولن / مفاعيلن / فعولن / مفاعلن**. A middle check, 12.1, وَما صَحْ / حَ فَرْعُن أَصْ / لُهُدْدَهْ / رَ فاسِدُن, gives the same four feet. The phonetic spellings are for scansion only.

The palace survives its people. The sandal's slip pictures loss of standing; the cord in 3–4 moves from time's twisting and unravelling to severed social bonds. Age's تشمير means preparation, and the critic at 9 must begin with himself. The root and branch at 12 concern the foundation of conduct, without asserting that ancestry determines virtue. At 14 **مَنّ** is the noun “gift”, not مِن, “from”; at 15 the two uses of أهل contrast what befits the giver with what the recipients deserve. At 20 the editions lighten **تُخطئ** to **تُخطِ**, fitting the metre; the card gives the ordinary verb. The last bayt connects intention, speech and action.

## Readings and acoustic limits

- **1.1 أودى**: both clip recognisers write عودا/عودة, and the continuous records similarly merge the opening. Equal-window scoring favours أودى by 3.16; the independent trace has the connected sequence /q a s ɹ aː d aː ʔ h l/. It does not clearly separate every onset, so the score is supporting evidence, not a claim to resolve the consonants alone. Both printed texts and the studio text have the verb أودى governing أهلُه.
- **2.2 نعله**: full Cohere and widened Audar recover the noun, and both printed texts show it. Narrow ناله and the independent /n a l/ do not clearly recover ayn; the shorter candidate ناله scores 7.82 better. That is not a viable substitute in the sentence. The retained sandal image and the weak consonant are disclosed in both cards.
- **3.1**: the clip outputs insert و before فضت and m after جمعه. Independent /a k o l l o h o m u f a d a t/ has no separate conjunction; /dʒ a m a h o/ has no final m. Full Cohere and both editions preserve the retained text. Prolonging the final u of كلهم is not an extra word.
- **5.2 مات أو ولّى**: the printed words are repeatedly merged into ما تأول or مات أول. The independent sequence /m a t ə aʊ w a l l a/ recovers both the conjunction and following verb. The full alignment gives **أو at 32.18–32.26 s**, with low confidence 0.035, so its existence is not inferred from forced alignment alone. The unconstrained phone trace and the complete metrical phrase support retaining it; no unequal-word-count score is used.
- **7.1 تزودت** is recovered by narrow Cohere and full Cohere; independent decoding retains the final first-person syllable. **7.2 زهو** leads Beirut زهر by only 1.48, but independent /z a h uː/ has no r and narrow/full Cohere agree. The card records Beirut's main text and marginal alternative.
- **8.2 عاذلٍ لي**: independent /aɪ ð l e l l e r o b a m a/ preserves the sequence after assimilated tanwin. Narrow لربما drops the separately written لي. **9.1 عذل** has independent /w a a ð l/; عدل and عزل in the clips are dental-consonant substitutions, not alternative moral nouns.
- **13.2**: widened Audar produces an unrelated sentence. Narrow Cohere retains the complete half, and independent /w a t aː ɾ e f i h i e l aː t o k aː h u w a b ɛ ð l ə h oː/ confirms its sequence. The widened clip's PCM was checked against the master; this is decoder hallucination, not an inserted passage.
- **14.2 مَنّ** is independently decoded /m a n n o/ and leads مِنَ by 3.00. Print, studio pointing and the noun's syntax agree. **20.2 رمانا**: the shorter رمى scores 3.06 better, but narrow Cohere has رمانا and the independent trace gives /r a m a n a/. The additional syllable is retained with the printed text and metre. Both sources have a lightened ending at تخط; the independent /t o x t e/ agrees, while narrow Cohere normalises it to تخطئ.
- **21.2 ختل** leads خاتل by 3.96; independent /x a t l/ supports the noun “deception”. **22.1 إن نوى** is merged into إن والخير in both clips. Independent /m i m m a n i n n a w a l x aɪ r/ and full Cohere preserve نوى; it is not removed because of a segmentation error.

## Final verification

Release **`1edd8ac1d1600643`** matches the Arabic, manifest, word alignment and timeline. All **44 narrow** and **44 widened** clips were checked byte for byte against the app master. All **12 flagged halves** and both clip-edge observations are accounted for below.

| Half | Narrow Cohere | Widened Audar | Decision |
| --- | --- | --- | --- |
| 1.1 | سأل القصر عودا أهله أين أهله | سأل القصر عودة أهله أين أهله؟ | Both clips merge the connected opening. Retain the attested verb أودى, with the score and imperfect independent trace explained above. |
| 11.2 | يخف عليهم حيث ما كان حمله | يخف عليهم حيثما كان حمله وما صلى | حيث ما and حيثما are alternative word division in the decoder output; widened Audar agrees with the live compound. |
| 19.2 | ولكن ما غر ابن آدم جهله | ولكن ما غرب نآدم جهله أخيرا | The narrow output separates ولكنما, and widened joins ابن to the preceding verb. Both continuous text and print retain the same lexical sequence. |
| 2.2 | وزلت به عن حومة العز ناله | و زلت به عن حومة العز نعله | Widened Audar and the full record recover نعله. The ayn remains weak in the independent evidence and is explicitly qualified in both cards. |
| 20.1 | أخي أرى للدهر نبلا مصيبته | وخيأ رالي الدهر نبلا مصيبة | Widened Audar and full Cohere retain مصيبة. Narrow مصيبته adds a suffix; the following إذا onset is separate. |
| 22.1 | وحسبك ممن إن والخير قاله | وحسبك ممن إن والخير قاله وإن | Independent in nawa l-khayr and full Cohere recover نوى. Both short clips merge it into the following word; no verb is missing. |
| 3.1 | أكلهم وفضت يد الدهر جمعهم | أكلهم وفضت يد الدهر جمعهم وأفنن | Independent phones recover humu f and jamahu, without the two clip additions; full Cohere and print agree. |
| 5.2 | إذا مات أول امرء بان وصله | إذا مات أول امرؤ بان وصله خليله | The independent mat aʊ walla sequence resolves the merged مات أول. Keep the separately printed conjunction; its weak forced confidence is disclosed. |
| 6.2 | ولا داري لذات اللي من صح عقله | ولا دار للذات لمن صح عقله تزوج | The clips join the end of لذاتٍ to لمن. Both full context and the printed phrase retain the tanwin followed by l, not a new relative pronoun. |
| 8.1 | وكم من هوى اللي طالما قد ركبته | وكم من هوى اللي طالما قد ركبته ومن عباده | Tanwin before لي is assimilated and decoded as اللي. Both prints and the continuous record retain هوىً لي. |
| 8.2 | ومن عاذل لربما طال عذله | ومن عادل اللي ربما طال عدله وعذل | Independent phones retain the li before ربما; the narrow output merges it into لربما and the widened output respells the assimilated tanwin. |
| 9.1 | وعدل الفتى ما فيه فضل لغيره | وعزل الفتى ما فيه فضل لغيره إذا | Independent ð supports عذل. The clips replace that dental consonant with d or z; retain reproof, as in the repeated word at 9.2. |

**Edge observations 2.1 and 4.1:** narrow initial أو is a residual rhyme vowel and the onset of the next أكلهم, not an added conjunction. Independent widened traces begin with the previous /l o h o/ before /a k o l.../. The timeline boundaries and master PCM retain the whole previous rhyme without overlap.

Other widened observations were checked: **1.2** أقلهم for أكلهم; **4.2** مبتوء and حبلهم; **6.1** inserted يا; **7.1–2** merged syllables of تزودت and وفارقني; **9.2** عقله for عذله; **12.1** فرعون for فرعٌ at the tanwin junction; **13.1** للمرء for لامرئ and the next onset; **13.2** the unrelated hallucination described above; **17.1** على for ألا; **18.1 and 19.1** spelling changes or inserted long vowels in البلى/بخفية. The narrow clips and full performance recover the retained sequences. The low-confidence function words in 13, 15–18 have non-empty intervals and are recovered in the independent clip context; they are not silent omissions. Other widened continuations sample the next half and are not added to the text.

## Equal-window scores

All candidates in a group use the same word window, padded 0.30 s. These are model totals, not probabilities; shorter phonetic forms may have an artificial advantage.

| Half | Edited word window (s) | Candidate | Score |
| --- | --- | --- | ---: |
| 1.1 | 1.38–1.70 | أَودى | -12.22 |
| 1.1 | 1.38–1.70 | عودا | -15.38 |
| 2.2 | 13.06–13.72 | نالَهُ | -13.43 |
| 2.2 | 13.06–13.72 | نَعلُهُ | -21.25 |
| 7.2 | 46.28–46.60 | زَهوُ | -13.83 |
| 7.2 | 46.28–46.60 | زَهرُ | -15.31 |
| 14.2 | 95.24–95.60 | مَنُّ | -10.84 |
| 14.2 | 95.24–95.60 | مِنَ | -13.84 |
| 20.2 | 137.36–137.90 | رَمى | -11.60 |
| 20.2 | 137.36–137.90 | رَمانا | -14.66 |
| 20.2 | 137.36–137.90 | رَماني | -16.97 |
| 21.2 | 146.16–147.46 | خَتلُهُ | -28.30 |
| 21.2 | 146.16–147.46 | خاتِلُهُ | -32.26 |

The edition has 22 Arabic and English explanations, 44 individually translated halves and 41 paired word cards with exact spans. Audio publication is handled with the batch.

### The palace and the broken bond

Faisal, no. 344, p. 336, reads «زلّت به عن حومة العزّ نعله» at 2 and «بان وصله» at 5. His apparatus records «مات أصله», printed in the Beirut text. At 21 p. 337 has the passive «يؤمن ختله»: the heedless person feels safe from unexpected reversals. The closing English now preserves that direction. [Faisal](https://archive.org/details/0017pdf_202002/page/n376/mode/1up) · [Beirut](https://archive.org/details/in.ernet.dli.2015.361423/page/n248/mode/1up)
