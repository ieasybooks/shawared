# Writing a poem

Every poem should read as if one careful editor made the whole library. This is how that
editor works. [content-format.md](content-format.md) says where things go; this file says
what goes in them. `bun run content:check` enforces what a machine can.

## The text

**The recording decides.** The verses are what the reciter says, unless he is clearly
wrong. Otherwise editions decide nothing the audio settles, but they are where the text
comes from.

- **Editions.** Set the text from at least two scholarly sources: a critical edition of
  the diwan, or a classical commentary that quotes every bayt (al-Wahidi on al-Mutanabbi,
  for example). Put them in `media/research/<poem>/` and collate with `scripts/collate.py`.
  A website's text or a video's description can be the starting point, never the
  authority: they drop shadda after the article, run words together («مالَم») and carry
  typos. Where to look:
  - `scripts/shamela.py search '"<a rare half>"'` finds every book on shamela that quotes
    the poem, and `shamela.py <book> <page>` fetches the pages;
  - `scripts/shamela-old.py list` and `shamela-old.py <id>` read the diwans that only the
    old shamela has (they are the Abu Dhabi encyclopedia's text: one source, not an edition);
  - `scripts/archive.py find`, `grep` and `page` find a critical edition's scan on
    archive.org and fetch the pages. Read the page image, never the OCR, and cite the
    printed page.
- **Where they differ,** score each reading against the audio with `scripts/variants.py`,
  candidates of the same length. A gap of 5 or more is clear; under 2 is a coin toss, so
  listen and decide. The aligner can't hear vowel length (ـة against ـات, حَكَمَت against
  حاكَمَت), and the meter often allows both. Transcribe the half with two backends
  (`--transcriber cohere` and `audar`) on a clip cut with a wide margin, but don't take a
  long vowel from them on its own: reciters stretch short syllables in the chant, above all
  the last of a shortened foot (فَعولُ), and the transcribers then hear الرصافات for
  الرصافة. Follow a long vowel only where the same reciter doesn't stretch that spot
  elsewhere; otherwise keep the editions.
- **The scores have blind spots.** A candidate with fewer words scores better by default,
  so never test a missing word with `variants.py`: read the word's confidence in
  `align.py` and the clip transcripts instead. The aligner also writes ذ as "th" and scores
  it badly against ز or against nothing; trust the transcribers there. And a merged tanwin
  before و («وعظاً ومثل») sounds like «أو» to the transcribers.
- **Where the reciter differs from every edition,** the text still follows him if his
  word could be right: a real word that fits the meter, the grammar and the sense, even if
  no edition prints it. That word gets a note giving the editions' reading and its meaning
  («صافِيا»: the editions have جازِيا, one who repays).
- **Where he is clearly wrong,** the text follows the editions, and the word's note says
  what he says. He is clearly wrong when his word breaks the meter, takes a case or form
  the grammar doesn't allow, is no word at all (a letter or vowel slipped, or two letters
  swapped) or makes nonsense of the bayt where the editions' word fits («رَزدَقاً», a row:
  he says زَردَقاً). When in doubt, follow him. Say why in `sources.md`.
- **Abyat he repeats** stay once in the text; the timeline plays them as often as he says them (`align.py --plan`).
- **Abyat he leaves out** are not in the text. The abyat are numbered 1..N in the order of
  the poem; `abyat_in_full` is the count in the edition `sources.md` names. Any silence
  left where the editor cut them out is cut from the audio too.
- **Harakat** follow the house style (`packages/contracts/src/tashkeel.ts`); run
  `bun scripts/tashkeel.ts <poem> --fix` and clear what it says needs a look. In short:
  - every letter that is voweled shows its vowel, i'rab included, as the reciter reads it;
  - tanwin and shadda are written;
  - no sukun;
  - no vowel before the long letter that carries it: قالَ, تَقولُ, الَّذي, عَلى;
  - tanwin al-fath sits on the alif: فُنوناً, شَيئاً;
  - the article is bare (القَمَرِ) and a sun letter after it takes shadda (الشَّمسِ, اللَّهُ);
  - a word-initial alif of wasl that isn't the article shows its vowel (اِبنِ, اِرتِياحَكَ).
- **Spelling.**
  - Hamza on its modern seat.
  - هَذا, ذَلِكَ, لَكِن without a dagger alif.
  - One space between words, never two words run together.
  - No punctuation.
- **Title.**
  - A poem known by a name the books use takes that name, and only that name: لامية ابن الوردي, تائية الإلبيري, بانت سعاد.
  - Any other poem takes its first sadr, with harakat.
  - The English title is the known name in English, or a translation of that half.
