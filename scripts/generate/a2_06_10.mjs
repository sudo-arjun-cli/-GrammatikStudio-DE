import { NOUNS, NOUN_BY_ID, ADJECTIVES, SUBJECTS, NAMES, CITIES } from './lexicon.mjs';
import { defArt, indefArt, demArt, inflectAdj, buildNP, persPron, reflPron, cap } from './inflect.mjs';
import { createTopicContext } from './builders.mjs';

const TYPES = ['Alltag', 'Dialog', 'Kontrast', 'Beruf & Studium', 'Reise & Freizeit'];
const pickType = (i) => TYPES[i % TYPES.length];

// ==================== A2-06: Prepositions (Präpositionen) ====================
export function buildA2_06() {
  const ctx = createTopicContext('a2-06');

  // Two-way prepositions, Temporal, Local A2, Genitiv (wegen, trotz, während), Verbs+Prep, wo(r)-/da(r)-, fixed cases
  const coreSamples = [
    ['two-way-prep', 'Kontrast', 'Das Handy liegt auf dem Schreibtisch. ↔ Ich lege das Handy auf den Schreibtisch.', 'The phone lies on the desk. / I lay the phone onto the desk.', 'auf dem / auf den', 'Wo? (liegen) → Dativ; Wohin? (legen) → Akkusativ.'],
    ['two-way-prep', 'Alltag', 'Die Schuhe stehen vor der Tür. ↔ Stell die Schuhe bitte vor die Tür!', 'The shoes are in front of the door. / Please put the shoes in front of the door!', 'vor der / vor die', 'stehen (Dat) vs. stellen (Akk).'],
    ['temporal-prep', 'Beruf & Studium', 'Seit einem Jahr arbeite ich in einem internationalen Team.', 'For one year I have been working in an international team.', 'Seit einem Jahr', 'seit + Dativ: started in the past and continues now.'],
    ['temporal-prep', 'Beruf & Studium', 'Ab nächstem Montag gelten neue Öffnungszeiten.', 'Starting next Monday, new opening hours apply.', 'Ab nächstem Montag', 'ab + Dativ (or no article): starting point in present/future.'],
    ['temporal-prep', 'Alltag', 'Wir bleiben bis nächsten Freitag in Hamburg.', 'We are staying in Hamburg until next Friday.', 'bis nächsten Freitag', 'bis (+ Akkusativ) marks the endpoint.'],
    ['temporal-prep', 'Reise & Freizeit', 'Vor einer Woche sind wir aus Wien zurückgekommen.', 'A week ago we came back from Vienna.', 'Vor einer Woche', 'vor + Dativ = "... ago" (completed past).'],
    ['temporal-prep', 'Beruf & Studium', 'Nach der Besprechung gehen wir zusammen essen.', 'After the meeting we are going to eat together.', 'Nach der Besprechung', 'nach + Dativ = after.'],
    ['temporal-prep', 'Alltag', 'In drei Tagen beginnen unsere Sommerferien.', 'In three days our summer holidays begin.', 'In drei Tagen', 'in + Dativ (future) = within / X time from now.'],
    ['temporal-prep', 'Beruf & Studium', 'Während des Unterrichts darf man nicht telefonieren.', 'During the lesson one may not make phone calls.', 'Während des Unterrichts', 'während + Genitiv = during.'],
    ['local-prep-a2', 'Alltag', 'Die Apotheke liegt direkt gegenüber dem Bahnhof.', 'The pharmacy is directly opposite the train station.', 'gegenüber dem Bahnhof', 'gegenüber takes Dativ (and can stand before or after the noun, or use gegenüber von).'],
    ['local-prep-a2', 'Reise & Freizeit', 'Das Hotel befindet sich gegenüber von der Post.', 'The hotel is located across from the post office.', 'gegenüber von der Post', 'gegenüber von + Dativ.'],
    ['local-prep-a2', 'Reise & Freizeit', 'Wir spazieren den Fluss entlang.', 'We are walking along the river.', 'den Fluss entlang', 'entlang usually stands AFTER an Akkusativ noun!'],
    ['local-prep-a2', 'Reise & Freizeit', 'Der Weg führt durch den dunklen Wald.', 'The path leads through the dark forest.', 'durch den dunklen Wald', 'durch + Akkusativ = through.'],
    ['gen-prep-intro', 'Alltag', 'Wegen des starken Regens bleiben wir heute zu Hause.', 'Because of the heavy rain we are staying at home today.', 'Wegen des starken Regens', 'Genitive prepositions (wegen, trotz, während) take des/der (+ -s/-es on m/n nouns).'],
    ['wegen', 'Beruf & Studium', 'Wegen eines wichtigen Termins muss ich früher gehen.', 'Because of an important appointment I have to leave earlier.', 'Wegen eines wichtigen Termins', 'wegen + Genitiv = because of.'],
    ['trotz', 'Reise & Freizeit', 'Trotz des schlechten Wetters sind wir gewandert.', 'Despite the bad weather we went hiking.', 'Trotz des schlechten Wetters', 'trotz + Genitiv = despite / in spite of.'],
    ['trotz', 'Beruf & Studium', 'Trotz der hohen Kosten lohnt sich der Sprachkurs.', 'Despite the high costs the language course is worth it.', 'Trotz der hohen Kosten', 'trotz + plural Genitiv (der hohen Kosten).'],
    ['waehrend-prep', 'Alltag', 'Während der Pause trinken wir gemeinsam Kaffee.', 'During the break we drink coffee together.', 'Während der Pause', 'während + feminine Genitiv (der Pause).'],
    ['waehrend-prep', 'Reise & Freizeit', 'Während des Fluges habe ich ein Buch gelesen.', 'During the flight I read a book.', 'Während des Fluges', 'während + masculine Genitiv (des Fluges).'],
    ['fixed-cases', 'Alltag', 'Ohne meinen Regenschirm gehe ich heute nicht raus.', 'Without my umbrella I am not going out today.', 'Ohne meinen Regenschirm', 'Fixed Akkusativ: durch, für, gegen, ohne, um; Fixed Dativ: aus, bei, mit, nach, seit, von, zu.'],
  ];
  coreSamples.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  // Verbs with prepositions + wo(r)- / da(r)- compounds
  const verbPrepPairs = [
    ['warten auf', 'auf', 'Ich warte auf den Zug.', 'Worauf wartest du?', 'Ich warte darauf, dass der Zug kommt.', 'waiting for'],
    ['denken an', 'an', 'Er denkt oft an seinen Urlaub.', 'Woran denkst du?', 'Er denkt oft daran.', 'thinking of'],
    ['sprechen über', 'über', 'Wir sprechen über das neue Projekt.', 'Worüber sprecht ihr?', 'Wir sprechen gerade darüber.', 'talking about'],
    ['sich freuen auf', 'auf', 'Sie freut sich auf das Konzert.', 'Worauf freut sie sich?', 'Sie freut sich sehr darauf.', 'looking forward to'],
    ['sich interessieren für', 'für', 'Lukas interessiert sich für Politik.', 'Wofür interessiert er sich?', 'Er interessiert sich sehr dafür.', 'interested in'],
    ['träumen von', 'von', 'Ich träume von einer Reise.', 'Wovon träumst du?', 'Ich träume oft davon.', 'dreaming of'],
    ['teilnehmen an', 'an', 'Er nimmt an dem Kurs teil.', 'Woran nimmt er teil?', 'Er nimmt gern daran teil.', 'participating in'],
    ['fragen nach', 'nach', 'Sie fragt nach dem Weg.', 'Wonach fragt sie?', 'Sie fragt danach.', 'asking about'],
    ['arbeiten an', 'an', 'Wir arbeiten an einer Lösung.', 'Woran arbeitet ihr?', 'Wir arbeiten intensiv daran.', 'working on'],
    ['sich erinnern an', 'an', 'Ich erinnere mich an den Abend.', 'Woran erinnerst du dich?', 'Ich erinnere mich gut daran.', 'remembering'],
    ['sich ärgern über', 'über', 'Er ärgert sich über den Fehler.', 'Worüber ärgert er sich?', 'Er ärgert sich darüber.', 'annoyed about'],
    ['bitten um', 'um', 'Ich bitte dich um Hilfe.', 'Worum bittest du mich?', 'Ich bitte dich darum.', 'asking for'],
    ['danken für', 'für', 'Wir danken für das Geschenk.', 'Wofür dankt ihr?', 'Wir danken herzlich dafür.', 'thanking for'],
    ['abhängen von', 'von', 'Das hängt vom Wetter ab.', 'Wovon hängt das ab?', 'Das hängt davon ab.', 'depending on'],
    ['helfen bei', 'bei', 'Ich helfe dir bei der Aufgabe.', 'Wobei hilfst du mir?', 'Ich helfe dir gern dabei.', 'helping with'],
    ['telefonieren mit', 'mit', 'Sie telefoniert mit ihrer Chefin.', 'Mit wem telefoniert sie?', 'Mit Personen: Mit wem (NICHT womit)!', 'phoning with'],
  ];

  verbPrepPairs.forEach(([vp, prep, baseDe, woQ, daA, en], i) => {
    const isPerson = vp === 'telefonieren mit';
    ctx.addExample({ subtopicId: 'verbs-prep-a2', type: pickType(i), de: baseDe, en: `Example (${en}): ${baseDe}`, highlight: vp.split(' ')[1], note: `Verb + preposition: ${vp}.` });
    ctx.addExample({
      subtopicId: 'wo-compounds',
      type: 'Dialog',
      de: `${woQ} — ${daA}`,
      en: `Question & answer with ${isPerson ? 'Prep + Person' : 'wo(r)- / da(r)-'} (${en}).`,
      highlight: woQ.split(' ')[0],
      note: isPerson
        ? 'NEVER use wo(r)-/da(r)- for people! For persons, use Prep + wen/wem (Mit wem? / Auf wen?).'
        : `Add -r- before vowel-starting prepositions: wo + r + ${prep} = ${woQ.split(' ')[0].toLowerCase()}.`,
      dialogPair: { speakerA: woQ, speakerB: daA, enA: `Question (${en})`, enB: `Answer (${en})` },
    });
    if (!isPerson) {
      ctx.addExample({
        subtopicId: 'da-compounds',
        type: 'Kontrast',
        de: daA,
        en: `da(r)- compound referring back to a thing/clause (${en}).`,
        highlight: daA.match(/\bda\w+\b/i)?.[0] || 'da',
        note: `da(r)- replaces "${prep} + thing/das" (or introduces a dass/zu clause).`,
        contrastPair: { otherDe: baseDe, otherEn: 'Full noun phrase instead of da(r)-', why: 'Use da(r)- for things and concepts; for people use Prep + ihn/ihm/ihr/ihnen.' },
      });
    }
  });

  // Expand examples across wegen/trotz/während, temporal, local, fixed-cases to reach 120+
  NOUNS.slice(0, 36).forEach((n, i) => {
    const mod = i % 6;
    const genNP = buildNP(n, { det: 'def', kase: 'gen' });
    const datNP = buildNP(n, { det: 'def', kase: 'dat' });
    const akkNP = buildNP(n, { det: 'def', kase: 'akk' });
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'wegen', type: pickType(i), de: `Wegen ${genNP} kommen wir heute später.`, en: `Because of the ${n.en} we are coming later today.`, highlight: `Wegen ${genNP}`, note: 'wegen + Genitiv.' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'trotz', type: pickType(i), de: `Trotz ${genNP} bleibt Lukas ruhig.`, en: `Despite the ${n.en}, Lukas stays calm.`, highlight: `Trotz ${genNP}`, note: 'trotz + Genitiv.' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'waehrend-prep', type: pickType(i), de: `Während ${genNP} sprechen wir nicht.`, en: `During the ${n.en} we do not talk.`, highlight: `Während ${genNP}`, note: 'während + Genitiv.' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'local-prep-a2', type: pickType(i), de: `Das Café liegt gegenüber ${datNP}.`, en: `The café is opposite the ${n.en}.`, highlight: `gegenüber ${datNP}`, note: 'gegenüber + Dativ.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'fixed-cases', type: pickType(i), de: `Ohne ${akkNP} funktioniert das nicht.`, en: `Without the ${n.en} this does not work.`, highlight: `Ohne ${akkNP}`, note: 'ohne always takes Akkusativ.' });
    } else {
      ctx.addExample({ subtopicId: 'temporal-prep', type: pickType(i), de: `Vor einer Stunde habe ich ${akkNP} gesehen.`, en: `An hour ago I saw the ${n.en}.`, highlight: 'Vor einer Stunde', note: 'vor + Dativ = ago.' });
    }
  });

  // ---- Exercises (105+) ----
  const mcqs = [
    ['wo-compounds', '___ wartest du? — Auf meine Freundin (Person!).', ['Auf wen', 'Worauf', 'Wem', 'Für wen'], 0, 'For PEOPLE, never use worauf! Use Preposition + wen/wem → Auf wen?'],
    ['wo-compounds', '___ wartest du? — Auf den Bus (Sache!).', ['Worauf', 'Auf wen', 'Wofür', 'Womit'], 0, 'For THINGS/concepts, use wo(r)- + preposition → Worauf?'],
    ['da-compounds', 'Er interessiert sich für Musik, aber ich interessiere mich nicht ___.', ['dafür', 'für sie', 'darauf', 'davon'], 0, 'Replace "für + thing" with dafür.'],
    ['wegen', '___ des starken Schneefalls fiel der Zug aus.', ['Wegen', 'Mit', 'Für', 'Seit'], 0, 'wegen + Genitiv = because of.'],
    ['trotz', '___ der Kälte gingen wir spazieren.', ['Trotz', 'Wegen', 'Während', 'Ohne'], 0, 'trotz + Genitiv = despite.'],
    ['waehrend-prep', '___ des Films hat niemand gesprochen.', ['Während', 'Seit', 'Nach', 'Vor'], 0, 'während + Genitiv = during.'],
    ['local-prep-a2', 'Wir spazieren ___ entlang.', ['den Fluss', 'dem Fluss', 'der Fluss', 'des Flusses'], 0, 'entlang standing after the noun takes Akkusativ: den Fluss entlang.'],
    ['local-prep-a2', 'Die Bäckerei liegt genau ___ dem Park.', ['gegenüber', 'entlang', 'durch', 'um'], 0, 'gegenüber + Dativ = opposite.'],
    ['temporal-prep', '___ zwei Wochen bin ich in Berlin angekommen. (ago)', ['Vor', 'Seit', 'In', 'Ab'], 0, 'Completed past "... ago" = vor + Dativ.'],
    ['temporal-prep', 'Ich wohne ___ zwei Jahren in Berlin. (and still do)', ['seit', 'vor', 'in', 'ab'], 0, 'Continuing from past until now = seit + Dativ.'],
    ['verbs-prep-a2', 'Wir freuen uns schon sehr ___ unseren Urlaub!', ['auf', 'über', 'an', 'für'], 0, 'Future event you look forward to = sich freuen auf.'],
    ['verbs-prep-a2', 'Danke! Ich freue mich sehr ___ dein Geschenk!', ['über', 'auf', 'an', 'von'], 0, 'Something already received/present = sich freuen über.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right preposition or compound.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['wo-compounds', '', 'denkst du gerade? (an + thing)', ['Woran'], 'wo + r + an'],
    ['wo-compounds', '', 'sprichst du? (über + thing)', ['Worüber'], 'wo + r + über'],
    ['wo-compounds', '', 'fährst du zur Arbeit? (mit + thing)', ['Womit'], 'No -r- before consonant'],
    ['wo-compounds', '', 'träumst du? (von + thing)', ['Wovon'], 'wo + von'],
    ['da-compounds', 'Kommt er heute? — Ich hoffe', '. (auf + es)', ['darauf'], 'da + r + auf'],
    ['da-compounds', 'Sie arbeitet schon lange', '. (an + es)', ['daran'], 'da + r + an'],
    ['da-compounds', 'Ich bin', 'einverstanden. (mit + es)', ['damit'], 'da + mit'],
    ['wegen', 'Wegen', 'Staus kamen wir zu spät. (der Stau — Gen.)', ['des'], 'Genitiv Maskulin'],
    ['trotz', 'Trotz', 'Regens gehen wir raus. (der Regen — Gen.)', ['des'], 'Genitiv Maskulin'],
    ['waehrend-prep', 'Während', 'Arbeit trinke ich Wasser. (die Arbeit — Gen.)', ['der'], 'Genitiv Feminin'],
    ['temporal-prep', '', 'drei Tagen fahren wir los. (3 days from now)', ['In'], 'Future point = in + Dat.'],
    ['temporal-prep', '', 'nächstem Montag arbeite ich hier. (starting from)', ['Ab'], 'Starting point = ab'],
    ['temporal-prep', 'Der Kurs dauert', '18 Uhr.', ['bis'], 'Endpoint = bis'],
    ['local-prep-a2', 'Gehen Sie immer diese Straße', '!', ['entlang'], 'Postposition after Akk.'],
    ['verbs-prep-a2', 'Nimmst du', 'dem Kurs teil?', ['an'], 'teilnehmen an + Dat.'],
    ['verbs-prep-a2', 'Das hängt', 'der Zeit ab.', ['von'], 'abhängen von + Dat.'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete with the right preposition or compound.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'wegen', en: 'Because of the bad weather we stayed at home.', tokens: ['Wegen', 'des', 'schlechten', 'Wetters', 'blieben', 'wir', 'zu', 'Hause.'], exp: 'Wegen + Genitiv in slot 1 → inversion.' },
    { sub: 'trotz', en: 'Despite the noise he slept well.', tokens: ['Trotz', 'des', 'Lärms', 'hat', 'er', 'gut', 'geschlafen.'], exp: 'Trotz des Lärms (Genitiv).' },
    { sub: 'wo-compounds', en: 'What are you all talking about?', tokens: ['Worüber', 'sprecht', 'ihr', 'gerade?'], exp: 'Worüber + Verb + Subject.' },
    { sub: 'da-compounds', en: 'I am really looking forward to it.', tokens: ['Ich', 'freue', 'mich', 'sehr', 'darauf.'], exp: 'sich freuen auf → darauf.' },
    { sub: 'local-prep-a2', en: 'The post office is opposite the bank.', tokens: ['Die', 'Post', 'liegt', 'gegenüber', 'der', 'Bank.'], exp: 'gegenüber + Dativ.' },
    { sub: 'temporal-prep', en: 'I arrived here two weeks ago.', tokens: ['Vor', 'zwei', 'Wochen', 'bin', 'ich', 'hier', 'angekommen.'], exp: 'Vor zwei Wochen = two weeks ago.' },
    { sub: 'waehrend-prep', en: 'During the break we drink tea.', tokens: ['Während', 'der', 'Pause', 'trinken', 'wir', 'Tee.'], exp: 'Während der Pause (Genitiv).' },
    { sub: 'verbs-prep-a2', en: 'Are you participating in the project?', tokens: ['Nimmst', 'du', 'an', 'dem', 'Projekt', 'teil?'], exp: 'teilnehmen an + Dativ.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'wo-compounds', err: 'Worauf wartest du? — Auf meinen Lehrer.', wrong: 'Worauf', opts: ['Auf wen', 'Wofür', 'Auf wem'], ans: 0, corr: 'Auf wen wartest du? — Auf meinen Lehrer.', exp: 'For people, always use Preposition + wen/wem, never wo(r)-.' },
    { sub: 'da-compounds', err: 'Ich freue mich auf meine Freunde und denke oft daran.', wrong: 'daran', opts: ['an sie.', 'darauf.', 'an ihnen.'], ans: 0, corr: 'Ich freue mich auf meine Freunde und denke oft an sie.', exp: 'For people (meine Freunde), use Preposition + pronoun (an sie), never daran!' },
    { sub: 'wegen', err: 'Wegen dem Sturm fahren keine Züge. (Standard Genitiv)', wrong: 'dem Sturm', opts: ['des Sturms', 'den Sturm', 'der Sturm'], ans: 0, corr: 'Wegen des Sturms fahren keine Züge.', exp: 'Standard written German requires Genitiv after wegen: des Sturms.' },
    { sub: 'temporal-prep', err: 'Ich lebe vor drei Jahren in Köln. (still living there)', wrong: 'vor', opts: ['seit', 'ab', 'bis'], ans: 0, corr: 'Ich lebe seit drei Jahren in Köln.', exp: 'Ongoing duration up to the present takes seit, not vor.' },
    { sub: 'trotz', err: 'Trotz das schlechte Wetter gehen wir raus.', wrong: 'das schlechte Wetter', opts: ['des schlechten Wetters', 'dem schlechten Wetter', 'den schlechten Wetter'], ans: 0, corr: 'Trotz des schlechten Wetters gehen wir raus.', exp: 'trotz takes Genitiv: des schlechten Wetters.' },
    { sub: 'local-prep-a2', err: 'Wir gehen dem Strand entlang.', wrong: 'dem Strand', opts: ['den Strand', 'des Strandes', 'der Strand'], ans: 0, corr: 'Wir gehen den Strand entlang.', exp: 'Postpositioned entlang takes Akkusativ: den Strand entlang.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['wo-compounds', 'Ich träume von einem Haus.', 'Ask the question using wo(r)-', ['Wovon träumst du?', 'Wovon träumen Sie?'], 'wo + von', 'Wovon träumst du?'],
    ['wo-compounds', 'Wir sprechen über die Prüfung.', 'Ask the question using wo(r)-', ['Worüber sprecht ihr?', 'Worüber sprechen Sie?'], 'wo + r + über', 'Worüber sprecht ihr?'],
    ['da-compounds', 'Ich freue mich auf die Reise.', 'Replace "auf die Reise" with da(r)-', ['Ich freue mich darauf.'], 'da + r + auf', 'Ich freue mich darauf.'],
    ['wegen', 'Es regnet stark. Wir bleiben hier.', 'Start with "Wegen des starken Regens..."', ['Wegen des starken Regens bleiben wir hier.'], 'V2 inversion', 'Wegen des starken Regens bleiben wir hier.'],
    ['trotz', 'Obwohl es kalt ist, schwimmen wir.', 'Rewrite using "Trotz der Kälte..."', ['Trotz der Kälte schwimmen wir.'], 'Trotz + Genitiv', 'Trotz der Kälte schwimmen wir.'],
    ['waehrend-prep', 'Während wir essen, lesen wir nicht.', 'Rewrite using "Während des Essens..."', ['Während des Essens lesen wir nicht.'], 'Während + Genitiv', 'Während des Essens lesen wir nicht.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 105
  const prepsList = [
    ['warten', 'auf', 'für', 'Worauf', 'Wofür', 'darauf', 'dafür', 'auf'],
    ['denken', 'an', 'über', 'Woran', 'Worüber', 'daran', 'darüber', 'an'],
    ['sprechen', 'über', 'auf', 'Worüber', 'Worauf', 'darüber', 'darauf', 'über'],
    ['sich interessieren', 'für', 'über', 'Wofür', 'Worüber', 'dafür', 'darüber', 'für'],
    ['träumen', 'von', 'über', 'Wovon', 'Worüber', 'davon', 'darüber', 'von'],
    ['teilnehmen', 'an', 'in', 'Woran', 'Worin', 'daran', 'darin', 'an'],
    ['sich ärgern', 'über', 'auf', 'Worüber', 'Worauf', 'darüber', 'darauf', 'über'],
    ['bitten', 'um', 'für', 'Worum', 'Wofür', 'darum', 'dafür', 'um'],
    ['danken', 'für', 'über', 'Wofür', 'Worüber', 'dafür', 'darüber', 'für'],
    ['fragen', 'nach', 'um', 'Wonach', 'Worum', 'danach', 'darum', 'nach'],
  ];
  prepsList.forEach(([v, pOk, pBad, woOk, woBad, daOk, daBad]) => {
    ctx.addContrast({ subtopicId: 'verbs-prep-a2', difficulty: 'basis', prompt: 'Pick the right preposition.', sentence: `Verb: ${v} ___`, pair: [pOk, pBad], answerIndex: 0, explanation: `Fixed pair: ${v} ${pOk}.` });
    ctx.addContrast({ subtopicId: 'wo-compounds', difficulty: 'sicher', prompt: 'Pick the right wo(r)- question.', sentence: `Frage mit „${v}“ (Sache): ___?`, pair: [woOk, woBad], answerIndex: 0, explanation: `${v} ${pOk} → ${woOk}?` });
    ctx.addContrast({ subtopicId: 'da-compounds', difficulty: 'sicher', prompt: 'Pick the right da(r)- compound.', sentence: `Antwort mit „${v}“ (Sache): ___!`, pair: [daOk, daBad], answerIndex: 0, explanation: `${v} ${pOk} → ${daOk}.` });
  });

  const extraContrasts = [
    ['___ spreche ich? — Mit meinem Chef. (Person!)', ['Mit wem', 'Womit'], 0, 'wo-compounds', 'People require Prep + wem/wen, never womit!'],
    ['___ schreibe ich? — Mit einem Stift. (Sache!)', ['Womit', 'Mit wem'], 0, 'wo-compounds', 'Things use womit.'],
    ['___ wartest du? — Auf meine Schwester. (Person!)', ['Auf wen', 'Worauf'], 0, 'wo-compounds', 'People require Auf wen?'],
    ['___ wartest du? — Auf die U-Bahn. (Sache!)', ['Worauf', 'Auf wen'], 0, 'wo-compounds', 'Things use Worauf?'],
    ['___ hast du dich erinnert? — An ihn. (Person!)', ['An wen', 'Woran'], 0, 'wo-compounds', 'People require An wen?'],
    ['___ des Preises kaufen wir das Ticket.', ['Trotz', 'Wegen'], 0, 'trotz', 'Unexpected contrast ("despite the price") → Trotz.'],
    ['___ des Staus nehmen wir die S-Bahn.', ['Wegen', 'Trotz'], 0, 'wegen', 'Reason ("because of the traffic jam") → Wegen.'],
    ['___ des Sommers waren wir in Spanien.', ['Während', 'Seit'], 0, 'waehrend-prep', 'During + Genitiv → Während.'],
    ['___ einem Monat lerne ich jeden Tag. (still ongoing)', ['Seit', 'Vor'], 0, 'temporal-prep', 'Ongoing from past into present = Seit.'],
    ['___ einem Monat war ich in Paris. (completed past)', ['Vor', 'Seit'], 0, 'temporal-prep', 'Past time ago = Vor.'],
    ['___ nächster Woche gilt der neue Plan.', ['Ab', 'Vor'], 0, 'temporal-prep', 'Starting from a point in time = Ab.'],
    ['___ Freitag habe ich Urlaub.', ['Bis', 'Seit'], 0, 'temporal-prep', 'Until = Bis.'],
    ['Das Museum liegt ___ dem Rathaus.', ['gegenüber', 'entlang'], 0, 'local-prep-a2', 'Opposite + Dativ = gegenüber.'],
    ['Wir laufen den Park ___.', ['entlang', 'gegenüber'], 0, 'local-prep-a2', 'Along + Akkusativ (after noun) = entlang.'],
    ['Der Zug fährt ___ den Tunnel.', ['durch', 'gegenüber'], 0, 'local-prep-a2', 'Through = durch.'],
    ['Ich stelle die Tasse ___ Tisch.', ['auf den', 'auf dem'], 0, 'two-way-prep', 'stellen (Wohin?) → Akkusativ.'],
    ['Die Tasse steht ___ Tisch.', ['auf dem', 'auf den'], 0, 'two-way-prep', 'stehen (Wo?) → Dativ.'],
    ['Wir fahren ___ Wochenende weg.', ['am', 'im'], 0, 'fixed-cases', 'am Wochenende.'],
    ['Er arbeitet ___ einer großen Firma.', ['bei', 'zu'], 0, 'fixed-cases', 'Employer/workplace = bei + Dativ.'],
    ['Sie kommt ohne ___ Tasche.', ['ihre', 'ihrer'], 0, 'fixed-cases', 'ohne + Akkusativ.'],
  ];
  extraContrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right option.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Complete A2 prepositions guide: two-way prepositions, temporal prepositions (seit, ab, bis, vor, nach, während, in), local prepositions (gegenüber, entlang, durch), Genitive prepositions (wegen, trotz, während), and verbs with prepositions + wo(r)-/da(r)- compounds.',
    keyRules: [
      { title: 'Genitive Prepositions: wegen, trotz, während', formula: 'wegen / trotz / während + des (m/n + -s/-es) OR der (f/pl)', explanation: 'These three express cause ("because of"), concession ("despite"), and duration ("during") with Genitiv.' },
      { title: 'wo(r)- and da(r)- Compounds (THINGS ONLY!)', formula: 'Things: wo(r)+Prep? / da(r)+Prep | People: Prep+wen/wem? / Prep+Pronoun', explanation: 'Insert -r- when the preposition starts with a vowel (worauf, darauf, woran, daran, worüber, darüber). NEVER use wo(r)-/da(r)- for people!' },
      { title: 'Temporal Prepositions: seit vs. vor vs. in vs. ab', formula: 'seit (+Dat, ongoing) | vor (+Dat, ago) | in (+Dat, future) | ab (starting from) | bis (until)', explanation: 'Distinguish ongoing duration (seit einem Jahr) from completed past (vor einem Jahr).' },
    ],
    tables: [
      {
        id: 'a2-06-compounds',
        caption: 'Verbs with Prepositions: Things vs. People',
        headers: ['Verb + Prep', 'Question (Thing)', 'Answer (Thing)', 'Question (Person)'],
        rows: [
          ['warten auf +A', 'Worauf wartest du?', 'Ich warte darauf.', 'Auf wen wartest du?'],
          ['denken an +A', 'Woran denkst du?', 'Ich denke daran.', 'An wen denkst du?'],
          ['sprechen über +A', 'Worüber sprecht ihr?', 'Wir sprechen darüber.', 'Über wen sprecht ihr?'],
          ['träumen von +D', 'Wovon träumst du?', 'Ich träume davon.', 'Von wem träumst du?'],
          ['telefonieren mit +D', '—', '—', 'Mit wem telefonierst du?'],
        ],
      },
      {
        id: 'a2-06-gen',
        caption: 'Genitive & Temporal Prepositions',
        headers: ['Preposition', 'Case', 'Meaning', 'Example'],
        rows: [
          ['wegen', 'Genitiv', 'because of', 'wegen des Regens'],
          ['trotz', 'Genitiv', 'despite', 'trotz der Kälte'],
          ['während', 'Genitiv', 'during', 'während des Kurses'],
          ['gegenüber (von)', 'Dativ', 'opposite', 'gegenüber dem Bahnhof'],
          ['... entlang', 'Akkusativ (post)', 'along', 'den Fluss entlang'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Worauf wartest du? — Auf meinen Bruder.', right: 'Auf wen wartest du?', why: 'wo(r)- and da(r)- ONLY refer to things, concepts, or clauses—never people!' },
      { wrong: 'Ich denke oft daran. (referring to a friend)', right: 'Ich denke oft an ihn / sie.', why: 'For people, keep the preposition and use a personal pronoun.' },
      { wrong: 'Ich wohne vor zwei Jahren hier. (still here)', right: 'Ich wohne seit zwei Jahren hier.', why: 'vor = "... ago" (finished past); seit = continuing up to now.' },
      { wrong: 'Woan / daan', right: 'woran / daran', why: 'Always insert -r- before vowel-initial prepositions (an, auf, in, über, um).' },
    ],
    subtopicDetails: {
      'two-way-prep': { explanation: 'Review of the 9 Wechselpräpositionen (Wo? + Dativ vs. Wohin? + Akkusativ).', formula: 'Wo? Dat | Wohin? Akk' },
      'temporal-prep': { explanation: 'seit (ongoing), ab (from), bis (until), vor (ago/before), nach (after), während (during), in (future).', formula: 'seit / ab / bis / vor / nach / während / in' },
      'local-prep-a2': { explanation: 'gegenüber (von) + Dativ, entlang + Akkusativ (postpositioned), durch + Akkusativ.', formula: 'gegenüber dem / den Fluss entlang' },
      'gen-prep-intro': { explanation: 'Prepositions governing the Genitiv case.', formula: 'wegen, trotz, während + Genitiv' },
      'wegen': { explanation: 'Gives a cause/reason ("because of").', formula: 'wegen des / der...' },
      'trotz': { explanation: 'Expresses concession ("despite / in spite of").', formula: 'trotz des / der...' },
      'waehrend-prep': { explanation: 'Expresses duration ("during") as a preposition.', formula: 'während des / der...' },
      'verbs-prep-a2': { explanation: 'Verb + fixed preposition + fixed case (warten auf, denken an, sprechen über).', formula: 'Verb + Prep + Case' },
      'wo-compounds': { explanation: 'wo + (r) + Prep asks about non-human objects/concepts.', formula: 'worauf, worüber, womit' },
      'da-compounds': { explanation: 'da + (r) + Prep refers back to non-human nouns or forward to dass/zu clauses.', formula: 'darauf, darüber, damit' },
      'fixed-cases': { explanation: 'Revision of pure Akkusativ and pure Dativ prepositions.', formula: 'DOGFU (Akk) / aus-bei-mit-nach-seit-von-zu (Dat)' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A2-07: Adjectives (Adjektive) ====================
export function buildA2_07() {
  const ctx = createTopicContext('a2-07');

  // Comparative, Superlative, Irregulars, als vs so...wie
  ADJECTIVES.slice(0, 18).forEach((adj, i) => {
    ctx.addExample({
      subtopicId: i < 5 ? 'irreg-comp' : 'komparativ',
      type: pickType(i),
      de: `Die neue Wohnung ist ${adj.comp} als meine alte Wohnung.`,
      en: `The new apartment is ${adj.enComp} than my old apartment.`,
      highlight: `${adj.comp} als`,
      note: `${adj.base} → ${adj.comp} → ${adj.sup}.`,
    });
    ctx.addExample({
      subtopicId: 'superlativ',
      type: pickType(i + 1),
      de: `Dieses Angebot ist ${adj.sup}.`,
      en: `This offer is the ${adj.enSup}.`,
      highlight: adj.sup,
      note: `Predicative superlative: ${adj.sup}.`,
    });
    if (i < 10) {
      ctx.addExample({
        subtopicId: 'eq-so-wie',
        type: 'Kontrast',
        de: `Mein Zimmer ist genauso ${adj.base} wie dein Zimmer.`,
        en: `My room is just as ${adj.en} as your room.`,
        highlight: `so ${adj.base} wie`,
        note: 'Equality uses "so + base adjective + wie" (never comparative!).',
        contrastPair: { otherDe: `Mein Zimmer ist ${adj.comp} als dein Zimmer.`, otherEn: 'Inequality uses comparative + als.', why: 'Equality: so + Positiv + wie | Difference: Komparativ + als.' },
      });
    }
  });

  // Adjective declension across Definite, Indefinite, Possessive, Zero-article!
  const declAdjs = [ADJECTIVES[2], ADJECTIVES[4], ADJECTIVES[0], ADJECTIVES[6], ADJECTIVES[22], ADJECTIVES[27]];
  const declNouns = [NOUN_BY_ID.tisch, NOUN_BY_ID.lampe, NOUN_BY_ID.buch, NOUN_BY_ID.freund];
  const cases = ['nom', 'akk', 'dat'];

  cases.forEach((kase, ci) => {
    declNouns.forEach((noun, ni) => {
      const isPl = ni === 3;
      const adj = declAdjs[(ci + ni) % declAdjs.length];
      const np = buildNP(noun, { det: 'def', kase, pl: isPl, adj });
      ctx.addExample({
        subtopicId: 'decl-def',
        type: pickType(ci + ni),
        de: kase === 'nom'
          ? `${cap(np)} ${isPl ? 'stehen' : 'steht'} im Zimmer.`
          : kase === 'akk'
          ? `Ich kaufe ${np}.`
          : (isPl || noun.cat === 'person' ? `Wir arbeiten mit ${np}.` : `Das liegt neben ${np}.`),
        en: `Definite article declension (${kase.toUpperCase()}, ${isPl ? 'Plural' : noun.g}): ${np}.`,
        highlight: np,
        note: `After der/die/das/den/dem, adjectives only end in -e or -en (weak declension).`,
      });
    });
  });

  cases.forEach((kase, ci) => {
    declNouns.slice(0, 3).forEach((noun, ni) => {
      const adj = declAdjs[(ci + ni + 1) % declAdjs.length];
      const npIndef = buildNP(noun, { det: 'ein', kase, adj });
      const npPoss = buildNP(noun, { det: ci % 2 === 0 ? 'mein' : 'unser', kase, adj });
      ctx.addExample({
        subtopicId: 'decl-indef',
        type: pickType(ci + ni + 2),
        de: kase === 'nom'
          ? `Hier ist ${npIndef}.`
          : kase === 'akk'
          ? `Hannah sucht ${npIndef}.`
          : `Sie sitzt neben ${npIndef}.`,
        en: `Indefinite article declension (${kase.toUpperCase()}): ${npIndef}.`,
        highlight: npIndef,
        note: `After ein/eine, Nom m/n & Akk n show the gender on the adjective (-er / -es); Nom/Akk f = -e; all Dativ/Genitiv/Pl = -en.`,
      });
      ctx.addExample({
        subtopicId: 'decl-poss',
        type: pickType(ci + ni + 3),
        de: kase === 'nom'
          ? `Das ist ${npPoss}.`
          : kase === 'akk'
          ? `Ich liebe ${npPoss}.`
          : `Wir kommen mit ${npPoss}.`,
        en: `Possessive + adjective (${kase.toUpperCase()}): ${npPoss}.`,
        highlight: npPoss,
        note: 'Possessives (mein, dein, sein, ihr, unser, euer, Ihr) follow the exact same mixed pattern as ein/kein.',
      });
    });
  });

  const zeroSamples = [
    ['Ich trinke morgens gern starken Kaffee und frischen Saft.', 'In the morning I like drinking strong coffee and fresh juice.', 'starken Kaffee / frischen Saft'],
    ['Frisches Brot und kalte Milch stehen auf dem Tisch.', 'Fresh bread and cold milk are on the table.', 'Frisches Brot / kalte Milch'],
    ['Bei gutem Wetter essen wir draußen.', 'In good weather we eat outside.', 'gutem Wetter'],
    ['Mit freundlichen Grüßen verabschiedet man sich in E-Mails.', 'With kind regards one signs off in emails.', 'freundlichen Grüßen'],
    ['Wir kaufen heute rote Äpfel und gelbe Bananen.', 'Today we are buying red apples and yellow bananas.', 'rote Äpfel / gelbe Bananen'],
    ['Kaltes Wasser schmeckt im Sommer am besten.', 'Cold water tastes best in summer.', 'Kaltes Wasser'],
  ];
  zeroSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'decl-zero', type: pickType(i), de, en, highlight: hi, note: 'Without an article, the adjective itself carries the definite-article ending (-er, -e, -es, -en, -em)!' }));

  const adjNouns = [
    ['Ich wünsche dir alles Gute zum Geburtstag!', 'I wish you all the best for your birthday!', 'alles Gute'],
    ['Gibt es etwas Neues bei dir?', 'Is there anything new with you?', 'etwas Neues'],
    ['Wir haben heute nichts Besonderes gemacht.', 'We did nothing special today.', 'nichts Besonderes'],
    ['Der Deutsche und die Deutsche sprechen über das Wetter.', 'The German man and the German woman talk about the weather.', 'Der Deutsche / die Deutsche'],
    ['Ein Bekannter von mir wohnt in Zürich.', 'An acquaintance of mine lives in Zurich.', 'Ein Bekannter'],
    ['Ich habe einen Bekannten in Wien besucht.', 'I visited an acquaintance in Vienna.', 'einen Bekannten'],
  ];
  adjNouns.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'adj-nouns', type: pickType(i), de, en, highlight: hi, note: 'Nominalized adjectives are capitalized AND still take adjective endings!' }));

  for (let i = 0; i < 30; i++) {
    const noun = NOUNS[i % 20];
    const adj = ADJECTIVES[i % ADJECTIVES.length];
    if (i % 3 === 0) {
      ctx.addExample({ subtopicId: 'comp-als', type: pickType(i), de: `${cap(buildNP(noun, { det: 'def', kase: 'nom' }))} ist ${adj.comp} als gestern.`, en: `The ${noun.en} is ${adj.enComp} than yesterday.`, highlight: `${adj.comp} als`, note: 'Comparative + als.' });
    } else if (i % 3 === 1) {
      const np = buildNP(noun, { det: 'def', kase: 'akk', adj });
      ctx.addExample({ subtopicId: 'decl-def', type: pickType(i), de: `Wir kaufen ${np}.`, en: `We are buying the ${adj.en} ${noun.en}.`, highlight: np, note: 'Akkusativ after definite article.' });
    } else {
      const np = buildNP(noun, { det: 'ein', kase: 'nom', adj });
      ctx.addExample({ subtopicId: 'decl-indef', type: pickType(i), de: `Das ist ${np}.`, en: `That is a ${adj.en} ${noun.en}.`, highlight: np, note: 'Nominativ after indefinite article.' });
    }
  }

  // ---- Exercises (105+) ----
  const mcqs = [
    ['decl-def', 'Ich kaufe den ___ Mantel. (neu)', ['neuen', 'neue', 'neuer', 'neues'], 0, 'Maskulin Akkusativ after definite article "den" → -en.'],
    ['decl-def', 'Die ___ Wohnung gefällt uns sehr. (groß)', ['große', 'großen', 'großer', 'großes'], 0, 'Feminin Nominativ after "die" → -e.'],
    ['decl-indef', 'Das ist ein ___ Film! (gut)', ['guter', 'gute', 'gutes', 'guten'], 0, 'Maskulin Nominativ after "ein" shows -er: ein guter Film.'],
    ['decl-indef', 'Das ist ein ___ Buch. (interessant)', ['interessantes', 'interessanter', 'interessante', 'interessanten'], 0, 'Neutrum Nominativ after "ein" shows -es: ein interessantes Buch.'],
    ['decl-poss', 'Sie wohnt in unserem ___ Haus. (alt)', ['alten', 'altes', 'alter', 'alte'], 0, 'Dativ after possessive "unserem" ALWAYS ends in -en.'],
    ['decl-zero', 'Ich trinke gern ___ Kaffee. (stark)', ['starken', 'starker', 'starkes', 'starke'], 0, 'Zero article Maskulin Akkusativ takes -en (like den).'],
    ['decl-zero', 'Er isst morgens ___ Brot. (frisch)', ['frisches', 'frische', 'frischer', 'frischen'], 0, 'Zero article Neutrum Akkusativ takes -es (like das).'],
    ['adj-nouns', 'Gibt es heute etwas ___? (neu)', ['Neues', 'neue', 'Neuen', 'Neuer'], 0, 'After etwas/nichts/viel/wenig, nominalized adjectives take -es and are capitalized!'],
    ['irreg-comp', 'Mein Fahrrad ist ___ als deins. (hoch — Preis)', ['höher', 'hocher', 'mehr hoch', 'am höchsten'], 0, 'hoch → höher → am höchsten.'],
    ['comp-als', 'Der ICE fährt schneller ___ ein Regionalzug.', ['als', 'wie', 'so', 'denn'], 0, 'Comparative takes als.'],
    ['eq-so-wie', 'Dieses Café ist genauso gemütlich ___ das andere.', ['wie', 'als', 'so', 'als wie'], 0, 'Equality: (genau)so ... wie.'],
    ['superlativ', 'Welcher Berg in Deutschland ist ___? (hoch)', ['am höchsten', 'am hochsten', 'höchste', 'höher'], 0, 'Predicative superlative = am höchsten.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right adjective form.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const declDrills = [
    ['decl-def', 'Der', 'Mann hilft mir. (freundlich)', ['freundliche'], 'der + m. Nom → -e'],
    ['decl-def', 'Ich sehe den', 'Mann. (freundlich)', ['freundlichen'], 'den + m. Akk → -en'],
    ['decl-def', 'Sie spricht mit dem', 'Mann. (freundlich)', ['freundlichen'], 'dem + m. Dat → -en'],
    ['decl-def', 'Das', 'Auto steht draußen. (neu)', ['neue'], 'das + n. Nom → -e'],
    ['decl-def', 'Die', 'Kinder spielen. (klein)', ['kleinen'], 'die + Pl. Nom → -en'],
    ['decl-indef', 'Ein', 'Zug fährt ab. (schnell)', ['schneller'], 'ein + m. Nom → -er'],
    ['decl-indef', 'Wir nehmen einen', 'Zug. (schnell)', ['schnellen'], 'einen + m. Akk → -en'],
    ['decl-indef', 'Eine', 'Lampe steht hier. (hell)', ['helle'], 'eine + f. Nom → -e'],
    ['decl-indef', 'Das ist ein', 'Zimmer. (dunkel)', ['dunkles'], 'dunkel drops -e- → dunkles!'],
    ['decl-indef', 'Das ist ein', 'Gebäude. (hoch)', ['hohes'], 'hoch → hoh- + -es = hohes!'],
    ['decl-poss', 'Mein', 'Bruder wohnt in Bonn. (jung)', ['junger'], 'mein + m. Nom → -er'],
    ['decl-poss', 'Ich besuche meinen', 'Bruder. (jung)', ['jungen'], 'meinen + m. Akk → -en'],
    ['decl-poss', 'Unsere', 'Freunde kommen heute. (gut — Pl.)', ['guten'], 'Possessive plural → -en'],
    ['decl-zero', 'Bei', 'Wetter bleiben wir hier. (schlecht)', ['schlechtem'], 'Dativ zero-article → -em'],
    ['decl-zero', 'Wir kaufen', 'Äpfel. (rot — Pl.)', ['rote'], 'Plural Akkusativ zero-article → -e'],
    ['adj-nouns', 'Ich wünsche dir alles', '! (gut)', ['Gute'], 'alles + -e (capitalized!)'],
    ['komparativ', 'Dieses Buch ist', 'als der Film. (gut)', ['besser'], 'gut → besser'],
    ['superlativ', 'Der Sommer ist für mich', '. (schön)', ['am schönsten'], 'am + -sten'],
  ];
  declDrills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Type the correctly declined or compared adjective.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct form: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'decl-indef', en: 'That is a really interesting book.', tokens: ['Das', 'ist', 'ein', 'sehr', 'interessantes', 'Buch.'], exp: 'ein interessantes Buch.' },
    { sub: 'decl-def', en: 'I am buying the expensive coat.', tokens: ['Ich', 'kaufe', 'den', 'teuren', 'Mantel.'], exp: 'den teuren Mantel (teuer drops -e-!).' },
    { sub: 'decl-zero', en: 'In the morning I drink hot tea.', tokens: ['Morgens', 'trinke', 'ich', 'heißen', 'Tee.'], exp: 'Zero article Mask. Akk. → heißen Tee.' },
    { sub: 'comp-als', en: 'This train is much faster than the bus.', tokens: ['Dieser', 'Zug', 'ist', 'viel', 'schneller', 'als', 'der', 'Bus.'], exp: 'viel schneller als.' },
    { sub: 'eq-so-wie', en: 'My sister is as old as my friend.', tokens: ['Meine', 'Schwester', 'ist', 'so', 'alt', 'wie', 'mein', 'Freund.'], exp: 'so alt wie.' },
    { sub: 'adj-nouns', en: 'We wish you all the best!', tokens: ['Wir', 'wünschen', 'dir', 'alles', 'Gute!'], exp: 'alles Gute (capitalized!).' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'decl-indef', err: 'Das ist ein hohe Turm.', wrong: 'hohe', opts: ['hoher', 'hoches', 'hohen'], ans: 0, corr: 'Das ist ein hoher Turm.', exp: 'der Turm (m. Nom) after ein needs -er, and hoch uses stem hoh- → hoher.' },
    { sub: 'decl-def', err: 'Ich gebe dem altes Mann das Buch.', wrong: 'altes', opts: ['alten', 'alter', 'alte'], ans: 0, corr: 'Ich gebe dem alten Mann das Buch.', exp: 'Dativ after dem ALWAYS takes -en.' },
    { sub: 'decl-zero', err: 'Wir kaufen frische Brot.', wrong: 'frische', opts: ['frisches', 'frischer', 'frischen'], ans: 0, corr: 'Wir kaufen frisches Brot.', exp: 'das Brot (Neutrum Akkusativ) without article takes -es: frisches Brot.' },
    { sub: 'adj-nouns', err: 'Es gibt nichts neues hier.', wrong: 'neues', opts: ['Neues', 'Neue', 'Neuen'], ans: 0, corr: 'Es gibt nichts Neues hier.', exp: 'Nominalized adjectives after nichts/etwas are capitalized: Neues.' },
    { sub: 'eq-so-wie', err: 'Er läuft so schneller wie ich.', wrong: 'schneller', opts: ['schnell', 'am schnellsten', 'schnellen'], ans: 0, corr: 'Er läuft so schnell wie ich.', exp: 'so ... wie always uses the base form (Positiv), not comparative.' },
    { sub: 'decl-def', err: 'Die neue Bücher liegen auf dem Tisch.', wrong: 'neue', opts: ['neuen', 'neuer', 'neues'], ans: 0, corr: 'Die neuen Bücher liegen auf dem Tisch.', exp: 'Plural after die ALWAYS takes -en: die neuen Bücher.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['decl-def', 'Das Buch ist neu.', 'Rewrite: "Ich lese das ..."', ['Ich lese das neue Buch.'], 'das + n. Akk. → -e', 'Ich lese das neue Buch.'],
    ['decl-indef', 'Der Kaffee ist heiß.', 'Rewrite: "Ich trinke einen ..."', ['Ich trinke einen heißen Kaffee.'], 'einen + m. Akk. → -en', 'Ich trinke einen heißen Kaffee.'],
    ['decl-zero', 'Der Tee ist warm.', 'Rewrite without article: "Ich trinke ..."', ['Ich trinke warmen Tee.'], 'Zero article m. Akk. → -en', 'Ich trinke warmen Tee.'],
    ['comp-als', 'Tim ist 1,80 m. Lukas ist 1,75 m.', 'Compare Tim and Lukas with groß', ['Tim ist größer als Lukas.'], 'groß → größer als', 'Tim ist größer als Lukas.'],
    ['eq-so-wie', 'Hannah ist 25. Sofia ist 25. (alt)', 'Compare with so ... wie', ['Hannah ist so alt wie Sofia.'], 'so alt wie', 'Hannah ist so alt wie Sofia.'],
    ['decl-poss', 'Meine Wohnung ist hell.', 'Rewrite: "Ich wohne in meiner ..."', ['Ich wohne in meiner hellen Wohnung.'], 'Dativ → -en', 'Ich wohne in meiner hellen Wohnung.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the phrase.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const a207Contrasts = [
    ['Der ___ Computer ist schnell.', ['neue', 'neuer'], 0, 'decl-def', 'der already shows masculine → weak -e.'],
    ['Ein ___ Computer ist teuer.', ['neuer', 'neue'], 0, 'decl-indef', 'ein has no gender marker → adjective takes -er.'],
    ['Ich kaufe den ___ Computer.', ['neuen', 'neue'], 0, 'decl-def', 'Maskulin Akkusativ → -en.'],
    ['Das ___ Zimmer ist ruhig.', ['kleine', 'kleines'], 0, 'decl-def', 'das already shows neuter → weak -e.'],
    ['Ein ___ Zimmer ist gemütlich.', ['kleines', 'kleine'], 0, 'decl-indef', 'ein does not mark neuter → adjective takes -es.'],
    ['Wir helfen den ___ Leuten.', ['freundlichen', 'freundliche'], 0, 'decl-def', 'Dativ plural → -en.'],
    ['Ich trinke gern ___ Wasser.', ['kaltes', 'kalte'], 0, 'decl-zero', 'das Wasser without article → -es.'],
    ['Ich mag ___ Milch.', ['frische', 'frisches'], 0, 'decl-zero', 'die Milch without article → -e.'],
    ['Wir haben ___ Freunde in Wien.', ['gute', 'guten'], 0, 'decl-zero', 'Plural Akkusativ without article → -e.'],
    ['Wir haben keine ___ Ideen mehr.', ['neuen', 'neue'], 0, 'decl-indef', 'Plural after keine/meine → -en.'],
    ['Er trinkt ___ Tee als Kaffee.', ['lieber', 'mehr gern'], 0, 'irreg-comp', 'gern → lieber.'],
    ['Dieser Weg ist ___ als der andere.', ['kürzer', 'kurzer'], 0, 'komparativ', 'kurz → kürzer.'],
    ['Der Tisch ist so breit ___ der Schrank.', ['wie', 'als'], 0, 'eq-so-wie', 'Equality = so ... wie.'],
    ['Der Tisch ist breiter ___ der Schrank.', ['als', 'wie'], 0, 'comp-als', 'Difference = ...-er als.'],
    ['Ich kenne einen ___ aus München.', ['Bekannten', 'Bekannter'], 0, 'adj-nouns', 'einen + m. Akk → -en (capitalized).'],
    ['Dort steht ein ___ von mir.', ['Bekannter', 'Bekannten'], 0, 'adj-nouns', 'ein + m. Nom → -er (capitalized).'],
    ['Wir wünschen Ihnen viel ___!', ['Gutes', 'gutes'], 0, 'adj-nouns', 'Nominalized after viel → capitalized Gutes.'],
    ['Die ___ Straße ist gesperrt. (lang)', ['lange', 'langen'], 0, 'decl-def', 'die + f. Nom → -e.'],
    ['Wir wohnen in einer ___ Stadt. (groß)', ['großen', 'große'], 0, 'decl-indef', 'Dativ after einer → -en.'],
    ['Er hat ein ___ Herz. (gut)', ['gutes', 'gute'], 0, 'decl-indef', 'ein + n. Akk → -es.'],
  ];
  a207Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Select the right adjective ending.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  NOUNS.slice(0, 28).forEach((n, i) => {
    const adj = ADJECTIVES[i % 10];
    const kase = i % 3 === 0 ? 'nom' : i % 3 === 1 ? 'akk' : 'dat';
    const det = i % 2 === 0 ? 'def' : 'ein';
    const rightAdj = inflectAdj(adj, det === 'def' ? 'def' : 'indef', n.g, kase, false);
    const wrongAdj = rightAdj.endsWith('en') ? (adj.attrStem || adj.base) + 'e' : (adj.attrStem || adj.base) + 'en';
    const art = det === 'def' ? defArt(n.g, kase) : indefArt(n.g, kase, 'ein');
    ctx.addContrast({
      subtopicId: det === 'def' ? 'decl-def' : 'decl-indef',
      difficulty: 'sicher',
      prompt: 'Choose the correct adjective ending.',
      sentence: `${kase === 'nom' ? 'Hier ist' : kase === 'akk' ? 'Ich sehe' : 'Mit'} ${art} ___ ${n.nom}.`,
      pair: [rightAdj, wrongAdj],
      answerIndex: 0,
      explanation: `${art} + ${n.nom} (${n.g}, ${kase.toUpperCase()}) requires „${rightAdj}“.`,
    });
  });

  return {
    ...ctx.meta,
    summary: 'Complete A2 adjective system: comparative & superlative (including irregulars), als vs. so ... wie, and full adjective declension after definite articles, indefinite/possessive articles, without articles, and as nominalized nouns.',
    keyRules: [
      { title: 'The Golden Rule of Adjective Declension', formula: 'Weak (after der/die/das): -e or -en | Mixed (after ein/mein/kein): -er/-e/-es in Nom/Akk, else -en | Strong (no article): mirrors der/die/das endings!', explanation: 'Inside the "Panhandle" (Nom m/f/n + Akk f/n), definite articles end in -e (except Nom/Akk pl = -en); everywhere else (all Akk m, all Dativ, all Genitiv, all Pl), use -en!' },
      { title: 'Comparative & Superlative', formula: 'so + Positiv + wie | Komparativ (-er) + als | am + Superlativ (-sten)', explanation: 'Watch umlauts (alt→älter, groß→größer) and irregulars (gut→besser→am besten, viel→mehr→am meisten, hoch→höher→am höchsten).' },
      { title: 'Adjectives Used as Nouns', formula: 'etwas / nichts / viel / alles + Capitalized Adjective + Ending (etwas Neues, alles Gute)', explanation: 'Even when capitalized as nouns (der Bekannte, ein Deutscher), these words still decline like adjectives!' },
    ],
    tables: [
      {
        id: 'a2-07-decl',
        caption: 'Adjective Endings Across All 3 Declension Patterns',
        headers: ['Case & Pattern', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
        rows: [
          ['Definite (der/die/das) — Nom', '-e (der gute)', '-e (die gute)', '-e (das gute)', '-en (die guten)'],
          ['Definite — Akk / Dat', '-en / -en', '-e / -en', '-e / -en', '-en / -en'],
          ['Indefinite/Poss. (ein/mein) — Nom', '-er (ein guter)', '-e (eine gute)', '-es (ein gutes)', '-en (meine guten)'],
          ['Indefinite/Poss. — Akk / Dat', '-en / -en', '-e / -en', '-es / -en', '-en / -en'],
          ['Zero Article (Strong) — Nom / Akk', '-er / -en', '-e / -e', '-es / -es', '-e / -e'],
          ['Zero Article (Strong) — Dat', '-em (gutem)', '-er (guter)', '-em (gutem)', '-en (guten)'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'ein gute Film / ein gut Buch', right: 'ein guter Film / ein gutes Buch', why: 'Because "ein" shows no m/n marker, the adjective MUST carry -er (m) or -es (n).' },
      { wrong: 'mit meinem neuer Kollege', right: 'mit meinem neuen Kollegen', why: 'All Dativ forms take -en on the adjective (and weak nouns add -n/-en).' },
      { wrong: 'hoch → ein hoche Turm / teuer → ein teueres Auto', right: 'ein hoher Turm / ein teures Auto', why: 'hoch drops the -c- before endings (hohe); teuer/dunkel drop the internal -e- (teure, dunkle).' },
      { wrong: 'etwas gutes / alles gute', right: 'etwas Gutes / alles Gute', why: 'Nominalized adjectives are always capitalized.' },
    ],
    subtopicDetails: {
      'komparativ': { explanation: 'Add -er (plus Umlaut on many monosyllabic a/o/u adjectives).', formula: 'Adjektiv + -er (+ als)' },
      'superlativ': { explanation: 'am ...-sten (or -esten after d/t/s/ß/z).', formula: 'am ...-(e)sten' },
      'irreg-comp': { explanation: 'gut/besser/am besten, viel/mehr/am meisten, gern/lieber/am liebsten, hoch/höher, nah/näher.', formula: 'Irregular stems' },
      'comp-als': { explanation: 'Always use als after a comparative.', formula: '-er + als' },
      'eq-so-wie': { explanation: 'Equality uses base adjective between so ... wie.', formula: '(genau)so + Base + wie' },
      'decl-def': { explanation: 'Weak endings (-e or -en) after der/die/das/dieser/welcher.', formula: '-e (Nom sg, Akk f/n) | -en (rest)' },
      'decl-indef': { explanation: 'Mixed endings after ein/kein; adjective supplies missing m/n markers.', formula: '-er/-e/-es (Nom) | -en (Dat/m.Akk)' },
      'decl-poss': { explanation: 'mein/dein/sein/ihr/unser/euer/Ihr use the exact same endings as ein/kein.', formula: 'Same as ein/kein' },
      'decl-zero': { explanation: 'Strong endings mirror der/die/das when no article precedes the noun.', formula: '-er/-e/-es / -en / -em' },
      'adj-nouns': { explanation: 'Capitalized adjectives denoting people or abstract things (etwas Neues, ein Bekannter).', formula: 'Capitalized + Adj. Ending' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A2-08: Pronouns (Pronomen) ====================
export function buildA2_08() {
  const ctx = createTopicContext('a2-08');

  const relSamples = [
    ['Das ist der Kollege, der mir gestern geholfen hat.', 'That is the colleague who helped me yesterday.', 'der ... geholfen hat', 'Maskulin Nominativ relative pronoun = der (sends verb to end!).'],
    ['Das ist der Film, den ich unbedingt sehen möchte.', 'That is the movie that I definitely want to see.', 'den ... sehen möchte', 'Maskulin Akkusativ relative pronoun = den!'],
    ['Dort wohnt die Ärztin, der wir sehr vertrauen.', 'Over there lives the doctor whom we trust a lot.', 'der ... vertrauen', 'Feminin Dativ (vertrauen + Dativ) relative pronoun = der!'],
    ['Hier ist das Buch, das ich dir geliehen habe.', 'Here is the book that I lent you.', 'das ... geliehen habe', 'Neutrum Akkusativ relative pronoun = das.'],
    ['Das sind die Freunde, mit denen wir nach Wien fahren.', 'Those are the friends with whom we are going to Vienna.', 'mit denen', 'Plural Dativ relative pronoun is DENEN (not den!).'],
    ['Kennst du den Mann, mit dem Hannah spricht?', 'Do you know the man with whom Hannah is speaking?', 'mit dem', 'Preposition + Dativ Maskulin relative pronoun = mit dem.'],
    ['Die Stadt, in der ich wohne, ist sehr grün.', 'The city in which I live is very green.', 'in der', 'wo + die Stadt → in der (Dativ).'],
    ['Das Problem, über das wir sprechen, ist nicht neu.', 'The problem about which we are talking is not new.', 'über das', 'sprechen über + Akkusativ (das Problem) → über das.'],
  ];
  relSamples.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'rel-pron', type: pickType(i), de, en, highlight: hi, note }));

  const indefSamples = [
    ['Ist heute jemand im Büro? — Nein, leider ist niemand da.', 'Is anyone in the office today? — No, unfortunately nobody is here.', 'jemand / niemand', 'jemand (someone) and niemand (no one) take singular verbs.'],
    ['Hast du jemanden am Bahnhof getroffen?', 'Did you meet anyone at the station?', 'jemanden', 'In Akkusativ/Dativ, jemand/niemand can add -en/-em (jemanden / niemandem).'],
    ['Möchtest du noch etwas trinken? — Nein danke, ich brauche nichts mehr.', 'Would you like to drink something else? — No thanks, I need nothing more.', 'etwas / nichts', 'etwas (something) ↔ nichts (nothing).'],
    ['Alle haben die Prüfung ohne Probleme bestanden.', 'Everyone passed the exam without problems.', 'Alle', 'alle takes a plural verb (alle haben / alle sind).'],
    ['Einige Studenten kommen aus Südamerika.', 'Some students come from South America.', 'Einige', 'einige = some / a few (plural).'],
    ['In der Schweiz spricht man vier Landessprachen.', 'In Switzerland people speak four national languages.', 'man', 'man is always singular.'],
    ['Niemand weiß, wann der Zug genau ankommt.', 'Nobody knows when the train arrives exactly.', 'Niemand weiß', 'niemand takes 3rd-person singular verb.'],
    ['Kann mir jemand bei diesem schweren Koffer helfen?', 'Can someone help me with this heavy suitcase?', 'jemand', 'jemand = someone.'],
  ];
  indefSamples.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'indef-pron-a2', type: i % 2 === 0 ? 'Dialog' : pickType(i), de, en, highlight: hi, note }));

  const possCases = [
    ['Ich gebe meinem Bruder mein Fahrrad.', 'I give my brother my bicycle.', 'meinem / mein', 'Dativ (meinem) + Akkusativ (mein).'],
    ['Die Wohnung meiner Eltern liegt im Zentrum.', 'My parents’ apartment is in the center.', 'meiner Eltern', 'Plural Genitiv possessive: meiner.'],
    ['Das Auto seines Chefs ist elektrisch.', 'His boss’s car is electric.', 'seines Chefs', 'Maskulin Genitiv possessive: seines.'],
    ['Wir fahren mit unseren Kollegen zur Konferenz.', 'We are going to the conference with our colleagues.', 'unseren Kollegen', 'Plural Dativ possessive: unseren.'],
    ['Habt ihr euren neuen Nachbarn schon begrüßt?', 'Have you already greeted your new neighbor?', 'euren neuen Nachbarn', 'Maskulin Akkusativ of euer → euren.'],
    ['Ich danke Ihnen für Ihre schnelle Hilfe.', 'I thank you (formal) for your quick help.', 'Ihre', 'Feminin Akkusativ formal → Ihre.'],
  ];
  possCases.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'poss-all-cases', type: pickType(i), de, en, highlight: hi, note }));

  for (let i = 0; i < 92; i++) {
    const mod = i % 6;
    const n = NOUNS[i % 24];
    const subj = SUBJECTS[i % SUBJECTS.length];
    if (mod === 0) {
      ctx.addExample({
        subtopicId: 'pers-3cases',
        type: pickType(i),
        de: `Kennst du ${buildNP(n, { det: 'def', kase: 'akk' })}? — Ja, ich sehe ${n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es'} oft.`,
        en: `Personal pronoun matching ${n.en} in Akkusativ.`,
        highlight: n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es',
        note: 'Pronoun reflects grammatical gender and case.',
      });
    } else if (mod === 1) {
      ctx.addExample({
        subtopicId: 'refl-pron-a2',
        type: pickType(i),
        de: `${cap(subj.pron)} ${subj.person === 'ich' ? 'erinnere' : subj.person === 'du' ? 'erinnerst' : subj.person === 'er' ? 'erinnert' : subj.person === 'ihr' ? 'erinnert' : 'erinnern'} ${reflPron(subj.id, 'akk')} gern an ${buildNP(n, { det: 'def', kase: 'akk' })}.`,
        en: `${cap(subj.en)} remember(s) the ${n.en} fondly.`,
        highlight: reflPron(subj.id, 'akk'),
        note: 'Reflexive pronoun in Akkusativ.',
      });
    } else if (mod === 2) {
      ctx.addExample({
        subtopicId: 'dem-pron-a2',
        type: 'Kontrast',
        de: `Gefällt dir ${defArt(n.g, 'nom')} ${n.nom}? — Nein, ${demArt(n.g, 'nom')} dort ist besser.`,
        en: `Do you like the ${n.en}? — No, that one over there is better.`,
        highlight: demArt(n.g, 'nom'),
        note: 'Demonstrative pronoun replacing the noun.',
        contrastPair: { otherDe: `Ich nehme ${demArt(n.g, 'akk')}.`, otherEn: 'Akkusativ demonstrative.', why: 'dieser/diese/dieses declines in all 4 cases.' },
      });
    } else if (mod === 3) {
      ctx.addExample({
        subtopicId: 'interrog-pron-a2',
        type: 'Dialog',
        de: `Welch${n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es'} ${n.nom} meinst du? — ${cap(demArt(n.g, 'akk'))} hier.`,
        en: `Which ${n.en} do you mean? — This one here.`,
        highlight: `Welch${n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es'}`,
        note: 'Interrogative welcher declines like the definite article.',
      });
    } else if (mod === 4) {
      const vp = ['warten auf', 'denken an', 'sprechen über', 'träumen von'][i % 4];
      const [verb, prep] = vp.split(' ');
      const wo = (['auf', 'an', 'über'].includes(prep) ? 'wor' : 'wo') + prep;
      const da = (['auf', 'an', 'über'].includes(prep) ? 'dar' : 'da') + prep;
      ctx.addExample({
        subtopicId: 'da-wo-pron',
        type: pickType(i),
        de: `${cap(wo)} ${verb === 'warten' ? 'wartet ihr' : verb === 'denken' ? 'denkt er' : verb === 'sprechen' ? 'sprechen sie' : 'träumst du'}? — ${cap(da)}!`,
        en: `Prepositional pronoun Q&A with ${wo}/${da}.`,
        highlight: `${wo} / ${da}`,
        note: 'Pronominal adverbs replace Preposition + thing.',
      });
    } else {
      ctx.addExample({
        subtopicId: 'rel-pron',
        type: pickType(i),
        de: `Das ist ${buildNP(n, { det: 'def', kase: 'nom' })}, ${n.g === 'm' ? 'den' : n.g === 'f' ? 'die' : 'das'} ich gesucht habe.`,
        en: `That is the ${n.en} that I was looking for.`,
        highlight: n.g === 'm' ? 'den' : n.g === 'f' ? 'die' : 'das',
        note: 'Relative pronoun agrees with the antecedent noun in gender/number, and takes its case from the relative clause verb.',
      });
    }
  }

  // ---- Exercises (105+) ----
  const mcqs = [
    ['rel-pron', 'Das ist der Kollege, ___ mir immer hilft.', ['der', 'den', 'dem', 'dessen'], 0, 'Subject of the relative clause ("who helps me") → Maskulin Nominativ: der.'],
    ['rel-pron', 'Das ist der Kollege, ___ ich gestern getroffen habe.', ['den', 'der', 'dem', 'ihm'], 0, 'Direct object of treffen (Akk.) → Maskulin Akkusativ: den.'],
    ['rel-pron', 'Das sind die Freunde, mit ___ wir reisen.', ['denen', 'den', 'die', 'ihnen'], 0, 'Plural Dativ relative pronoun is denen (not den!).'],
    ['indef-pron-a2', '___ hat an der Tür geklopft. Gehst du mal schauen?', ['Jemand', 'Niemand', 'Etwas', 'Man'], 0, 'Someone = Jemand.'],
    ['indef-pron-a2', '___ Studenten in unserem Kurs kommen aus Japan.', ['Einige', 'Man', 'Etwas', 'Niemand'], 0, 'Plural countable "some" = Einige.'],
    ['poss-all-cases', 'Wir fahren mit ___ neuen Auto in den Urlaub. (unser)', ['unserem', 'unseren', 'unserer', 'unseres'], 0, 'mit + Dativ Neutrum (das Auto) → unserem.'],
    ['poss-all-cases', 'Das ist das Büro ___ Chefin. (mein)', ['meiner', 'meines', 'meine', 'meinem'], 0, 'Genitiv Feminin → meiner Chefin.'],
    ['refl-pron-a2', 'Ich habe ___ ein neues Wörterbuch gekauft.', ['mir', 'mich', 'sich', 'mein'], 0, 'Direct object (ein Wörterbuch) present → Dativ reflexive mir.'],
    ['da-wo-pron', '___ interessiert sich dein Bruder? — Für Musik.', ['Wofür', 'Für wen', 'Dafür', 'Worüber'], 0, 'sich interessieren für (thing) → Wofür?'],
    ['interrog-pron-a2', 'Mit ___ fährst du nach Köln? — Mit meiner Schwester.', ['wem', 'wen', 'womit', 'welcher'], 0, 'mit + Dativ Person → Mit wem?'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the correct pronoun.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['rel-pron', 'Die Frau,', 'dort sitzt, ist meine Chefin.', ['die'], 'f. Nom'],
    ['rel-pron', 'Die Frau, mit', 'ich spreche, heißt Frau Weber.', ['der'], 'mit + f. Dativ'],
    ['rel-pron', 'Das Hotel, in', 'wir wohnen, ist zentral.', ['dem'], 'in + n. Dativ'],
    ['rel-pron', 'Der Zug,', 'ich nehme, fährt um 8 Uhr.', ['den'], 'm. Akkusativ'],
    ['indef-pron-a2', 'Hier ist leider', ', der mir helfen kann. (no one)', ['niemand'], 'niemand'],
    ['indef-pron-a2', 'Ich habe heute', 'zu essen dabei. (nothing)', ['nichts'], 'nichts'],
    ['indef-pron-a2', 'Möchtest du', 'Obst? (some / something)', ['etwas'], 'etwas'],
    ['indef-pron-a2', '', 'Teilnehmer waren sehr zufrieden. (all)', ['Alle'], 'Plural alle'],
    ['poss-all-cases', 'Er schenkt', 'Frau Blumen. (sein)', ['seiner'], 'Dativ Feminin'],
    ['poss-all-cases', 'Sie sucht', 'Schlüssel. (ihr — der)', ['ihren'], 'Akkusativ Maskulin'],
    ['poss-all-cases', 'Das Fahrrad', 'Bruders ist neu. (mein)', ['meines'], 'Genitiv Maskulin'],
    ['pers-3cases', 'Ich kenne', 'schon lange. (sie pl.)', ['sie'], 'Akkusativ sie'],
    ['pers-3cases', 'Wir danken', 'für die Hilfe. (sie pl.)', ['ihnen'], 'Dativ plural ihnen'],
    ['da-wo-pron', 'Ich freue mich sehr', '. (happy about the gift — über)', ['darüber'], 'über + thing'],
    ['interrog-pron-a2', '', 'gehört dieses Buch? (To whom)', ['Wem'], 'gehören + Dativ'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete with the right pronoun.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'rel-pron', en: 'That is the man whom I saw yesterday.', tokens: ['Das', 'ist', 'der', 'Mann,', 'den', 'ich', 'gestern', 'gesehen', 'habe.'], exp: 'Relative clause sends finite verb (habe) to the end.' },
    { sub: 'rel-pron', en: 'Here are the friends whom we are helping.', tokens: ['Hier', 'sind', 'die', 'Freunde,', 'denen', 'wir', 'helfen.'], exp: 'helfen + Dativ plural → denen.' },
    { sub: 'indef-pron-a2', en: 'Did anyone call me today?', tokens: ['Hat', 'mich', 'heute', 'jemand', 'angerufen?'], exp: 'jemand with 3rd sg. verb.' },
    { sub: 'poss-all-cases', en: 'We are going to the cinema with our friends.', tokens: ['Wir', 'gehen', 'mit', 'unseren', 'Freunden', 'ins', 'Kino.'], exp: 'mit + unseren Freunden (Dat. pl).' },
    { sub: 'da-wo-pron', en: 'What are you all dreaming about?', tokens: ['Wovon', 'träumt', 'ihr', 'denn?'], exp: 'Wovon + Verb + Subject.' },
    { sub: 'refl-pron-a2', en: 'I am buying myself a new jacket.', tokens: ['Ich', 'kaufe', 'mir', 'eine', 'neue', 'Jacke.'], exp: 'mir (Dativ) + eine neue Jacke (Akkusativ).' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'rel-pron', err: 'Das sind die Kinder, mit den wir spielen.', wrong: 'mit den', opts: ['mit denen', 'mit dem', 'mit die'], ans: 0, corr: 'Das sind die Kinder, mit denen wir spielen.', exp: 'Plural Dativ relative pronoun is denen (not den).' },
    { sub: 'rel-pron', err: 'Der Film, der ich gestern sah, war super.', wrong: 'der', opts: ['den', 'dem', 'das'], ans: 0, corr: 'Der Film, den ich gestern sah, war super.', exp: 'sehen takes Akkusativ → den.' },
    { sub: 'indef-pron-a2', err: 'Alle hat über den Witz gelacht.', wrong: 'Alle hat', opts: ['Alle haben', 'Jemand haben', 'Man haben'], ans: 0, corr: 'Alle haben über den Witz gelacht.', exp: 'alle is plural → alle haben.' },
    { sub: 'indef-pron-a2', err: 'Niemand wissen die Antwort.', wrong: 'wissen', opts: ['weiß', 'weißt', 'wisst'], ans: 0, corr: 'Niemand weiß die Antwort.', exp: 'niemand takes 3rd-person singular → weiß.' },
    { sub: 'poss-all-cases', err: 'Ich gehe mit meine Schwester ins Café.', wrong: 'meine', opts: ['meiner', 'meinen', 'meinem'], ans: 0, corr: 'Ich gehe mit meiner Schwester ins Café.', exp: 'mit + Dativ feminine → meiner Schwester.' },
    { sub: 'da-wo-pron', err: 'Womit hast du gesprochen? — Mit Tim.', wrong: 'Womit', opts: ['Mit wem', 'Mit wen', 'Wovon'], ans: 0, corr: 'Mit wem hast du gesprochen? — Mit Tim.', exp: 'Use Mit wem? for people!' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['rel-pron', 'Das ist mein Freund. Er wohnt in Berlin.', 'Combine using a relative clause', ['Das ist mein Freund, der in Berlin wohnt.'], 'der ... wohnt', 'Das ist mein Freund, der in Berlin wohnt.'],
    ['rel-pron', 'Hier ist das Buch. Ich habe es gekauft.', 'Combine using a relative clause', ['Hier ist das Buch, das ich gekauft habe.'], 'das ... gekauft habe', 'Hier ist das Buch, das ich gekauft habe.'],
    ['rel-pron', 'Dort steht die Frau. Ich helfe ihr.', 'Combine using a relative clause', ['Dort steht die Frau, der ich helfe.'], 'die Frau + Dativ -> der', 'Dort steht die Frau, der ich helfe.'],
    ['indef-pron-a2', 'Ich sehe eine Person im Garten.', 'Replace "eine Person" with jemand', ['Ich sehe jemanden im Garten.', 'Ich sehe jemand im Garten.'], 'jemand(en)', 'Ich sehe jemanden im Garten.'],
    ['da-wo-pron', 'Er wartet auf das Paket.', 'Replace "auf das Paket" with da(r)-', ['Er wartet darauf.'], 'darauf', 'Er wartet darauf.'],
    ['poss-all-cases', 'Ich helfe der Kollegin.', 'Replace "der" with "my" (mein)', ['Ich helfe meiner Kollegin.'], 'Dativ Feminin', 'Ich helfe meiner Kollegin.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Combine or transform.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const cList = [
    ['Der Mann, ___ dort steht, ist mein Lehrer.', ['der', 'den'], 0, 'rel-pron', 'Subject of steht → der.'],
    ['Der Mann, ___ ich frage, ist mein Lehrer.', ['den', 'der'], 0, 'rel-pron', 'Direct object of frage → den.'],
    ['Der Mann, ___ ich helfe, ist mein Nachbar.', ['dem', 'den'], 0, 'rel-pron', 'helfen + Dativ → dem.'],
    ['Die Leute, mit ___ wir arbeiten, sind nett.', ['denen', 'den'], 0, 'rel-pron', 'Plural Dativ relative pronoun = denen.'],
    ['___ weiß, wo er ist.', ['Niemand', 'Nichts'], 0, 'indef-pron-a2', 'Person ("nobody") = Niemand.'],
    ['Ich verstehe ___.', ['nichts', 'niemand'], 0, 'indef-pron-a2', 'Thing ("nothing") = nichts.'],
    ['___ waren sehr glücklich.', ['Alle', 'Man'], 0, 'indef-pron-a2', 'Plural verb "waren" → Alle.'],
    ['___ war sehr glücklich.', ['Jemand', 'Einige'], 0, 'indef-pron-a2', 'Singular verb "war" → Jemand.'],
    ['___ fährst du? — Mit dem Auto.', ['Womit', 'Mit wem'], 0, 'da-wo-pron', 'Thing (Auto) → Womit.'],
    ['Mit ___ fährst du? — Mit Lukas.', ['wem', 'womit'], 0, 'interrog-pron-a2', 'Person (Lukas) → Mit wem.'],
    ['Ich habe ___ ein neues Kleid gekauft.', ['mir', 'mich'], 0, 'refl-pron-a2', 'Second Akkusativ object → Dativ mir.'],
    ['Ich beeile ___ heute.', ['mich', 'mir'], 0, 'refl-pron-a2', 'No second object → mich.'],
    ['Wir gehen zu ___ Großeltern.', ['unseren', 'unsere'], 0, 'poss-all-cases', 'zu + Dativ plural → unseren.'],
    ['Sie liebt ___ Hund.', ['ihren', 'ihr'], 0, 'poss-all-cases', 'der Hund (Akk.) → ihren Hund.'],
    ['Welches Handy? — ___ dort!', ['Dieses', 'Dieser'], 0, 'dem-pron-a2', 'das Handy → Dieses.'],
    ['___ Mantel passt dir? (der)', ['Welcher', 'Welchen'], 0, 'interrog-pron-a2', 'Subject Nom → Welcher.'],
    ['Wir sprechen ___ über die Ferien.', ['oft darüber', 'oft über es'], 0, 'da-wo-pron', 'über + thing/concept → darüber.'],
    ['Ich danke ___ herzlich! (Sie)', ['Ihnen', 'ihnen'], 0, 'pers-3cases', 'Formal you = Ihnen (capitalized).'],
    ['Die Kinder spielen. Ich sehe ___ zu.', ['ihnen', 'sie'], 0, 'pers-3cases', 'zuschauen + Dativ → ihnen.'],
    ['Die Kinder spielen. Ich sehe ___ im Hof.', ['sie', 'ihnen'], 0, 'pers-3cases', 'sehen + Akkusativ → sie.'],
  ];
  cList.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the right pronoun.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  for (let i = 0; i < 40; i++) {
    const n = NOUNS[i % 20];
    if (i % 2 === 0) {
      ctx.addContrast({
        subtopicId: 'rel-pron',
        difficulty: 'sicher',
        prompt: 'Choose the relative pronoun.',
        sentence: `Das ist ${defArt(n.g, 'nom')} ${n.nom}, ___ mir gefällt.`,
        pair: [defArt(n.g, 'nom'), defArt(n.g, 'dat')],
        answerIndex: 0,
        explanation: `Subject of "gefällt" is the thing itself → Nominativ (${defArt(n.g, 'nom')}).`,
      });
    } else {
      ctx.addContrast({
        subtopicId: 'poss-all-cases',
        difficulty: 'basis',
        prompt: 'Choose the right possessive case form.',
        sentence: `Ich fahre mit ${indefArt(n.g, 'dat', 'mein')} ${n.nom}? Nein, mit ___.`,
        pair: [indefArt(n.g, 'dat', 'dein'), indefArt(n.g, 'akk', 'dein')],
        answerIndex: 0,
        explanation: `mit always takes Dativ → ${indefArt(n.g, 'dat', 'dein')}.`,
      });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Complete A2 pronoun mastery: personal & possessive pronouns across all 4 cases, reflexive pronouns (Akk/Dat), basic relative clauses (der/die/das/denen), indefinite pronouns (jemand, niemand, etwas, nichts, alle, einige, man), demonstratives, interrogatives, and da(r)-/wo(r)-.',
    keyRules: [
      { title: 'Basic Relative Pronouns', formula: 'Gender & Number come from the noun; Case comes from the relative clause verb!', explanation: 'Relative pronouns match der/die/das EXCEPT in Dativ plural (denen) and Genitiv (dessen/deren). Always send the relative clause verb to the end.' },
      { title: 'Indefinite Pronouns: People vs. Things & Singular vs. Plural', formula: 'jemand / niemand / man / etwas / nichts → Singular verb | alle / einige → Plural verb', explanation: 'jemand and niemand can optionally take -en (Akk) and -em (Dat).' },
      { title: 'Possessive Articles Across All Cases', formula: 'Use the exact same endings as ein/kein (-, -e, -en, -em, -er, -es)', explanation: 'Remember: unser and euer add endings, and euer drops its middle -e- (eure, euren, eurem, eurer).' },
    ],
    tables: [
      {
        id: 'a2-08-rel',
        caption: 'Relative Pronouns (Nominativ, Akkusativ, Dativ)',
        headers: ['Case', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
        rows: [
          ['Nominativ', 'der', 'die', 'das', 'die'],
          ['Akkusativ', 'den', 'die', 'das', 'die'],
          ['Dativ', 'dem', 'der', 'dem', 'denen (watch!)'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Die Freunde, mit den ich fahre, ...', right: 'Die Freunde, mit denen ich fahre, ...', why: 'Plural Dativ relative pronoun is denen (not den).' },
      { wrong: 'Alle weiß das.', right: 'Alle wissen das.', why: 'alle is plural; niemand/jemand/man are singular.' },
      { wrong: 'Der Tisch, der ich gekauft habe, ...', right: 'Der Tisch, den ich gekauft habe, ...', why: 'Case is determined inside the relative clause (kaufen + Akkusativ → den).' },
    ],
    subtopicDetails: {
      'pers-3cases': { explanation: 'Complete Nom/Akk/Dat forms for every person.', formula: 'ich/mich/mir ... sie/sie/ihnen' },
      'poss-all-cases': { explanation: 'Possessive endings across Nom, Akk, Dat, Gen.', formula: 'mein/meinen/meinem/meines' },
      'refl-pron-a2': { explanation: 'mich/mir, dich/dir, sich, uns, euch.', formula: 'Dativ if another Akk. obj. exists' },
      'rel-pron': { explanation: 'Connect nouns to descriptive subordinate clauses.', formula: 'Noun, [Rel.Pron + ... + Verb]' },
      'indef-pron-a2': { explanation: 'jemand, niemand, etwas, nichts, alle, einige, man.', formula: 'Singular vs. Plural agreement' },
      'dem-pron-a2': { explanation: 'dieser/diese/dieses and der/die/das used standalone.', formula: 'dieser, dieses, diesen...' },
      'interrog-pron-a2': { explanation: 'wer/wen/wem/wessen, was, welcher/welche/welches.', formula: 'Welchen? / Mit wem?' },
      'da-wo-pron': { explanation: 'Pronominal adverbs for non-human prepositional objects.', formula: 'da(r)+Prep / wo(r)+Prep' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A2-09: Conjunctions (Konjunktionen) ====================
export function buildA2_09() {
  const ctx = createTopicContext('a2-09');

  const pairs = [
    ['coord-rev', 'Alltag', 'Ich möchte ins Theater gehen, aber ich habe noch keine Karte.', 'I want to go to the theater, but I do not have a ticket yet.', 'aber', 'ADUSO coordinating revision: Position 0, verb stays in position 2.'],
    ['subord-conj', 'Beruf & Studium', 'Sie bereitet die Präsentation vor, obwohl sie wenig Zeit hat.', 'She is preparing the presentation although she has little time.', 'obwohl ... hat', 'Subordinating conjunction sends finite verb to the end.'],
    ['entweder-oder', 'Reise & Freizeit', 'Entweder fahren wir mit dem Zug, oder wir fliegen nach München.', 'Either we go by train, or we fly to Munich.', 'Entweder ... oder', 'Exclusive choice ("either ... or").'],
    ['entweder-oder', 'Alltag', 'Wir essen heute entweder Pizza oder indisches Curry.', 'Today we are eating either pizza or Indian curry.', 'entweder ... oder', 'Connects two nouns cleanly.'],
    ['weder-noch', 'Alltag', 'Ich trinke weder Kaffee noch schwarzen Tee.', 'I drink neither coffee nor black tea.', 'weder ... noch', 'Double negation ("neither ... nor"): NO extra nicht/kein needed!'],
    ['weder-noch', 'Beruf & Studium', 'Lukas hat weder Zeit noch Lust auf Überstunden.', 'Lukas has neither time nor desire for overtime.', 'weder ... noch', 'weder ... noch replaces nicht/kein.'],
    ['sowohl-als', 'Beruf & Studium', 'Hannah spricht sowohl Deutsch als auch Französisch fließend.', 'Hannah speaks both German and French fluently.', 'sowohl ... als auch', '"both ... and" — emphasizes both items equally.'],
    ['sowohl-als', 'Reise & Freizeit', 'Das Hotel bietet sowohl ein Frühstück als auch WLAN kostenlos an.', 'The hotel offers both breakfast and Wi-Fi free of charge.', 'sowohl ... als auch', 'Connects two objects cleanly.'],
    ['nicht-nur', 'Beruf & Studium', 'Er lernt nicht nur Vokabeln, sondern auch viel Grammatik.', 'He learns not only vocabulary, but also a lot of grammar.', 'nicht nur ... sondern auch', 'Builds emphasis: "not only ... but also".'],
    ['nicht-nur', 'Alltag', 'Meine Schwester kocht nicht nur gut, sondern backt auch fantastisch.', 'My sister not only cooks well, but also bakes fantastically.', 'nicht nur ... sondern auch', 'Connects two verb phrases.'],
    ['zwar-aber', 'Alltag', 'Die Wohnung ist zwar klein, aber sie liegt sehr zentral.', 'The apartment is admittedly small, but it is very central.', 'zwar ... aber', '"admittedly / it’s true that ... but" — balances a concession with a positive/contrast.'],
    ['zwar-aber', 'Reise & Freizeit', 'Der Weg war zwar lang, aber die Aussicht war wunderschön.', 'Admittedly the path was long, but the view was gorgeous.', 'zwar ... aber', 'zwar sits inside the first clause (often right after the verb).'],
    ['deshalb', 'Alltag', 'Es regnet stark, deshalb nehme ich heute einen Regenschirm mit.', 'It is raining heavily, therefore I am taking an umbrella today.', 'deshalb nehme ich', 'Conjunctional adverb (Position 1!): deshalb + VERB + Subject (Inversion!).'],
    ['deshalb', 'Beruf & Studium', 'Ich habe morgen eine Prüfung, deswegen bleibe ich heute zu Hause.', 'I have an exam tomorrow, therefore I am staying at home today.', 'deswegen bleibe ich', 'deshalb = deswegen = darum (all trigger inversion!).'],
    ['trotzdem', 'Alltag', 'Das Wetter ist schlecht, trotzdem gehen wir im Park spazieren.', 'The weather is bad; nevertheless we go walking in the park.', 'trotzdem gehen wir', 'trotzdem ("nevertheless") takes Position 1 → VERB + Subject!'],
    ['trotzdem', 'Beruf & Studium', 'Die Aufgabe war schwer, trotzdem hat sie alle Punkte bekommen.', 'The task was hard; nevertheless she got full marks.', 'trotzdem hat sie', 'Contrast with obwohl: obwohl → verb at end; trotzdem → verb right after it (Pos. 2)!'],
    ['sonst', 'Alltag', 'Beeil dich, sonst verpassen wir den letzten Bus!', 'Hurry up, otherwise we will miss the last bus!', 'sonst verpassen wir', 'sonst ("otherwise") triggers Position 1 inversion: sonst + VERB + Subject!'],
    ['sonst', 'Beruf & Studium', 'Schreib dir den Termin auf, sonst vergisst du ihn bestimmt.', 'Write the appointment down, otherwise you will surely forget it.', 'sonst vergisst du', 'Consequence/warning with sonst.'],
  ];
  pairs.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const cSamples = [
    ['deshalb', 'Ich bin müde, deshalb gehe ich ins Bett. ↔ Ich gehe ins Bett, weil ich müde bin.', 'deshalb vs. weil', 'deshalb introduces the RESULT (V2 inversion); weil introduces the CAUSE (verb at end).'],
    ['trotzdem', 'Es ist kalt, trotzdem schwimmen wir. ↔ Obwohl es kalt ist, schwimmen wir.', 'trotzdem vs. obwohl', 'trotzdem = Pos. 1 adverb (V2 inversion); obwohl = subordinating conjunction (verb at end).'],
    ['weder-noch', 'Ich mag weder Kaffee noch Tee. ↔ Ich mag sowohl Kaffee als auch Tee.', 'weder...noch vs. sowohl...als auch', 'neither...nor vs. both...and.'],
  ];
  cSamples.forEach(([sub, de, hi, note]) => ctx.addExample({
    subtopicId: sub, type: 'Kontrast', de, en: note, highlight: hi, note,
    contrastPair: { otherDe: de.split(' ↔ ')[1], otherEn: 'Alternative structure', why: note },
  }));

  const citiesA = CITIES;
  for (let i = 0; i < 95; i++) {
    const c1 = citiesA[i % citiesA.length];
    const c2 = citiesA[(i + 3) % citiesA.length];
    const name = NAMES[i % NAMES.length].name;
    const mod = i % 10;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'entweder-oder', type: pickType(i), de: `${name} fährt im Urlaub entweder nach ${c1} oder nach ${c2}.`, en: `${name} goes either to ${c1} or to ${c2}.`, highlight: 'entweder ... oder', note: 'Double conjunction: either ... or.' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'weder-noch', type: pickType(i), de: `${name} war bisher weder in ${c1} noch in ${c2}.`, en: `${name} has been neither in ${c1} nor in ${c2} so far.`, highlight: 'weder ... noch', note: 'Double negation without nicht.' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'sowohl-als', type: pickType(i), de: `Diese Bahn hält sowohl in ${c1} als auch in ${c2}.`, en: `This train stops in both ${c1} and ${c2}.`, highlight: 'sowohl ... als auch', note: 'both ... and.' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'nicht-nur', type: pickType(i), de: `${name} arbeitet nicht nur in ${c1}, sondern wohnt auch dort.`, en: `${name} not only works in ${c1}, but also lives there.`, highlight: 'nicht nur ... sondern auch', note: 'not only ... but also.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'zwar-aber', type: pickType(i), de: `${c1} ist zwar groß, aber sehr gemütlich.`, en: `${c1} is admittedly big, but very cozy.`, highlight: 'zwar ... aber', note: 'admittedly ... but.' });
    } else if (mod === 5) {
      ctx.addExample({ subtopicId: 'deshalb', type: pickType(i), de: `${name} hat eine neue Stelle in ${c1}, darum zieht ${i % 2 === 0 ? 'er' : 'sie'} um.`, en: `${name} has a new job in ${c1}, therefore he/she is moving.`, highlight: 'darum zieht', note: 'darum/deshalb/deswegen + Verb (inversion).' });
    } else if (mod === 6) {
      ctx.addExample({ subtopicId: 'trotzdem', type: pickType(i), de: `Der Weg nach ${c1} ist weit, trotzdem fährt ${name} oft dorthin.`, en: `The way to ${c1} is far; nevertheless ${name} often goes there.`, highlight: 'trotzdem fährt', note: 'trotzdem + Verb (inversion).' });
    } else if (mod === 7) {
      ctx.addExample({ subtopicId: 'sonst', type: pickType(i), de: `Wir müssen um 7 Uhr losfahren, sonst kommen wir zu spät in ${c1} an.`, en: `We must leave at 7, otherwise we arrive late in ${c1}.`, highlight: 'sonst kommen wir', note: 'sonst + Verb (inversion).' });
    } else if (mod === 8) {
      ctx.addExample({ subtopicId: 'coord-rev', type: pickType(i), de: `${name} wohnt in ${c1}, denn dort studiert ${i % 2 === 0 ? 'er' : 'sie'} Informatik.`, en: `${name} lives in ${c1}, because he/she studies CS there.`, highlight: 'denn dort studiert', note: 'denn = Position 0.' });
    } else {
      ctx.addExample({ subtopicId: 'subord-conj', type: pickType(i), de: `${name} fährt nach ${c1}, weil dort gute Freunde wohnen.`, en: `${name} goes to ${c1} because good friends live there.`, highlight: 'weil ... wohnen', note: 'weil = verb at end.' });
    }
  }

  // ---- Exercises (105+) ----
  const mcqs = [
    ['deshalb', 'Ich bin krank, ___ bleibe ich heute im Bett.', ['deshalb', 'weil', 'denn', 'obwohl'], 0, 'After the comma, the verb "bleibe" comes IMMEDIATELY (Inversion) → deshalb!'],
    ['trotzdem', 'Das Ticket war teuer, ___ haben wir es gekauft.', ['trotzdem', 'obwohl', 'weil', 'deshalb'], 0, 'Contrast + inversion (haben wir) → trotzdem.'],
    ['sonst', 'Lern fleißig, ___ bestehst du die Prüfung nicht!', ['sonst', 'deshalb', 'trotzdem', 'sondern'], 0, '"otherwise" (warning/consequence) = sonst.'],
    ['weder-noch', 'Er spricht ___ Spanisch ___ Italienisch.', ['weder ... noch', 'entweder ... oder', 'zwar ... aber', 'nicht nur ... sondern'], 0, 'neither ... nor = weder ... noch.'],
    ['entweder-oder', 'Wir gehen heute ___ ins Kino ___ ins Theater.', ['entweder ... oder', 'weder ... noch', 'sowohl ... als auch', 'zwar ... aber'], 0, 'either ... or = entweder ... oder.'],
    ['sowohl-als', 'Sie trinkt ___ Kaffee ___ Tee sehr gern.', ['sowohl ... als auch', 'weder ... noch', 'entweder ... oder', 'nicht ... sondern'], 0, 'both ... and = sowohl ... als auch.'],
    ['nicht-nur', 'Der Kurs ist ___ interessant, ___ auch sehr nützlich.', ['nicht nur ... sondern', 'zwar ... aber', 'weder ... noch', 'entweder ... oder'], 0, 'not only ... but also = nicht nur ... sondern auch.'],
    ['zwar-aber', 'Das Hotel ist ___ alt, ___ sehr sauber.', ['zwar ... aber', 'entweder ... oder', 'weder ... noch', 'deshalb ... trotzdem'], 0, 'admittedly ... but = zwar ... aber.'],
    ['subord-conj', 'Welche Konjunktion schickt das Verb ans ENDE?', ['obwohl', 'deshalb', 'trotzdem', 'denn'], 0, 'obwohl is subordinating (verb at end); deshalb/trotzdem are adverbs (V2); denn is Pos. 0.'],
    ['deshalb', 'Welche Wortstellung ist nach „deswegen“ richtig?', ['..., deswegen habe ich wenig Zeit.', '..., deswegen ich habe wenig Zeit.', '..., deswegen ich wenig Zeit habe.', '..., habe deswegen ich wenig Zeit.'], 0, 'deswegen sits in Position 1, so the verb "habe" must follow immediately in Position 2!'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right conjunction or word order.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['entweder-oder', 'Entweder nimmst du den Bus', 'du gehst zu Fuß.', ['oder'], 'entweder ... oder'],
    ['weder-noch', 'Ich habe weder Hunger', 'Durst.', ['noch'], 'weder ... noch'],
    ['sowohl-als', 'Lukas spielt sowohl Gitarre', 'auch Klavier.', ['als'], 'sowohl ... als auch'],
    ['nicht-nur', 'Sie spricht nicht nur Deutsch,', 'auch Englisch.', ['sondern'], 'nicht nur ... sondern auch'],
    ['zwar-aber', 'Das Auto ist zwar klein,', 'sehr sparsam.', ['aber'], 'zwar ... aber'],
    ['deshalb', 'Es schneit stark,', 'fahren die Busse langsam. (therefore)', ['deshalb', 'deswegen', 'darum'], 'deshalb/deswegen/darum'],
    ['trotzdem', 'Er hatte Fieber,', 'ging er zur Arbeit. (nevertheless)', ['trotzdem'], 'trotzdem'],
    ['sonst', 'Mach das Fenster zu,', 'wird es hier kalt! (otherwise)', ['sonst'], 'sonst'],
    ['coord-rev', 'Ich bleibe hier,', 'ich habe keine Lust wegzugehen. (because, V2)', ['denn'], 'Pos. 0 causal'],
    ['subord-conj', 'Ich bleibe hier,', 'ich keine Lust habe. (because, verb-end)', ['weil'], 'Subordinating causal'],
    ['weder-noch', 'Sie hat', 'einen Bruder noch eine Schwester.', ['weder'], 'weder ... noch'],
    ['sowohl-als', 'Das Zimmer ist', 'hell als auch ruhig.', ['sowohl'], 'sowohl ... als auch'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Fill in the missing part of the connector.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'deshalb', en: 'I am tired, therefore I am going home.', tokens: ['Ich', 'bin', 'müde,', 'deshalb', 'gehe', 'ich', 'nach', 'Hause.'], exp: 'deshalb (1) + gehe (2) + ich (3).' },
    { sub: 'trotzdem', en: 'It is raining; nevertheless we are going out.', tokens: ['Es', 'regnet,', 'trotzdem', 'gehen', 'wir', 'raus.'], exp: 'trotzdem (1) + gehen (2) + wir (3).' },
    { sub: 'sonst', en: 'Hurry up, otherwise we will be late.', tokens: ['Beeil', 'dich,', 'sonst', 'kommen', 'wir', 'zu', 'spät.'], exp: 'sonst (1) + kommen (2) + wir (3).' },
    { sub: 'weder-noch', en: 'He drinks neither beer nor wine.', tokens: ['Er', 'trinkt', 'weder', 'Bier', 'noch', 'Wein.'], exp: 'weder Bier noch Wein.' },
    { sub: 'sowohl-als', en: 'She speaks both German and Spanish.', tokens: ['Sie', 'spricht', 'sowohl', 'Deutsch', 'als', 'auch', 'Spanisch.'], exp: 'sowohl ... als auch.' },
    { sub: 'zwar-aber', en: 'The task is admittedly hard, but interesting.', tokens: ['Die', 'Aufgabe', 'ist', 'zwar', 'schwer,', 'aber', 'interessant.'], exp: 'zwar ... aber.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'deshalb', err: 'Ich habe Zeit, deshalb ich besuche dich.', wrong: 'ich besuche', opts: ['besuche ich', 'ich besuchen', 'besucht ich'], ans: 0, corr: 'Ich habe Zeit, deshalb besuche ich dich.', exp: 'deshalb occupies position 1 → verb "besuche" must sit in position 2.' },
    { sub: 'trotzdem', err: 'Es ist kalt, trotzdem wir gehen schwimmen.', wrong: 'wir gehen', opts: ['gehen wir', 'wir geht', 'gehst wir'], ans: 0, corr: 'Es ist kalt, trotzdem gehen wir schwimmen.', exp: 'trotzdem triggers V2 inversion: trotzdem gehen wir.' },
    { sub: 'weder-noch', err: 'Ich habe nicht weder Zeit noch Geld.', wrong: 'nicht weder', opts: ['weder', 'kein weder', 'nicht oder'], ans: 0, corr: 'Ich habe weder Zeit noch Geld.', exp: 'weder ... noch is already negative; never add nicht/kein!' },
    { sub: 'sonst', err: 'Lern die Wörter, sonst du vergisst sie.', wrong: 'du vergisst', opts: ['vergisst du', 'vergessen du', 'du vergessen'], ans: 0, corr: 'Lern die Wörter, sonst vergisst du sie.', exp: 'sonst occupies position 1 → vergisst du.' },
    { sub: 'nicht-nur', err: 'Er kocht nicht nur gut, aber auch schnell.', wrong: 'aber auch', opts: ['sondern auch', 'oder auch', 'als auch'], ans: 0, corr: 'Er kocht nicht nur gut, sondern auch schnell.', exp: 'Fixed pair: nicht nur ... sondern auch.' },
    { sub: 'sowohl-als', err: 'Wir besuchen sowohl Berlin und auch Hamburg.', wrong: 'und auch', opts: ['als auch', 'wie auch', 'noch auch'], ans: 0, corr: 'Wir besuchen sowohl Berlin als auch Hamburg.', exp: 'Fixed pair: sowohl ... als auch.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['deshalb', 'Weil ich krank bin, bleibe ich zu Hause.', 'Rewrite using "deshalb"', ['Ich bin krank, deshalb bleibe ich zu Hause.'], 'Cause, deshalb + Verb + Subject', 'Ich bin krank, deshalb bleibe ich zu Hause.'],
    ['trotzdem', 'Obwohl es teuer ist, kaufe ich es.', 'Rewrite using "trotzdem"', ['Es ist teuer, trotzdem kaufe ich es.'], 'Statement, trotzdem + Verb + Subject', 'Es ist teuer, trotzdem kaufe ich es.'],
    ['weder-noch', 'Ich trinke keinen Kaffee und keinen Tee.', 'Rewrite using "weder ... noch"', ['Ich trinke weder Kaffee noch Tee.'], 'Drop keinen!', 'Ich trinke weder Kaffee noch Tee.'],
    ['sowohl-als', 'Er spricht Deutsch und Englisch.', 'Emphasize with "sowohl ... als auch"', ['Er spricht sowohl Deutsch als auch Englisch.'], 'sowohl A als auch B', 'Er spricht sowohl Deutsch als auch Englisch.'],
    ['zwar-aber', 'Das Hotel ist klein, aber gemütlich.', 'Add "zwar"', ['Das Hotel ist zwar klein, aber gemütlich.'], 'zwar before klein', 'Das Hotel ist zwar klein, aber gemütlich.'],
    ['nicht-nur', 'Sie arbeitet viel und studiert auch.', 'Combine with "nicht nur ... sondern auch"', ['Sie arbeitet nicht nur viel, sondern studiert auch.'], 'nicht nur ... sondern ... auch', 'Sie arbeitet nicht nur viel, sondern studiert auch.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Rewrite using the target connector.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const cPairs = [
    ['Ich habe Hunger, ___ koche ich jetzt.', ['deshalb', 'weil'], 0, 'deshalb', 'Verb "koche" is right after the connector → deshalb (Inversion).'],
    ['Ich koche jetzt, ___ ich Hunger habe.', ['weil', 'deshalb'], 0, 'subord-conj', 'Verb "habe" is at the end → weil.'],
    ['Er hat wenig Zeit, ___ hilft er mir.', ['trotzdem', 'obwohl'], 0, 'trotzdem', 'Verb "hilft" comes immediately → trotzdem.'],
    ['Er hilft mir, ___ er wenig Zeit hat.', ['obwohl', 'trotzdem'], 0, 'subord-conj', 'Verb "hat" is at the end → obwohl.'],
    ['Wir müssen uns beeilen, ___ verpassen wir den Zug.', ['sonst', 'deshalb'], 0, 'sonst', '"otherwise" = sonst.'],
    ['Ich habe ___ Zeit ___ Lust.', ['weder ... noch', 'sowohl ... als auch'], 0, 'weder-noch', 'Negative: neither ... nor.'],
    ['Das Museum ist ___ modern ___ interessant.', ['sowohl ... als auch', 'weder ... noch'], 0, 'sowohl-als', 'Positive: both ... and.'],
    ['Der Mantel ist ___ warm, ___ ziemlich schwer.', ['zwar ... aber', 'entweder ... oder'], 0, 'zwar-aber', 'Concession: admittedly ... but.'],
    ['Wir fahren ___ ans Meer ___ in die Berge. (nur eins!)', ['entweder ... oder', 'sowohl ... als auch'], 0, 'entweder-oder', 'Only one option → entweder ... oder.'],
    ['Sie ist ___ freundlich, ___ auch sehr hilfsbereit.', ['nicht nur ... sondern', 'weder ... noch'], 0, 'nicht-nur', 'nicht nur ... sondern auch.'],
  ];
  cPairs.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right connector.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  for (let i = 0; i < 55; i++) {
    const c = CITIES[i % CITIES.length];
    const mod = i % 5;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'deshalb', difficulty: 'sicher', prompt: 'Pick the word order after deshalb.', sentence: `Es ist spät, deshalb ___`, pair: [`fahre ich nach ${c}.`, `ich fahre nach ${c}.`], answerIndex: 0, explanation: 'deshalb (1) + verb (2) + subject (3).' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'trotzdem', difficulty: 'sicher', prompt: 'Pick the word order after trotzdem.', sentence: `Es regnet in ${c}, trotzdem ___`, pair: ['gehen wir spazieren.', 'wir gehen spazieren.'], answerIndex: 0, explanation: 'trotzdem (1) + verb (2) + subject (3).' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'sonst', difficulty: 'sicher', prompt: 'Pick the word order after sonst.', sentence: `Kauf das Ticket nach ${c} früh, sonst ___`, pair: ['gibt es keine Plätze mehr.', 'es gibt keine Plätze mehr.'], answerIndex: 0, explanation: 'sonst (1) + verb (2) + subject (3).' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'weder-noch', difficulty: 'basis', prompt: 'Choose the double conjunction.', sentence: `Ich kenne ___ ${c} ___ Leipzig.`, pair: ['weder ... noch', 'nicht nur ... sondern'], answerIndex: 0, explanation: 'No "auch" after Leipzig → weder ... noch.' });
    } else {
      ctx.addContrast({ subtopicId: 'coord-rev', difficulty: 'basis', prompt: 'Choose the Position-0 word order.', sentence: `Ich fahre nach ${c}, denn ___`, pair: ['ich habe dort Freunde.', 'ich dort Freunde habe.'], answerIndex: 0, explanation: 'denn is Position 0 (S + V).' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Connect complex ideas at A2: coordinating vs. subordinating revision, double-part conjunctions (entweder...oder, weder...noch, sowohl...als auch, nicht nur...sondern auch, zwar...aber), and Position-1 conjunctional adverbs (deshalb/deswegen/darum, trotzdem, sonst).',
    keyRules: [
      { title: 'Three Word-Order Families', formula: 'Pos. 0 (ADUSO): denn + S + V | Pos. 1 (Adverbs): deshalb/trotzdem/sonst + V + S | Verb-End: weil/obwohl + S + ... + V', explanation: 'Knowing which slot each connector occupies instantly solves German word order!' },
      { title: 'Double Conjunctions (Zweiteilige Konjunktionen)', formula: 'entweder ... oder | weder ... noch (no nicht!) | sowohl ... als auch | nicht nur ... sondern auch | zwar ... aber', explanation: 'Always memorize these in pairs. Watch out: weder ... noch is already negative.' },
    ],
    tables: [
      {
        id: 'a2-09-positions',
        caption: 'Word Order by Connector Type',
        headers: ['Type', 'Connectors', 'Word Order After Connector', 'Example'],
        rows: [
          ['Coordinating (Pos. 0)', 'und, oder, aber, denn, sondern', 'Subject + Verb (Pos. 2)', '..., denn ich bin müde.'],
          ['Adverbial (Pos. 1)', 'deshalb, deswegen, darum, trotzdem, sonst', 'Verb (Pos. 2) + Subject (Inversion!)', '..., deshalb gehe ich schlafen.'],
          ['Subordinating', 'weil, dass, obwohl, wenn, als, ob', 'Subject + ... + Verb (End)', '..., weil ich müde bin.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich bin müde, deshalb ich gehe nach Hause.', right: 'Ich bin müde, deshalb gehe ich nach Hause.', why: 'deshalb, trotzdem, and sonst occupy Position 1, so the verb MUST immediately follow.' },
      { wrong: 'Ich trinke kein weder Kaffee noch Tee.', right: 'Ich trinke weder Kaffee noch Tee.', why: 'weder ... noch already negates both items—never add kein or nicht.' },
      { wrong: 'Obwohl es regnet, trotzdem gehen wir raus.', right: 'Obwohl es regnet, gehen wir raus. / Es regnet, trotzdem gehen wir raus.', why: 'Do not use both obwohl and trotzdem to connect the same two clauses.' },
    ],
    subtopicDetails: {
      'coord-rev': { explanation: 'und, oder, aber, denn, sondern keep Position 0.', formula: 'Pos. 0 → S + V' },
      'subord-conj': { explanation: 'weil, dass, wenn, als, obwohl, ob push the verb to the end.', formula: 'Subord → ... + Verb' },
      'entweder-oder': { explanation: 'Exclusive choice ("either ... or").', formula: 'entweder A oder B' },
      'weder-noch': { explanation: 'Double negation ("neither ... nor").', formula: 'weder A noch B' },
      'sowohl-als': { explanation: 'Inclusive pairing ("both ... and").', formula: 'sowohl A als auch B' },
      'nicht-nur': { explanation: 'Additive emphasis ("not only ... but also").', formula: 'nicht nur A, sondern auch B' },
      'zwar-aber': { explanation: 'Concessive pairing ("admittedly ... but").', formula: 'zwar A, aber B' },
      'deshalb': { explanation: 'Consequential adverb ("therefore"), triggers V2 inversion.', formula: 'deshalb/deswegen/darum + V + S' },
      'trotzdem': { explanation: 'Concessive adverb ("nevertheless"), triggers V2 inversion.', formula: 'trotzdem + V + S' },
      'sonst': { explanation: 'Warning/alternative ("otherwise"), triggers V2 inversion.', formula: 'sonst + V + S' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A2-10: Other important structures ====================
export function buildA2_10() {
  const ctx = createTopicContext('a2-10');

  const k2Samples = [
    ['konj2-polite', 'Dialog', 'Könnten Sie mir bitte kurz helfen? — Ja, sehr gern!', 'Could you please help me briefly? — Yes, gladly!', 'Könnten Sie', 'Polite requests use Konjunktiv II (Könnten Sie / Würden Sie / Hätten Sie).'],
    ['konj2-polite', 'Alltag', 'Würdest du bitte das Fenster zumachen?', 'Would you please close the window?', 'Würdest du ... zumachen', 'würde + Infinitiv makes requests sound much softer than the imperative.'],
    ['konj2-polite', 'Reise & Freizeit', 'Ich hätte gern ein Zimmer mit Balkon.', 'I would like to have a room with a balcony.', 'hätte gern', 'hätte gern is polite for ordering or booking.'],
    ['konj2-wishes', 'Alltag', 'Ich wäre jetzt gern am Meer!', 'I would love to be at the sea right now!', 'wäre ... gern', 'Unreal wishes use Konjunktiv II + gern (or wenn + nur/doch).'],
    ['konj2-wishes', 'Beruf & Studium', 'Ich hätte gern mehr Zeit zum Lesen.', 'I wish I had more time for reading.', 'hätte gern', 'Unreal wish with hätte.'],
    ['wuerde-inf', 'Alltag', 'An deiner Stelle würde ich morgen mit dem Chef sprechen.', 'In your place I would speak with the boss tomorrow.', 'würde ... sprechen', 'würde + Infinitiv (at end) works for almost every verb in Konjunktiv II.'],
    ['wuerde-inf', 'Reise & Freizeit', 'Wir würden gern nächstes Jahr nach Japan fliegen.', 'We would love to fly to Japan next year.', 'würden ... fliegen', 'Polite desire or hypothetical plan.'],
    ['haette-waere', 'Kontrast', 'Wenn ich mehr Geld hätte, wäre ich oft auf Reisen.', 'If I had more money, I would often be traveling.', 'hätte / wäre', 'Never say "würde haben" or "würde sein"—always use hätte and wäre!'],
    ['koennte-muesste', 'Beruf & Studium', 'Du solltest heute früher schlafen gehen.', 'You should go to sleep earlier today.', 'solltest ... gehen', 'sollte (should) gives friendly advice; könnte = could; müsste = would have to.'],
    ['koennte-muesste', 'Alltag', 'Eigentlich müsste ich noch aufräumen, aber ich bin zu müde.', 'Actually I ought to tidy up, but I am too tired.', 'müsste ... aufräumen', 'müsste = would have to / ought to.'],
    ['werden-uses', 'Kontrast', 'Mein Bruder wird bald Arzt. ↔ Es wird morgen regnen.', 'My brother is becoming a doctor soon. / It will rain tomorrow.', 'wird Arzt / wird regnen', 'werden as full verb = "to become"; werden + Infinitiv = Futur I ("will").'],
    ['werden-uses', 'Alltag', 'Im November werden die Tage immer kürzer.', 'In November the days get/become shorter and shorter.', 'werden ... kürzer', 'werden + adjective = "to get/become + adj".'],
    ['man-vs-es', 'Kontrast', 'Hier darf man nicht rauchen. ↔ Hier gibt es guten Kaffee.', 'One may not smoke here. / There is good coffee here.', 'man / es', 'man = general people ("one/you"); es = impersonal dummy subject (weather, es gibt, es ist).'],
    ['nicht-vs-kein-a2', 'Kontrast', 'Er hat keine Geduld, aber er ist nicht unfreundlich.', 'He has no patience, but he is not unfriendly.', 'keine Geduld / nicht unfreundlich', 'kein + bare noun; nicht + adjective/verb/definite noun.'],
    ['schon-vs-noch', 'Kontrast', 'Bist du schon fertig? — Nein, ich arbeite noch daran.', 'Are you already finished? — No, I am still working on it.', 'schon / noch', 'schon = already (↔ noch nicht = not yet); noch = still (↔ nicht mehr = no longer).'],
    ['doch-meanings', 'Dialog', 'Kommst du nicht mit? — Doch, natürlich!', 'Aren’t you coming along? — Yes I am, of course!', 'Doch', 'Meaning 1: Contradicting a negative question/statement.'],
    ['doch-meanings', 'Dialog', 'Komm doch rein! Das ist doch kein Problem!', 'Do come on in! That’s no problem at all (after all)!', 'doch', 'Meaning 2: Modal particle making imperatives warmer or stating shared obvious facts.'],
    ['irgend-words', 'Alltag', 'Irgendjemand hat meinen Regenschirm mitgenommen!', 'Someone or other took my umbrella!', 'Irgendjemand', 'irgend- adds "some-... or other / any-": irgendjemand, irgendwann, irgendwo, irgendwie, irgendetwas.'],
    ['irgend-words', 'Reise & Freizeit', 'Irgendwann möchte ich einmal eine Weltreise machen.', 'Someday I would like to take a trip around the world.', 'Irgendwann', 'irgendwann = someday / at some point.'],
    ['irgend-words', 'Alltag', 'Meine Brille muss doch irgendwo hier liegen!', 'My glasses must be lying around somewhere here!', 'irgendwo', 'irgendwo = somewhere.'],
  ];
  k2Samples.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  SUBJECTS.forEach((s, i) => {
    const wForm = s.person === 'ich' || s.person === 'er' ? 'würde' : s.person === 'du' ? 'würdest' : s.person === 'ihr' ? 'würdet' : 'würden';
    const hForm = s.person === 'ich' || s.person === 'er' ? 'hätte' : s.person === 'du' ? 'hättest' : s.person === 'ihr' ? 'hättet' : 'hätten';
    const waForm = s.person === 'ich' || s.person === 'er' ? 'wäre' : s.person === 'du' ? 'wärest' : s.person === 'ihr' ? 'wäret' : 'wären';
    const kForm = s.person === 'ich' || s.person === 'er' ? 'könnte' : s.person === 'du' ? 'könntest' : s.person === 'ihr' ? 'könntet' : 'könnten';
    ctx.addExample({ subtopicId: 'wuerde-inf', type: pickType(i), de: `${cap(s.pron)} ${wForm} gern mehr reisen.`, en: `${cap(s.en)} would like to travel more.`, highlight: `${wForm} ... reisen`, note: 'würde + Infinitiv.' });
    ctx.addExample({ subtopicId: 'haette-waere', type: pickType(i + 1), de: `${cap(s.pron)} ${hForm} gern Urlaub und ${waForm} jetzt in Italien.`, en: `${cap(s.en)} would love vacation and would be in Italy now.`, highlight: `${hForm} / ${waForm}`, note: 'Direct Konjunktiv II of haben & sein.' });
    ctx.addExample({ subtopicId: 'koennte-muesste', type: pickType(i + 2), de: `${cap(s.pron)} ${kForm} morgen etwas früher kommen.`, en: `${cap(s.en)} could come a bit earlier tomorrow.`, highlight: kForm, note: 'Modal Konjunktiv II keeps Umlaut.' });
  });

  const extraSamples = [
    ['schon-vs-noch', 'Kontrast', 'Wohnst du noch in Köln? — Nein, ich wohne nicht mehr dort.', 'Do you still live in Cologne? — No, I no longer live there.', 'noch ↔ nicht mehr', 'Opposite of noch is nicht mehr!'],
    ['schon-vs-noch', 'Kontrast', 'Hast du schon gegessen? — Nein, noch nicht.', 'Have you eaten already? — No, not yet.', 'schon ↔ noch nicht', 'Opposite of schon is noch nicht!'],
    ['werden-uses', 'Beruf & Studium', 'Nächstes Jahr werde ich dreißig Jahre alt.', 'Next year I am turning thirty years old.', 'werde ... alt', 'werden as full verb with age.'],
    ['werden-uses', 'Alltag', 'Um 17 Uhr wird es im Winter schon dunkel.', 'At 5 p.m. in winter it already gets dark.', 'wird ... dunkel', 'werden + adjective = to become/get.'],
    ['irgend-words', 'Dialog', 'Hast du irgendetwas gehört? — Nein, gar nichts.', 'Did you hear anything at all? — No, nothing at all.', 'irgendetwas', 'irgendetwas = anything / something or other.'],
    ['irgend-words', 'Alltag', 'Irgendwie schaffen wir diese Aufgabe zusammen!', 'Somehow we’ll manage this task together!', 'Irgendwie', 'irgendwie = somehow.'],
    ['doch-meanings', 'Alltag', 'Wir wollten doch um acht Uhr losfahren!', 'Remember, we wanted to leave at eight!', 'doch', 'doch reminds the listener of something already agreed upon.'],
    ['man-vs-es', 'Alltag', 'In Deutschland trennt man den Müll, und es funktioniert gut.', 'In Germany people separate trash, and it works well.', 'man / es', 'man = people; es = the system/situation.'],
  ];
  extraSamples.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  for (let i = 0; i < 62; i++) {
    const city = CITIES[i % CITIES.length];
    const noun = NOUNS[i % 20];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'konj2-polite', type: 'Dialog', de: `Könnten Sie mir bitte ${buildNP(noun, { det: 'def', kase: 'akk' })} geben?`, en: `Could you please give me the ${noun.en}?`, highlight: 'Könnten Sie', note: 'Polite request with Könnten Sie...' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'konj2-wishes', type: pickType(i), de: `Wenn ich doch nur in ${city} wohnen würde!`, en: `If only I lived in ${city}!`, highlight: 'würde', note: 'Wish with wenn ... doch nur.' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'irgend-words', type: pickType(i), de: `Irgendwo in ${city} gibt es ${buildNP(noun, { det: 'ein', kase: 'akk' })}.`, en: `Somewhere in ${city} there is a ${noun.en}.`, highlight: 'Irgendwo', note: 'irgendwo = somewhere.' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'nicht-vs-kein-a2', type: pickType(i), de: `In ${city} haben wir ${buildNP(noun, { det: 'kein', kase: 'akk' })}, aber das ist nicht schlimm.`, en: `In ${city} we have no ${noun.en}, but that is not bad.`, highlight: 'nicht schlimm', note: 'kein + noun vs. nicht + adjective.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'man-vs-es', type: pickType(i), de: `In ${city} sagt man das oft, weil es dort üblich ist.`, en: `In ${city} people say that often because it is customary there.`, highlight: 'man / es', note: 'man (people) vs. es (impersonal).' });
    } else {
      ctx.addExample({ subtopicId: 'koennte-muesste', type: pickType(i), de: `Du solltest in ${city} unbedingt ${buildNP(noun, { det: 'def', kase: 'akk' })} sehen.`, en: `You really should see the ${noun.en} in ${city}.`, highlight: 'solltest', note: 'Recommendation with sollte.' });
    }
  }

  // ---- Exercises (105+) ----
  const mcqs = [
    ['haette-waere', 'Wenn ich ein Auto ___, ___ ich schneller im Büro.', ['hätte ... wäre', 'würde haben ... würde sein', 'hatte ... war', 'habe ... bin'], 0, 'Never use würde with haben/sein; use hätte and wäre!'],
    ['konj2-polite', 'Wie bittet man im Restaurant besonders höflich um die Speisekarte?', ['Könnten Sie mir bitte die Speisekarte bringen?', 'Bringen Sie mir die Speisekarte!', 'Sie müssen die Speisekarte bringen.', 'Sie werden die Speisekarte bringen.'], 0, 'Konjunktiv II (Könnten Sie / Würden Sie / Hätten Sie) is polite.'],
    ['koennte-muesste', 'Du siehst müde aus. Du ___ heute früh schlafen gehen.', ['solltest', 'musst nicht', 'wärst', 'hättest'], 0, 'Friendly advice ("you should") uses solltest.'],
    ['schon-vs-noch', 'Bist du ___ fertig mit den Hausaufgaben? — Nein, leider ___ nicht.', ['schon ... noch', 'noch ... schon', 'schon ... mehr', 'mehr ... noch'], 0, 'Question: schon (already)? Negative answer: noch nicht (not yet).'],
    ['schon-vs-noch', 'Wohnst du ___ in Berlin? — Nein, ich wohne ___ dort.', ['noch ... nicht mehr', 'schon ... noch nicht', 'noch ... noch nicht', 'schon ... nicht mehr'], 0, 'Question: noch (still)? Negative answer: nicht mehr (no longer).'],
    ['werden-uses', 'In welchem Satz ist „werden“ ein VOLLVERB ("to become")?', ['Mein Sohn wird nächstes Jahr Lehrer.', 'Morgen wird es sicher schneien.', 'Wir werden bald nach Wien fahren.', 'Du wirst den Test bestimmt bestehen.'], 0, 'Without another infinitive, werden is a full verb meaning "to become".'],
    ['irgend-words', 'Mein Schlüssel liegt ___ im Wohnzimmer, aber ich finde ihn nicht.', ['irgendwo', 'irgendwann', 'irgendjemand', 'irgendwie'], 0, 'Somewhere (place) = irgendwo.'],
    ['irgend-words', '___ werden wir uns bestimmt wiedersehen!', ['Irgendwann', 'Irgendwo', 'Irgendjemand', 'Irgendwas'], 0, 'Someday (time) = irgendwann.'],
    ['doch-meanings', 'Du kommst nicht zur Party? — ___, ich komme auf jeden Fall!', ['Doch', 'Ja', 'Nein', 'Schon'], 0, 'Contradicting a negative statement/question uses Doch.'],
    ['man-vs-es', 'Hier ___ zu laut. ___ kann sich kaum konzentrieren.', ['ist es ... Man', 'ist man ... Es', 'gibt man ... Es', 'wird man ... Man'], 0, 'Impersonal state = es ist; general people = man.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the best German option.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['konj2-polite', '', 'Sie mir bitte helfen? (können — Konj. II)', ['Könnten'], 'Umlaut + -ten'],
    ['konj2-polite', '', 'du mir das Salz reichen? (würde)', ['Würdest'], 'du + würde-'],
    ['haette-waere', 'Ich', 'jetzt gern im Urlaub! (sein — Konj. II)', ['wäre'], 'ich + wäre'],
    ['haette-waere', 'Wir', 'gern ein größeres Zimmer. (haben — Konj. II)', ['hätten'], 'wir + hätte-'],
    ['koennte-muesste', 'Du', 'mehr Sport treiben. (sollen — Konj. II)', ['solltest'], 'No Umlaut on sollte!'],
    ['koennte-muesste', 'Wir', 'eigentlich mehr lernen. (müssen — Konj. II)', ['müssten'], 'müssen keeps Umlaut in Konj. II'],
    ['wuerde-inf', 'An deiner Stelle', 'ich das Angebot annehmen. (werden — Konj. II)', ['würde'], 'ich + würde'],
    ['werden-uses', 'Im Herbst', 'die Blätter gelb. (werden)', ['werden'], 'Plural become = werden'],
    ['werden-uses', 'Mein Bruder', 'bald 18 Jahre alt. (werden)', ['wird'], 'er + werden = wird'],
    ['schon-vs-noch', 'Er ist', 'angekommen! (already)', ['schon'], 'already'],
    ['schon-vs-noch', 'Der Kurs hat', 'nicht begonnen. (not yet)', ['noch'], 'not yet = noch nicht'],
    ['schon-vs-noch', 'Ich arbeite nicht', 'bei dieser Firma. (no longer)', ['mehr'], 'no longer = nicht mehr'],
    ['irgend-words', '', 'hat hier angerufen, aber keinen Namen gesagt. (someone or other)', ['Irgendjemand'], 'irgend + jemand'],
    ['irgend-words', 'Wir schaffen das', '! (somehow)', ['irgendwie'], 'irgend + wie'],
    ['doch-meanings', 'Du hast keinen Schlüssel? —', ', ich habe ihn in der Tasche!', ['Doch'], 'Contradicting negative'],
    ['man-vs-es', 'In Deutschland sagt', '„Guten Tag“. (one/people)', ['man'], '1 n, lowercase'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Type the right word.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'konj2-polite', en: 'Could you please open the window?', tokens: ['Könnten', 'Sie', 'bitte', 'das', 'Fenster', 'öffnen?'], exp: 'Könnten Sie ... öffnen?' },
    { sub: 'wuerde-inf', en: 'I would love to visit Vienna next year.', tokens: ['Ich', 'würde', 'nächstes', 'Jahr', 'gern', 'Wien', 'besuchen.'], exp: 'würde (pos. 2) ... besuchen (end).' },
    { sub: 'konj2-wishes', en: 'If only I had more time today!', tokens: ['Hätte', 'ich', 'heute', 'doch', 'nur', 'mehr', 'Zeit!'], exp: 'Wish without wenn: Hätte ich doch nur...' },
    { sub: 'koennte-muesste', en: 'You should really sleep more.', tokens: ['Du', 'solltest', 'wirklich', 'mehr', 'schlafen.'], exp: 'solltest ... schlafen.' },
    { sub: 'irgend-words', en: 'Someday I want to learn Spanish.', tokens: ['Irgendwann', 'möchte', 'ich', 'Spanisch', 'lernen.'], exp: 'Irgendwann in position 1 triggers inversion.' },
    { sub: 'schon-vs-noch', en: 'The train has not arrived yet.', tokens: ['Der', 'Zug', 'ist', 'noch', 'nicht', 'angekommen.'], exp: 'noch nicht before Partizip II.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'haette-waere', err: 'Ich würde gern mehr Geld haben.', wrong: 'würde ... haben', opts: ['hätte gern mehr Geld.', 'habe gern mehr Geld.', 'wäre gern mehr Geld.'], ans: 0, corr: 'Ich hätte gern mehr Geld.', exp: 'With haben, always prefer hätte instead of würde haben.' },
    { sub: 'haette-waere', err: 'Ich würde jetzt gern zu Hause sein.', wrong: 'würde ... sein', opts: ['wäre jetzt gern zu Hause.', 'bin jetzt gern zu Hause.', 'hätte jetzt gern zu Hause.'], ans: 0, corr: 'Ich wäre jetzt gern zu Hause.', exp: 'With sein, always use wäre instead of würde sein.' },
    { sub: 'koennte-muesste', err: 'Du sölltest mehr Wasser trinken.', wrong: 'sölltest', opts: ['solltest', 'sollst', 'söllst'], ans: 0, corr: 'Du solltest mehr Wasser trinken.', exp: 'sollen (and wollen) take NO Umlaut in Konjunktiv II: sollte / wollte!' },
    { sub: 'schon-vs-noch', err: 'Ich bin schon nicht fertig.', wrong: 'schon nicht', opts: ['noch nicht', 'nicht mehr', 'schon mehr'], ans: 0, corr: 'Ich bin noch nicht fertig.', exp: 'The negation of schon is noch nicht ("not yet").' },
    { sub: 'schon-vs-noch', err: 'Er wohnt nicht noch in Hamburg.', wrong: 'nicht noch', opts: ['nicht mehr', 'noch nicht', 'schon nicht'], ans: 0, corr: 'Er wohnt nicht mehr in Hamburg.', exp: 'The negation of noch ("still") is nicht mehr ("no longer").' },
    { sub: 'nicht-vs-kein-a2', err: 'Wir haben nicht Zeit für eine Pause.', wrong: 'nicht Zeit', opts: ['keine Zeit', 'kein Zeit', 'nichts Zeit'], ans: 0, corr: 'Wir haben keine Zeit für eine Pause.', exp: 'Bare nouns without articles take kein/keine.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['konj2-polite', 'Geben Sie mir bitte den Stift!', 'Make it a polite Konjunktiv II request with "Könnten"', ['Könnten Sie mir bitte den Stift geben?'], 'Könnten Sie ... geben?', 'Könnten Sie mir bitte den Stift geben?'],
    ['konj2-polite', 'Mach bitte die Tür zu!', 'Make it polite with "Würdest du..."', ['Würdest du bitte die Tür zumachen?'], 'Würdest du ... zumachen?', 'Würdest du bitte die Tür zumachen?'],
    ['haette-waere', 'Ich habe leider keine Zeit.', 'Turn into a wish: "Ich ... gern mehr Zeit!"', ['Ich hätte gern mehr Zeit!'], 'hätte', 'Ich hätte gern mehr Zeit!'],
    ['haette-waere', 'Ich bin leider nicht am Meer.', 'Turn into a wish: "Ich ... jetzt gern am Meer!"', ['Ich wäre jetzt gern am Meer!'], 'wäre', 'Ich wäre jetzt gern am Meer!'],
    ['koennte-muesste', 'Du musst früher aufstehen.', 'Soften into advice with "sollen" (Konj. II)', ['Du solltest früher aufstehen.'], 'solltest', 'Du solltest früher aufstehen.'],
    ['schon-vs-noch', 'Ich arbeite noch hier.', 'Negate: "I no longer work here"', ['Ich arbeite nicht mehr hier.'], 'noch -> nicht mehr', 'Ich arbeite nicht mehr hier.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Rewrite as instructed.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const cPairs = [
    ['Ich ___ jetzt gern in Wien.', ['wäre', 'würde sein'], 0, 'haette-waere', 'Always use wäre instead of würde sein.'],
    ['Er ___ gern ein größeres Büro.', ['hätte', 'würde haben'], 0, 'haette-waere', 'Always use hätte instead of würde haben.'],
    ['___ Sie mir das bitte erklären?', ['Könnten', 'Konnten'], 0, 'konj2-polite', 'Polite Konjunktiv II has Umlaut: Könnten.'],
    ['Gestern ___ ich das Problem nicht lösen.', ['konnte', 'könnte'], 0, 'koennte-muesste', 'Past fact = Präteritum konnte (no Umlaut).'],
    ['Du ___ eigentlich zum Arzt gehen.', ['solltest', 'sölltest'], 0, 'koennte-muesste', 'sollte has NO Umlaut!'],
    ['Wir ___ mehr Sport machen, um fit zu bleiben.', ['müssten', 'mussten'], 0, 'koennte-muesste', 'Advice/hypothetical necessity = müssten.'],
    ['Bist du ___ fertig? — Nein, ___ nicht.', ['schon ... noch', 'noch ... schon'], 0, 'schon-vs-noch', 'schon ↔ noch nicht.'],
    ['Regnet es ___? — Nein, es regnet ___!', ['noch ... nicht mehr', 'schon ... noch nicht'], 0, 'schon-vs-noch', 'noch ↔ nicht mehr.'],
    ['In welchem Satz bedeutet „werden“ „to become“?', ['Es wird kalt.', 'Es wird regnen.'], 0, 'werden-uses', 'werden + adj/noun = become; werden + infinitive = future.'],
    ['___ weiß das nicht genau.', ['Man', 'Es'], 0, 'man-vs-es', 'People in general = man.'],
    ['___ wird heute sicher warm.', ['Es', 'Man'], 0, 'man-vs-es', 'Weather = es.'],
    ['Kommst du nicht mit? — ___, ich komme!', ['Doch', 'Ja'], 0, 'doch-meanings', 'Contradicting negative question = Doch.'],
    ['Ich habe ___ Hunger.', ['keinen', 'nicht'], 0, 'nicht-vs-kein-a2', 'Bare noun Hunger (m. Akk.) → keinen.'],
    ['Das Essen ist ___ scharf.', ['nicht', 'kein'], 0, 'nicht-vs-kein-a2', 'Adjective → nicht.'],
    ['Wir sehen uns ___ wieder! (some time)', ['irgendwann', 'irgendwo'], 0, 'irgend-words', 'Time = irgendwann.'],
    ['Das Handy muss ___ liegen! (somewhere)', ['irgendwo', 'irgendwann'], 0, 'irgend-words', 'Place = irgendwo.'],
    ['Hat ___ angerufen? (anyone)', ['irgendjemand', 'irgendwie'], 0, 'irgend-words', 'Person = irgendjemand.'],
    ['Das klappt ___! (somehow)', ['irgendwie', 'irgendwas'], 0, 'irgend-words', 'Manner = irgendwie.'],
    ['An deiner Stelle ___ ich zu Hause bleiben.', ['würde', 'werde'], 0, 'wuerde-inf', 'Hypothetical advice ("would") = würde.'],
    ['Wenn ich doch nur fliegen ___!', ['könnte', 'konnte'], 0, 'konj2-wishes', 'Wish = könnte.'],
  ];
  cPairs.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Select the right form.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  for (let i = 0; i < 48; i++) {
    const city = CITIES[i % CITIES.length];
    const mod = i % 4;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'konj2-wishes', difficulty: 'basis', prompt: 'wäre or hätte?', sentence: `Ich ___ jetzt gern in ${city}!`, pair: ['wäre', 'hätte'], answerIndex: 0, explanation: `Location in ${city} uses sein → wäre.` });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'schon-vs-noch', difficulty: 'basis', prompt: 'noch nicht or nicht mehr?', sentence: `Ich war ___ in ${city}. (never yet)`, pair: ['noch nie', 'nicht mehr'], answerIndex: 0, explanation: 'Not yet / never so far = noch nie / noch nicht.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'wuerde-inf', difficulty: 'sicher', prompt: 'würde or werde?', sentence: `Ich ___ gern einmal ${city} besuchen. (wish)`, pair: ['würde', 'werde'], answerIndex: 0, explanation: 'Polite wish with gern = würde.' });
    } else {
      ctx.addContrast({ subtopicId: 'irgend-words', difficulty: 'basis', prompt: 'irgendwo or irgendwann?', sentence: `___ in ${city} wohnt mein Cousin.`, pair: ['Irgendwo', 'Irgendwann'], answerIndex: 0, explanation: `Place in ${city} → Irgendwo.` });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master A2’s finishing structures: Konjunktiv II (polite requests, wishes, würde + Infinitiv, hätte/wäre, könnte/müsste/sollte), all uses of werden, man vs. es, nicht vs. kein, schon vs. noch, doch, and irgend- words.',
    keyRules: [
      { title: 'Konjunktiv II Essentials', formula: 'hätte / wäre | könnte / müsste / sollte | würde + Infinitiv (End)', explanation: 'Use Konjunktiv II for polite requests ("Könnten Sie...?") and unreal wishes ("Ich wäre gern..."). Never use würde + haben/sein—always use hätte and wäre!' },
      { title: 'schon vs. noch (and their negations!)', formula: 'schon (already) ↔ noch nicht (not yet) | noch (still) ↔ nicht mehr (no longer)', explanation: 'Notice the diagonal pairing: "Bist du schon da?" → "Nein, noch nicht." | "Bist du noch da?" → "Nein, nicht mehr."' },
      { title: 'Three Roles of werden + doch + irgend-', formula: 'werden = become (full) / Futur I (will) / würde (Konj. II) | doch = contrary "yes" OR warm modal particle', explanation: 'irgend- creates indefinite words: irgendjemand (anyone), irgendwann (someday), irgendwo (somewhere), irgendwie (somehow), irgendetwas (anything).' },
    ],
    tables: [
      {
        id: 'a2-10-konj2',
        caption: 'Konjunktiv II Core Forms',
        headers: ['Pronoun', 'haben → hätte', 'sein → wäre', 'werden → würde', 'können → könnte', 'sollen → sollte (no Umlaut!)'],
        rows: [
          ['ich / er / sie / es', 'hätte', 'wäre', 'würde', 'könnte', 'sollte'],
          ['du', 'hättest', 'wärest', 'würdest', 'könntest', 'solltest'],
          ['wir / sie / Sie', 'hätten', 'wären', 'würden', 'könnten', 'sollten'],
          ['ihr', 'hättet', 'wäret', 'würdet', 'könntet', 'solltet'],
        ],
      },
      {
        id: 'a2-10-schon-noch',
        caption: 'schon / noch & Their Opposites',
        headers: ['Positive', 'Meaning', 'Negative Opposite', 'Meaning'],
        rows: [
          ['schon', 'already', 'noch nicht', 'not yet'],
          ['noch', 'still', 'nicht mehr', 'no longer / anymore'],
          ['schon einmal', 'ever / before', 'noch nie', 'never (yet)'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich würde jetzt gern in Berlin sein / mehr Zeit haben.', right: 'Ich wäre jetzt gern in Berlin / hätte gern mehr Zeit.', why: 'Always use wäre and hätte directly instead of würde sein / würde haben.' },
      { wrong: 'Du sölltest mehr lernen.', right: 'Du solltest mehr lernen.', why: 'sollen and wollen never take an Umlaut in Konjunktiv II.' },
      { wrong: 'Ich bin schon nicht fertig.', right: 'Ich bin noch nicht fertig.', why: 'Opposite of schon is noch nicht, while opposite of noch is nicht mehr.' },
    ],
    subtopicDetails: {
      'konj2-polite': { explanation: 'Soften requests with Könnten Sie..., Würden Sie..., Hätten Sie...', formula: 'Könnten/Würden + ... + Infinitiv?' },
      'konj2-wishes': { explanation: 'Express hypothetical or unreal wishes using hätte/wäre/würde + gern/doch nur.', formula: 'Wenn ich doch nur ... hätte/wäre!' },
      'wuerde-inf': { explanation: 'General Konjunktiv II helper for regular and most strong verbs.', formula: 'würde (Pos. 2) + Infinitiv (End)' },
      'haette-waere': { explanation: 'Direct Konjunktiv II of haben and sein—always preferred over würde.', formula: 'hätte / wäre' },
      'koennte-muesste': { explanation: 'Modal Konjunktiv II: könnte (could), müsste (would have to), sollte (should).', formula: 'könnte / müsste / sollte + Infinitiv' },
      'werden-uses': { explanation: 'Full verb ("to become") vs. Futur I auxiliary ("will").', formula: 'wird Arzt vs. wird arbeiten' },
      'man-vs-es': { explanation: 'man for general human agents; es for weather, existence, and impersonal states.', formula: 'man (people) vs. es (impersonal)' },
      'nicht-vs-kein-a2': { explanation: 'Full contrast between noun negation (kein) and clause/adjective/definite negation (nicht).', formula: 'kein + bare Noun | nicht + Rest' },
      'schon-vs-noch': { explanation: 'Master schon↔noch nicht and noch↔nicht mehr.', formula: 'schon/noch nicht | noch/nicht mehr' },
      'doch-meanings': { explanation: 'Positive contradiction to negative questions + friendly modal particle.', formula: 'Doch! / Komm doch!' },
      'irgend-words': { explanation: 'Indefinite prefix irgend- expressing uncertainty.', formula: 'irgendjemand, irgendwann, irgendwo, irgendwie' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}