- **Ids.** These are the names in English, lowercase, joined by hyphens, without ʿ or ':
  - poems use their first words or known name (`liaynayki-ma-yalqa`, `banat-suad`);
  - poets and reciters use their names (`al-mutanabbi`, `jamil-buthayna`, `osama-alwaaedh`).
- **Meter and rawiy.**
  - Scan the opening bayt and one bayt from the middle yourself.
  - Don't copy the meter from a website without scanning it.

## Sources (`sources.md`)

Every poem has a `sources.md` beside its `poem.json`. It records:

- the recording;
- what was cut from it (`media/work/<id>/audio.json`);
- the editions, with page references;
- every reading decided by ear, with its scores;
- the abyat left out;
- the commentaries the sharh draws on;
- what `scripts/verify.py` flagged and how each flag was settled.

A later correction starts there. When a note links to a saved page image, transcript or recording clip, write the path relative to the poem’s `sources.md` and check that it opens from that file after the edit is applied.

## Introduction

Write one in Arabic and one in English. Give the listener enough context to enter the poem. A simple scene may take a sentence or two. An excerpt may need a few more to explain where the recording begins or ends. Include the occasion, a turn in the poem or a reason it is remembered when that helps the reader. Attribute a reported occasion in the sentence («ذكر الواحدي أنّ…», “Al-Wahidi says that…”).

## Sharh

Every bayt has one, in Arabic and in English.

- **Arabic.**
  - Plain modern fusha, one to three sentences. One sentence can be enough for a clear bayt.
  - First what the bayt says, in plain words. Then the image or the allusion behind it. Then the turn, if it has one.
  - Third person, present tense, no «يقول الشاعر». Start with the meaning.
  - Draw on the classical commentaries. When two plausible readings change the picture, give the reading you follow and enough of the other for the reader to see the difference. Keep the full discussion in `sources.md`.
  - Don't repeat a word note word for word; the note is one tap away.
- **English.** Written for a reader without Arabic.
  - What the bayt means, then what the translation can't carry: a double meaning, wordplay, a custom, a place.
  - One to three sentences.
- **Both.**
  - No exclamations, no rhetorical questions, no ellipses.
  - Facts about a person or place go in the word note; the sharh keeps to what they mean here.

## Translation (English)

- **Shape.** A pair, one line for each half. Use one sentence only when the syntax runs across the halves.
- **Language.** Faithful, plain, present-day English: no rhyme, no "thee", no padding.
- **Images.** Keep them as they are. Explaining them is the sharh's job.
- **Length.** Short lines; a half rarely needs more than twelve words.
- **Speech.** Quoted speech takes curly quotes: “ ”.

## Word notes

- **What gets a note.**
  - Words a reader of modern Arabic wouldn't know, or would misread: rare words, and old senses of common ones.
  - Names of people, places, tribes, weapons and horses when the note helps identify them or explains why the name matters here.
  - Set phrases.
  - Choose each note for the word or phrase that needs it. A bayt can stand without word notes.
- **What doesn't.** Common words.
- **A phrase** gets one note over the phrase (`7.2.3-4`) when its meaning is the phrase's.
- **`head`.** The word as a dictionary would list it, when that differs from the verse:
  - without its attached و ف ب ك ل (بِاللِّوى → اللِّوى; وَأَودى → أَودى) and its pronoun (مَرامُها → مَرام; يَمِّمهُ → يَمِّم);
  - an imperative in its plain form (فَاقصُري → اُقصُري; وَاحتَفِل → اِحتَفِل), and no head when that is the word itself (مِل, دارِ);
  - any other verb under its past tense (بانَت → بانَ; يُفدَ → فَدى).
  - Write it with harakat, like the verse, but without the final case ending (اللِّوى, العَنبَر, ماء الشَّباب).
- **`root`.** For words derived from an Arabic root: ش ع ر. None for names and loanwords.
- **Arabic meaning.** A short gloss first, then the sense here if it's different.
- **English meaning.**
  - Names and terms start with the word romanized: «Rida': a cloak worn over the shoulders.»
  - Idioms start with a literal rendering in quotes: «“The water of youth”: its freshness and glow.»
  - Common words start with the English: «Has perished, is gone.»
  - Notes that only matter to Arabic grammar (a shortened name in a call, for example) can stay Arabic-only.

## Editing a draft

1. Read the bayt alongside its neighbours. Where a reading changes the meaning, check the passage in the edition or commentary and record the page in `sources.md`. Name a live disagreement in the explanation if it changes how the reader understands the line.
2. Ask what a reader could miss on first hearing. When shortening an English explanation, keep any wordplay or grammatical detail the translation cannot convey. Give a difficult image room. Keep a clear action brief. A word definition belongs on its word card. A comparison with another poem can stay in `sources.md` when the line makes sense on its own.
   Keep transcription scores and the spellings a recogniser guessed in `sources.md`. When the recording leaves two meanings open, give the reader those meanings on the word card.
3. If a note depends on a letter or another poem, quote the few words the reader needs in the introduction and give their meaning in the English introduction.
4. Read the Arabic explanation, the two English half-lines, the English explanation and the word cards together. Check who acts, which sense of a word each uses, and whether a possible reading has become a certainty in one language.

Al-Mutanabbi pairs «رضاك» with «رضاي», then «سرّك» with «سرّي». Repeating “pleasure” in the first English half lets readers hear the same movement that they hear in “your secret is my secret” in the second. [Al-Mutanabbi, verse 1](../content/poems/ridaka-ridaya/en.json)

In Shawqi’s fable, a short note on verse 6 catches the moment when the chick stops watching his mother and wants to be watched. The word card on verse 3 has room for the two printed readings of the twig she has chosen. [Shawqi, verses 3 and 6](../content/poems/al-qubbara-wabnuha/en.json) · [Editions](../content/poems/al-qubbara-wabnuha/sources.md)

### Reviewing poems already in the app

**Assignment.** Check the review record and give each writer this guide, a poem ID, a verse range and a separate draft. Say whether the title and introduction are included. Keep a copy of the starting files for comparison. One writer handles both languages of each assignment. For a long poem, divide it at changes of subject and pass the next writer the neighbouring verses and the English terms already in use.

Run `python3 scripts/review.py status` to count current reviews, `pending` to list outstanding verse ranges and introductions, and `pending --pages` for poet, reciter and theme pages. Each verse has a SHA-256 digest covering its Arabic text, translations, explanations and word cards in every language layer. Framing has a separate digest covering the titles, introductions, source labels, public citations and poem metadata. Each profile or theme has its own digest. Formatting a JSON file leaves its review current.

If fresh evidence changes a verse that has already been reviewed, use `python3 scripts/review.py amend DIRECTORY POEM --range FIRST LAST` to take a new copy of the current content. Check the revised text, both explanations and the affected word cards together. Keep the dated range in the record and attach the new evidence to the poem’s source notes.

If an edition’s name is misspelled in the app’s source label, add `--source-name ar "corrected label"` or its English equivalent to the amendment command. Check the label and any word cards that cite the edition against its printed title.

Use `python3 scripts/review.py packet media/work/review <poem-id>` to prepare the original and a separate bilingual draft. For a section add `--range FIRST LAST`. The opening section includes the title and introduction. Run `python3 scripts/review.py check-draft media/work/review/<poem-id>` before accepting the draft. This checks for edits outside the assignment and warns if another editor has changed the starting files.

**Arabic writing guides.** Use Arabic Writing for idiom and grammar, Arabic Spot for the sense and effect of an image, and Arabic Editing for the final read and source checks. Compose the Arabic from the verse. Read it aloud and name the speaker or actor if a pronoun could point to two people. [Arabic Writing](https://github.com/ahmeddabak/claude-arabic-writing/blob/main/skills/arabic-writing/SKILL.md) · [Arabic Spot’s poetry guide](https://github.com/cj0rm/arabic-spot/blob/main/references/POETRY.md) · [Arabic Editing](https://github.com/specailm5/arabic-editing-skill/blob/master/skills/arabic-editing-skill/SKILL.md)

**What every writer does**

1. Read the assigned verses with their Arabic explanations, English translations and explanations, word notes, and `sources.md`. Keep wording that already works. For each edit, be able to name what it helps the reader understand.
2. Apply the same editorial standards to both languages. Preserve the speaker, action, image and degree of certainty. Give a clear action little space and a difficult image or technical term as much as it needs. Use the examples above to judge the amount of detail.
3. Open the relevant edition or commentary for a change of meaning, attribution, historical detail or technical definition. Match the quoted words to the poem, especially when the same source note appears under several titles. Record the page in `sources.md`. For a claim about the performance, check the timed passage and record the cue. Identify an interpretation as such when the source leaves more than one reading open.
4. Submit the edited content in the existing file format. In a short handoff give the range covered, the reason for each group of edits, a page or recording time and a few supporting words for each substantive claim, any open question, and one passage worth keeping. Flag discoveries outside the assignment separately. An unchanged passage is a valid result.

**What the coordinator validates**

1. Compare the draft with the starting files. Check the assigned range, verse coverage, word-note addresses and the corresponding Arabic and English. Check neighbouring passages for consistent names and terminology.
2. Open the cited evidence for each change of meaning and check a sample of passages the writer kept. If a change loses a useful detail or goes beyond the source, return that passage to its writer with the reason. Recheck the correction in both languages.
3. Run the content checker and inspect the affected verses and word cards in the listening preview. On a phone, the explanation appears above all the verse’s word notes. Read it on its own, then with the notes below it. Keep the sentence that unlocks the verse in the explanation and trim any card that only repeats it.
4. Apply the accepted draft and enter its range and date in [the review record](../content/reviewed-ranges.tsv). When an accepted passage changes, review it again. Record time spent and any mistakes caught in the batch handoff so the next batch can be sized from actual work.

After accepting the current text, run `python3 scripts/review.py record poems POEM --range FIRST LAST` to record exactly those verses. Add `--include-intro` for the framing, or use that flag alone. For a page in [the page ledger](../content/reviewed-pages.tsv), run `python3 scripts/review.py record poets ID`, substituting `reciters` or `themes` as appropriate. Commit the updated [version record](../content/reviewed-versions.json) with the reviewed change. The dated ledgers retain the prior coverage when a subsequent edit makes a passage pending again.

## People

- **`poet.json`.**
  - `name`: as readers know the poet, with the harakat that help.
  - `full_name`: from al-Zirikli's *al-A'lam*.
  - `died`: hijri and CE, also from *al-A'lam*.
- **`reciter.json`.** The name, the full name if public, and the YouTube channel.
- **Bios.**
  - Poets: three to five sentences in each language. Who, where and when; what they are known for; one telling fact; how they died if it's known.
  - Reciters: one or two sentences.
  - Neutral and sourced: *al-A'lam*, the diwan's introduction, the major encyclopedias.

## English conventions

- **Romanization.**
  - Omit macrons and dots in romanization, including the metre names shown in the app (al-Tawil, al-Basit, al-Sari').
  - ʿayn and hamza are ' inside or at the end of a word (Ka'b, Rida', Marba'), and dropped at the start (Ali, Udhra).
  - `al-` is lowercase and unassimilated (al-Shabatat), and capitalized at the start of a sentence.
  - `ibn` is lowercase between names.
- **Known English forms** win: Mecca, Medina, Baghdad, Damascus, Aleppo, Byzantine, Sayf al-Dawla.
- **Dates.**
  - English: "354 AH (965 CE)".
  - Arabic: «سنة ٣٥٤هـ», with Arabic-Indic digits throughout the Arabic text.
- **Titles.** Use sentence case for a title taken from an opening line (Grant the people redress). Use title case for a named work (The Lark and Her Chick). Preserve proper names in both.
- **Spelling.** Use British English in the catalogue, interface and shop descriptions (neighbour, colour, favourite, metre).

## The steps, in order

1. **Take in the recording.** Run `bun scripts/intake.ts <link>` to get the audio, a 16 kHz copy, the silences, the loudness and a transcript in `media/work/<video>/`.
2. **Set the text.**
   - Read the transcript to see which abyat are said, in what order, and what lies around the poem.
   - Collate the editions, draft `poem.json`, then run `bun scripts/tashkeel.ts <poem> --fix`.
3. **Make the app audio.** Run `bun scripts/audio.ts <video> <poem>/<reciter> --keep …`. Keep only the poem, starting about half a second before the first word.
4. **Align.** Run `uv run scripts/align.py … app16k.wav --recitation …`.
   - Listen to the weak words.
   - If a music bed swamps the voice, align on a separated vocal track instead; the timings still match the app file.
5. **Settle the readings** with `scripts/variants.py` on the aligned times.
6. **Check every half by ear** with `python3 -I scripts/verify.py <poem>`. Explain every difference it lists in `sources.md`.
7. **Write.**
   - The poet and reciter, if they are new.
   - `ar.json` and `en.json`: the title, introduction, sharh, translation and word notes.
   - `sources.md`.
8. **Review.**
   - `bun run content:check` must be clean.
   - Listen through `bun run content:preview <poem>`.
   - A second reader checks the text against the editions and the sharh against the commentaries.
9. **Publish.** `bun run content:build`. Look at the halves its kashida report lists.
