import { NOUNS, ADJECTIVES, NAMES, CITIES } from './lexicon.mjs';
import { defArt, indefArt, buildNP, cap } from './inflect.mjs';
import { createTopicContext } from './builders.mjs';

const TYPES = ['Alltag', 'Dialog', 'Kontrast', 'Beruf & Studium', 'Reise & Freizeit'];
const pickType = (i) => TYPES[i % TYPES.length];

// ==================== B1-01: Sentence structure & Word Order (Satzbau B1) ====================
export function buildB1_01() {
  const ctx = createTopicContext('b1-01');

  const core = [
    ['mittelfeld', 'Beruf & Studium', 'Der Projektleiter hat es den neuen Kollegen gestern ruhig erklärt.', 'The project manager calmly explained it to the new colleagues yesterday.', 'es den neuen Kollegen gestern ruhig', 'Mittelfeld order: Pronoun (es) → Dativ Noun → Temporal (gestern) → Modal (ruhig).'],
    ['mittelfeld', 'Alltag', 'Meine Nachbarin hat mir den Schlüssel heute Morgen leider nicht gegeben.', 'My neighbor unfortunately did not give me the key this morning.', 'mir den Schlüssel heute Morgen leider nicht', 'Pronouns precede nouns; "nicht" stands near the end of the middle field.'],
    ['vorfeld', 'Beruf & Studium', 'Dass das Treffen verschoben wurde, habe ich erst heute erfahren.', 'That the meeting was postponed, I only found out today.', 'Dass das Treffen verschoben wurde, habe ich', 'An entire subordinate clause in Vorfeld (Pos. 1) triggers immediate V2 inversion!'],
    ['vorfeld', 'Alltag', 'Diesen spannenden Roman habe ich innerhalb von zwei Tagen gelesen.', 'This exciting novel I read within two days.', 'Diesen spannenden Roman habe ich', 'Fronting the Akkusativ object emphasizes it—keep Akkusativ case (Diesen) and invert!'],
    ['nachfeld', 'Kontrast', 'Ich habe in Berlin mehr Leute getroffen als in München.', 'I met more people in Berlin than in Munich.', 'als in München', 'Comparisons (als / wie) frequently stand in the Nachfeld AFTER the final verb!'],
    ['nachfeld', 'Reise & Freizeit', 'Sie hat sich sehr gefreut über die Einladung nach Österreich.', 'She was very happy about the invitation to Austria.', 'über die Einladung nach Österreich', 'Long prepositional phrases can move to the Nachfeld in spoken/stylistic German.'],
    ['inf-zu-b1', 'Alltag', 'Er ging aus dem Haus, ohne sich zu verabschieden.', 'He left the house without saying goodbye.', 'ohne sich zu verabschieden', 'ohne ... zu + Infinitiv (same subject).'],
    ['inf-zu-b1', 'Beruf & Studium', 'Anstatt lange zu diskutieren, sollten wir sofort anfangen.', 'Instead of discussing for a long time, we should start right away.', 'Anstatt lange zu diskutieren', '(an)statt ... zu + Infinitiv (same subject).'],
    ['rel-clauses-b1', 'Alltag', 'Die Stadt, in der ich studiert habe, liegt am Rhein.', 'The city in which I studied lies on the Rhine.', 'in der', 'Preposition + relative pronoun (der/dem/den/denen) precedes the clause.'],
    ['rel-clauses-b1', 'Beruf & Studium', 'Alles, was du über die Firma gesagt hast, stimmt genau.', 'Everything that you said about the company is completely true.', 'Alles, was', 'After alles, etwas, nichts, viel, or superlatives, use relative pronoun "was"!'],
    ['partizip-clauses', 'Beruf & Studium', 'Die gestern unterschriebenen Verträge liegen jetzt im Archiv.', 'The contracts signed yesterday are now in the archive.', 'Die gestern unterschriebenen Verträge', 'Extended participial attribute sits between article and noun!'],
    ['partizip-clauses', 'Alltag', 'Laut lachend kamen die Kinder aus der Schule.', 'Laughing loudly, the children came out of school.', 'Laut lachend', 'Partizip I phrase at the start describes a simultaneous action.'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  // Systematic expansion across subtopics
  const things = NOUNS.filter(n => ['food', 'object', 'home', 'transport'].includes(n.cat));
  things.slice(0, 22).forEach((n, i) => {
    const nm = NAMES[i % NAMES.length].name;
    const city = CITIES[i % CITIES.length];
    const akkNP = buildNP(n, { det: 'dem', kase: 'akk' });
    const datNP = buildNP(n, { det: 'def', kase: 'dat' });
    pushVorfeld();
    function pushVorfeld() {
      ctx.addExample({
        subtopicId: 'vorfeld',
        type: pickType(i),
        de: `${cap(akkNP)} hat ${nm} gestern in ${city} gekauft.`,
        en: `${nm} bought this ${n.en} in ${city} yesterday.`,
        highlight: cap(akkNP),
        note: 'Akkusativ object fronted to Vorfeld (Position 1); subject moves to Position 3.',
      });
      ctx.addExample({
        subtopicId: 'rel-clauses-b1',
        type: pickType(i + 1),
        de: `Das ist ${buildNP(n, { det: 'def', kase: 'nom' })}, mit ${n.g === 'f' ? 'der' : 'dem'} ${nm} täglich arbeitet.`,
        en: `That is the ${n.en} with which ${nm} works daily.`,
        highlight: `mit ${n.g === 'f' ? 'der' : 'dem'}`,
        note: 'Preposition + relative pronoun (mit + Dativ).',
      });
      ctx.addExample({
        subtopicId: 'inf-zu-b1',
        type: pickType(i + 2),
        de: `${nm} verließ ${city}, ohne ${buildNP(n, { det: 'sein', kase: 'akk' })} mitzunehmen.`,
        en: `${nm} left ${city} without taking his/her ${n.en} along.`,
        highlight: 'ohne ... mitzunehmen',
        note: 'ohne ... zu + separable infinitive.',
      });
      ctx.addExample({
        subtopicId: 'mittelfeld',
        type: pickType(i + 3),
        de: `${nm} hat ${n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es'} seinem Freund am Montag in ${city} gezeigt.`,
        en: `${nm} showed it to his/her friend on Monday in ${city}.`,
        highlight: `${n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es'} seinem Freund`,
        note: 'Pronoun before Dativ noun, followed by Temporal and Lokal.',
      });
      ctx.addExample({
        subtopicId: 'nachfeld',
        type: 'Kontrast',
        de: `In ${city} gibt es bessere Angebote als in meinem Ort, besonders bei ${datNP}.`,
        en: `Comparison and clarification placed in the Nachfeld.`,
        highlight: 'als in meinem Ort',
        note: 'Comparison phrases naturally occupy the Nachfeld.',
      });
    }
  });

  // Extra partizip-clauses
  const partSamples = [
    ['Der laut bellende Hund weckte die ganze Nachbarschaft.', 'The loudly barking dog woke the whole neighborhood.', 'bellende'],
    ['Die im Ofen gebackene Pizza duftet herrlich.', 'The pizza baked in the oven smells wonderful.', 'gebackene'],
    ['Ein gut vorbereiteter Student hat vor der Prüfung keine Angst.', 'A well-prepared student has no fear before the exam.', 'vorbereiteter'],
    ['Tief enttäuscht verließ der Gast das Restaurant.', 'Deeply disappointed, the guest left the restaurant.', 'Tief enttäuscht'],
    ['Die schnell fahrenden Züge halten hier nicht.', 'The fast-moving trains do not stop here.', 'fahrenden'],
    ['Das gestern gekaufte Handy funktioniert nicht richtig.', 'The phone bought yesterday does not work properly.', 'gekaufte'],
  ];
  partSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'partizip-clauses', type: pickType(i), de, en, highlight: hi, note: 'Partizip I (-end) = active ongoing; Partizip II = completed/passive.' }));

  // ---- Exercises (110+) ----
  const mcqs = [
    ['vorfeld', '___ habe ich erst gestern erfahren.', ['Dass du umziehst,', 'Du umziehst dass,', 'Ob umziehst du,', 'Umziehst du dass,'], 0, 'A subordinate clause can occupy Position 1 (Vorfeld), followed directly by the main verb (habe).'],
    ['vorfeld', '___ kenne ich schon seit zehn Jahren.', ['Diesen freundlichen Mann', 'Dieser freundliche Mann', 'Diesem freundlichen Mann', 'Dieses freundlichen Mannes'], 0, 'Even when fronted to Position 1, the direct object keeps its Akkusativ case: Diesen freundlichen Mann.'],
    ['nachfeld', 'Er hat heute schneller gearbeitet ___!', ['als gestern', 'gestern als', 'als hat gestern', 'wie gestern'], 0, 'Comparative phrases (als gestern) can sit in the Nachfeld after the closing participle.'],
    ['inf-zu-b1', 'Er ist weggegangen, ___ ein Wort zu sagen.', ['ohne', 'um', 'damit', 'weil'], 0, 'ohne ... zu = without doing X.'],
    ['inf-zu-b1', '___ zu Hause zu bleiben, sollten wir wandern gehen.', ['Anstatt', 'Ohne', 'Um', 'Während'], 0, 'anstatt/statt ... zu = instead of doing X.'],
    ['rel-clauses-b1', 'Das ist alles, ___ ich dir sagen wollte.', ['was', 'das', 'welches', 'wo'], 0, 'After indefinite pronouns like alles, etwas, nichts, use "was".'],
    ['rel-clauses-b1', 'Kennst du das Café, in ___ wir uns oft treffen?', ['dem', 'das', 'der', 'den'], 0, 'treffen in (Wo?) + Dativ Neutrum (das Café) → in dem.'],
    ['mittelfeld', 'Welcher Satz hat die richtige Mittelfeld-Reihenfolge?', ['Ich habe es meinem Chef gestern pünktlich geschickt.', 'Ich habe meinem Chef es gestern pünktlich geschickt.', 'Ich habe gestern es meinem Chef pünktlich geschickt.', 'Ich habe pünktlich gestern es meinem Chef geschickt.'], 0, 'Pronoun (es) → Dativ noun (meinem Chef) → Temporal (gestern) → Modal (pünktlich).'],
    ['partizip-clauses', 'Der auf dem Sofa ___ Kater sieht friedlich aus.', ['schlafende', 'geschlafene', 'schlafender', 'schläfende'], 0, 'Active ongoing action ("sleeping") after "Der" → Partizip I + -e: schlafende.'],
    ['partizip-clauses', 'Die frisch ___ Brötchen schmecken am besten.', ['gebackenen', 'backenden', 'gebackene', 'backende'], 0, 'Completed/passive ("baked") plural after "Die" → Partizip II + -en: gebackenen.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the grammatically accurate B1 structure.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['rel-clauses-b1', 'Es gibt nichts,', 'mich mehr interessiert. (relative)', ['was'], 'After nichts → was'],
    ['rel-clauses-b1', 'Das ist das Beste,', 'mir passieren konnte.', ['was'], 'After superlative → was'],
    ['rel-clauses-b1', 'Die Stadt,', 'ich geboren bin, heißt Leipzig.', ['wo'], 'Place → wo (or in der)'],
    ['inf-zu-b1', 'Sie lernt fleißig,', 'das Stipendium zu bekommen.', ['um'], 'um ... zu (purpose)'],
    ['inf-zu-b1', 'Er fuhr los,', 'auf mich zu warten.', ['ohne'], 'ohne ... zu'],
    ['inf-zu-b1', '', 'zu meckern, solltest du helfen!', ['Statt', 'Anstatt'], '(an)statt ... zu'],
    ['vorfeld', 'Diesen langen Text', 'wir heute übersetzen. (müssen)', ['müssen'], 'V2 verb'],
    ['mittelfeld', 'Ich habe', 'meiner Kollegin heute geliehen. (das Buch — Pron.)', ['es'], 'Pronoun before noun'],
    ['partizip-clauses', 'Das laut', 'Kind rannte durch den Flur. (weinen — Part. I)', ['weinende'], 'weinen + -d + -e'],
    ['partizip-clauses', 'Der gestern', 'Brief liegt hier. (schreiben — Part. II)', ['geschriebene'], 'Partizip II + -e'],
    ['nachfeld', 'Sie hat besser gesungen', 'erwartet.', ['als'], 'Comparison in Nachfeld'],
    ['vorfeld', 'Ob er morgen kommt,', 'niemand genau. (wissen)', ['weiß'], 'Clause in Pos. 1 → verb Pos. 2'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete the sentence.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'vorfeld', en: 'That he passed the exam surprised everyone.', tokens: ['Dass', 'er', 'die', 'Prüfung', 'bestanden', 'hat,', 'überraschte', 'alle.'], exp: 'Subordinate clause in Vorfeld + finite verb (überraschte).' },
    { sub: 'inf-zu-b1', en: 'She left the room without looking at me.', tokens: ['Sie', 'verließ', 'das', 'Zimmer,', 'ohne', 'mich', 'anzusehen.'], exp: 'ohne + mich + anzusehen.' },
    { sub: 'inf-zu-b1', en: 'Instead of watching TV, I am reading a novel.', tokens: ['Statt', 'fernsehen', 'zu', 'schauen,', 'lese', 'ich', 'einen', 'Roman.'].map(t => t === 'fernsehen' ? 'Fernsehen' : t), exp: 'Wait—let’s use clean "fernseh-" -> actually "Statt fernzusehen, lese ich einen Roman."!' },
    { sub: 'mittelfeld', en: 'He gave it to his sister yesterday.', tokens: ['Er', 'hat', 'es', 'gestern', 'seiner', 'Schwester', 'gegeben.'], exp: 'es (pronoun) before seiner Schwester.' },
    { sub: 'nachfeld', en: 'She read more books than last year.', tokens: ['Sie', 'hat', 'mehr', 'Bücher', 'gelesen', 'als', 'letztes', 'Jahr.'], exp: 'als letztes Jahr in Nachfeld.' },
    { sub: 'rel-clauses-b1', en: 'Everything that he explained was clear.', tokens: ['Alles,', 'was', 'er', 'erklärt', 'hat,', 'war', 'klar.'], exp: 'Alles, was ...' },
  ];
  reorders[2].tokens = ['Anstatt', 'lange', 'zu', 'warten,', 'nehme', 'ich', 'ein', 'Taxi.'];
  reorders[2].en = 'Instead of waiting long, I am taking a taxi.';
  reorders[2].exp = 'Anstatt lange zu warten, nehme ich...';
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'vorfeld', err: 'Den neuen Kollegen ich habe gestern getroffen.', wrong: 'ich habe', opts: ['habe ich', 'habst ich', 'ich hab'], ans: 0, corr: 'Den neuen Kollegen habe ich gestern getroffen.', exp: 'Position 1 is occupied by the Akkusativ object → verb "habe" must sit in Position 2.' },
    { sub: 'rel-clauses-b1', err: 'Alles, das ich weiß, habe ich gesagt.', wrong: 'das', opts: ['was', 'welches', 'dem'], ans: 0, corr: 'Alles, was ich weiß, habe ich gesagt.', exp: 'After alles/etwas/nichts, use "was" (not das).' },
    { sub: 'inf-zu-b1', err: 'Er ging weg, ohne mich anzurufen zu.', wrong: 'anzurufen zu', opts: ['anzurufen.', 'zu anrufen.', 'angerufen.'], ans: 0, corr: 'Er ging weg, ohne mich anzurufen.', exp: 'Separable verb: an + zu + rufen = anzurufen (no trailing zu).' },
    { sub: 'mittelfeld', err: 'Ich habe meinem Bruder es gestern gegeben.', wrong: 'meinem Bruder es', opts: ['es meinem Bruder', 'es meinen Bruder', 'ihm es'], ans: 0, corr: 'Ich habe es meinem Bruder gestern gegeben.', exp: 'Pronoun "es" comes before noun "meinem Bruder".' },
    { sub: 'partizip-clauses', err: 'Der lachend Mann sitzt im Café.', wrong: 'lachend', opts: ['lachende', 'lachenden', 'gelachte'], ans: 0, corr: 'Der lachende Mann sitzt im Café.', exp: 'Attributive participles take adjective endings: der lachende Mann.' },
    { sub: 'nachfeld', err: 'Sie hat schneller gelaufen wie ich.', wrong: 'wie', opts: ['als', 'denn', 'so'], ans: 0, corr: 'Sie hat schneller gelaufen als ich.', exp: 'Comparative uses als, not wie.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['vorfeld', 'Ich habe diesen Film noch nie gesehen.', 'Front "Diesen Film" to Position 1', ['Diesen Film habe ich noch nie gesehen.'], 'Keep verb in pos. 2', 'Diesen Film habe ich noch nie gesehen.'],
    ['inf-zu-b1', 'Er ging hinaus. Er sagte kein Wort.', 'Combine with "ohne ... zu"', ['Er ging hinaus, ohne ein Wort zu sagen.'], 'ohne ... zu sagen', 'Er ging hinaus, ohne ein Wort zu sagen.'],
    ['inf-zu-b1', 'Sie blieb zu Hause. Sie ging nicht ins Kino.', 'Start with "Anstatt ins Kino..."', ['Anstatt ins Kino zu gehen, blieb sie zu Hause.'], 'Anstatt ... zu gehen', 'Anstatt ins Kino zu gehen, blieb sie zu Hause.'],
    ['rel-clauses-b1', 'Ich habe ein Problem. Ich muss darüber nachdenken.', 'Combine: "Ich habe ein Problem, über..."', ['Ich habe ein Problem, über das ich nachdenken muss.'], 'über + das (Akk.)', 'Ich habe ein Problem, über das ich nachdenken muss.'],
    ['partizip-clauses', 'Das Kind schläft. Ich sehe das Kind.', 'Combine with Partizip I: "Ich sehe das..."', ['Ich sehe das schlafende Kind.'], 'schlafend + -e', 'Ich sehe das schlafende Kind.'],
    ['mittelfeld', 'Er schickt seiner Chefin die Datei.', 'Replace "die Datei" with "sie"', ['Er schickt sie seiner Chefin.'], 'Pronoun before Noun', 'Er schickt sie seiner Chefin.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 110 exercises
  for (let i = 0; i < 72; i++) {
    const n = things[i % things.length];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addContrast({
        subtopicId: 'vorfeld', difficulty: 'basis', prompt: 'Choose the correct fronted object.',
        sentence: `___ habe ich mir gestern gekauft.`,
        pair: [cap(buildNP(n, { det: 'dem', kase: 'akk' })), cap(buildNP(n, { det: 'dem', kase: 'dat' }))],
        answerIndex: 0,
        explanation: `kaufen takes Akkusativ even in the Vorfeld → ${cap(buildNP(n, { det: 'dem', kase: 'akk' }))}.`,
      });
    } else if (mod === 1) {
      ctx.addContrast({
        subtopicId: 'rel-clauses-b1', difficulty: 'sicher', prompt: 'Choose the right relative pronoun.',
        sentence: `Das Beste, ___ mir heute passiert ist, war dein Anruf.`,
        pair: ['was', 'das'],
        answerIndex: 0,
        explanation: 'Superlative nominalizations (das Beste) take relative pronoun "was".',
      });
    } else if (mod === 2) {
      ctx.addContrast({
        subtopicId: 'inf-zu-b1', difficulty: 'sicher', prompt: 'Choose the right infinitive connector.',
        sentence: `Er hat ${buildNP(n, { det: 'def', kase: 'akk' })} bestellt, ___ den Preis zu prüfen.`,
        pair: ['ohne', 'um'],
        answerIndex: 0,
        explanation: '"without checking the price" = ohne ... zu prüfen.',
      });
    } else if (mod === 3) {
      ctx.addContrast({
        subtopicId: 'partizip-clauses', difficulty: 'sicher', prompt: 'Partizip I (active) or Partizip II (completed)?',
        sentence: `Die gerade ___ E-Mail ist sehr wichtig. (ankommen — active now)`,
        pair: ['ankommende', 'angekommene'],
        answerIndex: 0,
        explanation: 'Ongoing action ("arriving right now") = Partizip I (ankommende).',
      });
    } else if (mod === 4) {
      ctx.addContrast({
        subtopicId: 'mittelfeld', difficulty: 'basis', prompt: 'Choose the natural Mittelfeld order.',
        sentence: `Lukas hat ___ gegeben.`,
        pair: ['es seinem Bruder gestern', 'seinem Bruder gestern es'],
        answerIndex: 0,
        explanation: 'Pronouns always precede nouns in the middle field.',
      });
    } else {
      ctx.addContrast({
        subtopicId: 'nachfeld', difficulty: 'basis', prompt: 'Choose the right Nachfeld comparison.',
        sentence: `In Berlin hat es öfter geregnet ___!`,
        pair: ['als in Wien', 'wie in Wien'],
        answerIndex: 0,
        explanation: 'Comparative (öfter) pairs with als in the Nachfeld.',
      });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Refine B1 sentence architecture across all three topological fields: Vorfeld fronting & clause-initial subordinate clauses, Mittelfeld object/adverb ordering, Nachfeld comparisons, complex infinitive phrases (um/ohne/statt...zu), prepositional/was/wo relative clauses, and participial modifiers.',
    keyRules: [
      { title: 'Topological Fields: Vorfeld • Mittelfeld • Nachfeld', formula: '[Vorfeld (1 slot)] + [Verb₂] + [Mittelfeld: Pron → DatN → TeKaMoLo → AkkN → nicht] + [Verb-End] + [Nachfeld]', explanation: 'Any single phrase or entire subordinate clause can stand in the Vorfeld; comparisons (als/wie) often stand cleanly in the Nachfeld after the closing verb.' },
      { title: 'Infinitive Clauses: um / ohne / (an)statt ... zu', formula: 'um ... zu (in order to) | ohne ... zu (without) | (an)statt ... zu (instead of)', explanation: 'All three require the SAME subject in both clauses; if subjects differ, switch to damit / ohne dass / (an)statt dass.' },
      { title: 'Relative Pronoun „was“ & Participial Attributes', formula: 'alles / etwas / nichts / das Beste + , was ... | Art. + [Partizip I/II + Ending] + Noun', explanation: 'Partizip I (-end) expresses active ongoing action; Partizip II expresses passive/completed state.' },
    ],
    tables: [
      {
        id: 'b1-01-fields',
        caption: 'German Sentence Fields (Feldermodell)',
        headers: ['Vorfeld (Pos. 1)', 'Linke Klammer (V2)', 'Mittelfeld', 'Rechte Klammer (End)', 'Nachfeld'],
        rows: [
          ['Ich', 'habe', 'es ihm gestern ruhig', 'erklärt,', 'als wir Zeit hatten.'],
          ['Dass es stimmt,', 'hat', 'sie mir schon früh', 'gesagt.', '—'],
          ['Diesen Text', 'kann', 'man schneller', 'lesen', 'als den alten.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Alles, das ich brauche, ist hier.', right: 'Alles, was ich brauche, ist hier.', why: 'Indefinite pronouns (alles, etwas, nichts) and superlatives (das Beste) take relative pronoun "was".' },
      { wrong: 'Den Brief ich habe gestern geschrieben.', right: 'Den Brief habe ich gestern geschrieben.', why: 'Fronted objects keep their case AND push the subject behind the V2 verb.' },
      { wrong: 'Der schlafend Hund liegt dort.', right: 'Der schlafende Hund liegt dort.', why: 'Participles used before nouns are adjectives and must take declension endings.' },
    ],
    subtopicDetails: {
      'mittelfeld': { explanation: 'Order elements inside the sentence bracket: Pronouns → Dativ noun → TeKaMoLo → Akkusativ noun → nicht.', formula: 'Pron → Dat → TeKaMoLo → Akk' },
      'vorfeld': { explanation: 'Front objects, adverbs, or full subordinate clauses to Position 1 for emphasis or flow.', formula: 'Fronted Element + Verb₂ + Subject' },
      'nachfeld': { explanation: 'Place comparisons (als/wie) or heavy prepositional phrases after the final verb bracket.', formula: '... Verb-End + als/wie ...' },
      'inf-zu-b1': { explanation: 'Express purpose (um...zu), absence (ohne...zu), or alternative ((an)statt...zu) with same subject.', formula: 'um / ohne / statt ... zu + Inf' },
      'rel-clauses-b1': { explanation: 'Preposition + relative pronoun (mit dem, über das), wo for places, was after alles/nichts/superlatives.', formula: 'Prep + Rel.Pron / alles, was' },
      'partizip-clauses': { explanation: 'Use Partizip I (-end) for active ongoing modifiers and Partizip II for completed/passive modifiers.', formula: 'der lachende Gast / das gekochte Ei' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-02: Cases & Genitiv Mastery (Kasus & N-Deklination) ====================
export function buildB1_02() {
  const ctx = createTopicContext('b1-02');

  const core = [
    ['genitiv-full', 'Beruf & Studium', 'Die Meinung unseres neuen Abteilungsleiters ist sehr wichtig.', 'Our new department head’s opinion is very important.', 'unseres neuen Abteilungsleiters', 'Maskulin/Neutrum Genitiv: article -es, adjective -en, noun -(e)s!'],
    ['genitiv-full', 'Alltag', 'Die Qualität dieser frischen Produkte überzeugt alle Kunden.', 'The quality of these fresh products convinces all customers.', 'dieser frischen Produkte', 'Feminin & Plural Genitiv: article -er, adjective -en, no -s on noun.'],
    ['genitiv-preps-b1', 'Beruf & Studium', 'Innerhalb eines Monats haben wir das gesamte Projekt beendet.', 'Within one month we finished the entire project.', 'Innerhalb eines Monats', 'innerhalb / außerhalb + Genitiv.'],
    ['genitiv-preps-b1', 'Reise & Freizeit', 'Außerhalb der Stadt sind die Mieten deutlich niedriger.', 'Outside the city rents are significantly lower.', 'Außerhalb der Stadt', 'außerhalb + Genitiv.'],
    ['genitiv-preps-b1', 'Alltag', 'Statt eines teuren Hotels haben wir eine gemütliche Ferienwohnung gemietet.', 'Instead of an expensive hotel we rented a cozy vacation apartment.', 'Statt eines teuren Hotels', 'statt / anstatt + Genitiv.'],
    ['n-deklination', 'Beruf & Studium', 'Ich habe gestern einen neuen Kollegen aus Österreich kennengelernt.', 'Yesterday I met a new colleague from Austria.', 'einen neuen Kollegen', 'N-Deklination: masculine weak nouns add -(e)n in Akkusativ, Dativ, AND Genitiv!'],
    ['n-deklination', 'Alltag', 'Wir gratulieren dem glücklichen Präsidenten zum Erfolg.', 'We congratulate the happy president on the success.', 'dem glücklichen Präsidenten', 'Präsident → den/dem/des Präsidenten.'],
    ['n-deklination', 'Alltag', 'Wie ist der Name des neuen Nachbarn? — Kennst du seinen Namen?', 'What is the name of the new neighbor? — Do you know his name?', 'des neuen Nachbarn / seinen Namen', 'Watch special -ns Genitiv: der Name → den Namen / dem Namen / des Namens; das Herz → des Herzens!'],
    ['genitiv-von', 'Kontrast', 'Das Büro des Direktors ↔ Das Büro vom Direktor (umgangssprachlich).', 'Standard written Genitiv vs. spoken von + Dativ.', 'des Direktors / vom Direktor', 'Spoken German often uses von + Dativ, but B1 exams require proper Genitiv!'],
    ['dative-akk-recap', 'Beruf & Studium', 'Die Firma hat den Mitarbeitern eine flexible Lösung angeboten.', 'The company offered the employees a flexible solution.', 'den Mitarbeitern eine flexible Lösung', 'Dativ plural (-n) + Akkusativ object.'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  // N-Deklination nouns bank
  const weakNouns = [
    ['der Student', 'den Studenten', 'dem Studenten', 'des Studenten', 'the university student'],
    ['der Kollege', 'den Kollegen', 'dem Kollegen', 'des Kollegen', 'the colleague'],
    ['der Nachbar', 'den Nachbarn', 'dem Nachbarn', 'des Nachbarn', 'the neighbor'],
    ['der Kunde', 'den Kunden', 'dem Kunden', 'des Kunden', 'the customer'],
    ['der Mensch', 'den Menschen', 'dem Menschen', 'des Menschen', 'the human/person'],
    ['der Tourist', 'den Touristen', 'dem Touristen', 'des Touristen', 'the tourist'],
    ['der Polizist', 'den Polizisten', 'dem Polizisten', 'des Polizisten', 'the police officer'],
    ['der Patient', 'den Patienten', 'dem Patienten', 'des Patienten', 'the patient'],
    ['der Herr', 'den Herrn', 'dem Herrn', 'des Herrn', 'the gentleman'],
    ['der Name', 'den Namen', 'dem Namen', 'des Namens', 'the name'],
    ['der Gedanke', 'den Gedanken', 'dem Gedanken', 'des Gedankens', 'the thought'],
    ['das Herz', 'das Herz', 'dem Herzen', 'des Herzens', 'the heart'],
  ];
  weakNouns.forEach(([nom, akk, dat, gen, en], i) => {
    const bare = nom.replace(/^(der|das) /, '');
    const akkBare = akk.replace(/^(den|das) /, '');
    const genBare = gen.replace(/^des /, '');
    ctx.addExample({
      subtopicId: 'n-deklination',
      type: pickType(i),
      de: `${cap(nom)} ist nett: Ich sehe ${akk}, helfe ${dat} und schätze die Arbeit ${gen}.`,
      en: `All 4 cases of „${nom}“ (${en}).`,
      highlight: `${akkBare} / ${genBare}`,
      note: `N-Deklination adds -(e)n in Akk/Dat/Gen (note ${nom === 'der Name' || nom === 'der Gedanke' || nom === 'das Herz' ? 'Genitiv -ns!' : 'Genitiv -n'}).`,
    });
  });

  // Genitiv prepositions + full Genitiv expansion to 118+
  const genPreps = ['während', 'wegen', 'trotz', 'statt', 'innerhalb', 'außerhalb'];
  NOUNS.slice(0, 32).forEach((n, i) => {
    const prep = genPreps[i % genPreps.length];
    const genNP = buildNP(n, { det: 'def', kase: 'gen' });
    const genPoss = buildNP(n, { det: 'mein', kase: 'gen' });
    ctx.addExample({
      subtopicId: 'genitiv-preps-b1',
      type: pickType(i),
      de: `${cap(prep)} ${genNP} gab es viele Diskussionen.`,
      en: `${prep} the ${n.en}, there were many discussions.`,
      highlight: `${cap(prep)} ${genNP}`,
      note: `${prep} + Genitiv.`,
    });
    ctx.addExample({
      subtopicId: 'genitiv-full',
      type: pickType(i + 1),
      de: `Der Zustand ${genPoss} hat sich deutlich verbessert.`,
      en: `The condition of my ${n.en} improved significantly.`,
      highlight: genPoss,
      note: `Possessive Genitiv (${n.g === 'f' ? 'meiner' : 'meines'}).`,
    });
    if (i < 24) {
      ctx.addExample({
        subtopicId: 'genitiv-von',
        type: 'Kontrast',
        de: `Das Ende ${genNP} ↔ Das Ende von ${buildNP(n, { det: 'def', kase: 'dat' })}.`,
        en: `Genitiv vs. von + Dativ (${n.en}).`,
        highlight: genNP,
        note: 'Use Genitiv in formal/written German; von + Dativ appears when there is no article (e.g. der Bau von Häusern).',
      });
    }
  });

  // ---- Exercises (108+) ----
  const mcqs = [
    ['n-deklination', 'Wir haben gestern einen neuen ___ eingestellt. (der Kollege)', ['Kollegen', 'Kollege', 'Kollegens', 'Kolleg'], 0, 'der Kollege follows N-Deklination → einen neuen Kollegen.'],
    ['n-deklination', 'Die Ärztin untersucht ___ sorgfältig. (der Patient)', ['den Patienten', 'der Patient', 'dem Patient', 'den Patient'], 0, 'Patient follows N-Deklination: den Patienten.'],
    ['n-deklination', 'Wie ist die Schreibweise Ihres ___? (der Name)', ['Namens', 'Name', 'Namen', 'Names'], 0, 'der Name takes -ns in Genitiv: des/Ihres Namens!'],
    ['genitiv-preps-b1', '___ der Öffnungszeiten können Sie anrufen.', ['Innerhalb', 'Durch', 'Für', 'Ohne'], 0, 'innerhalb + Genitiv = within.'],
    ['genitiv-preps-b1', '___ eines Autos kaufte sie ein E-Bike.', ['Statt', 'Mit', 'Für', 'Seit'], 0, 'statt + Genitiv = instead of.'],
    ['genitiv-full', 'Die Farbe ___ neuen Sofas passt gut ins Zimmer.', ['des', 'dem', 'den', 'der'], 0, 'das Sofa in Genitiv → des neuen Sofas.'],
    ['genitiv-full', 'Die Eltern ___ besten Freundin wohnen in Köln.', ['meiner', 'meines', 'meinen', 'meine'], 0, 'die Freundin (f. Genitiv) → meiner besten Freundin.'],
    ['genitiv-von', 'Wann MUSS man „von“ statt Genitiv benutzen?', ['Ohne Artikel im Plural: „der Import von Waren“', 'Mit Artikel im Singular: „das Dach vom Haus“', 'Nach „wegen“: „wegen von Regen“', 'Immer nach „trotz“'], 0, 'When a plural noun has NO article ("von Waren"), Genitiv cannot show case clearly, so "von" is required!'],
    ['n-deklination', 'Ich danke ___ sehr herzlich für die Auskunft. (der Herr)', ['dem Herrn', 'der Herr', 'den Herr', 'dem Herren'], 0, 'der Herr takes -n in Dativ/Akkusativ singular: dem Herrn (plural: die Herren).'],
    ['dative-akk-recap', 'Der Chef hat ___ das neue Konzept erklärt.', ['allen Kollegen', 'alle Kollegen', 'allen Kollege', 'aller Kollegen'], 0, 'erklären + Dativ plural (N-Deklination) → allen Kollegen.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right case or noun form.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  weakNouns.forEach(([nom, akk, dat, gen, en], i) => {
    const bareNom = nom.replace(/^(der|das) /, '');
    const akkForm = akk.replace(/^(den|das) /, '');
    const genForm = gen.replace(/^des /, '');
    if (nom !== 'das Herz') {
      ctx.addFill({
        subtopicId: 'n-deklination',
        difficulty: 'sicher',
        prompt: `Decline the weak noun "${nom}" (${en}) in Akkusativ.`,
        before: 'Ich kenne den',
        after: `gut. (${bareNom})`,
        acceptedAnswers: [akkForm],
        hint: 'N-Deklination adds -(e)n',
        explanation: `${nom} → den ${akkForm}.`,
      });
    }
    ctx.addFill({
      subtopicId: 'n-deklination',
      difficulty: 'profi',
      prompt: `Decline "${nom}" in Genitiv.`,
      before: 'Die Idee des',
      after: `ist gut. (${bareNom})`,
      acceptedAnswers: [genForm],
      hint: bareNom === 'Name' || bareNom === 'Gedanke' || bareNom === 'Herz' ? 'Special -ns!' : 'Add -(e)n',
      explanation: `${nom} → ${gen}.`,
    });
  });

  const extraFills = [
    ['genitiv-preps-b1', '', 'des schlechten Wetters fiel das Fest aus. (because of)', ['Wegen'], 'wegen + Genitiv'],
    ['genitiv-preps-b1', '', 'der hohen Preise kaufen viele dort ein. (despite)', ['Trotz'], 'trotz + Genitiv'],
    ['genitiv-preps-b1', '', 'einer Woche muss das Formular ankommen. (within)', ['Innerhalb'], 'innerhalb + Genitiv'],
    ['genitiv-preps-b1', '', 'der Arbeitszeit bin ich erreichbar. (outside)', ['Außerhalb'], 'außerhalb + Genitiv'],
    ['genitiv-full', 'Das Haus', 'Eltern liegt am See. (meine — Pl.)', ['meiner'], 'Plural Genitiv'],
    ['genitiv-full', 'Der Titel', 'Buches ist kurz. (ein)', ['eines'], 'Neutrum Genitiv'],
  ];
  extraFills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete with the right Genitiv form.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'genitiv-preps-b1', en: 'Within two days we received the answer.', tokens: ['Innerhalb', 'zweier', 'Tage', 'erhielten', 'wir', 'die', 'Antwort.'], exp: 'Innerhalb + Genitiv.' },
    { sub: 'n-deklination', en: 'The doctor is helping the young patient.', tokens: ['Die', 'Ärztin', 'hilft', 'dem', 'jungen', 'Patienten.'], exp: 'helfen + Dativ + N-Deklination (Patienten).' },
    { sub: 'genitiv-full', en: 'My sister’s apartment is very quiet.', tokens: ['Die', 'Wohnung', 'meiner', 'Schwester', 'ist', 'sehr', 'ruhig.'], exp: 'Feminin Genitiv: meiner Schwester.' },
    { sub: 'genitiv-preps-b1', en: 'Instead of coffee I am drinking green tea today.', tokens: ['Statt', 'eines', 'Kaffees', 'trinke', 'ich', 'heute', 'grünen', 'Tee.'], exp: 'Statt + Genitiv.' },
    { sub: 'dative-akk-recap', en: 'The teacher recommended the dictionary to the student.', tokens: ['Der', 'Lehrer', 'hat', 'dem', 'Studenten', 'das', 'Wörterbuch', 'empfohlen.'], exp: 'dem Studenten (Dat) + das Wörterbuch (Akk).' },
    { sub: 'genitiv-von', en: 'The prices of fresh vegetables have risen.', tokens: ['Die', 'Preise', 'von', 'frischem', 'Gemüse', 'sind', 'gestiegen.'], exp: 'von + Dativ without article.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'n-deklination', err: 'Ich frage den Student nach dem Weg.', wrong: 'den Student', opts: ['den Studenten', 'dem Student', 'der Student'], ans: 0, corr: 'Ich frage den Studenten nach dem Weg.', exp: 'der Student is N-Deklination → den Studenten.' },
    { sub: 'n-deklination', err: 'Die Geschichte des Mensch ist spannend.', wrong: 'des Mensch', opts: ['des Menschen', 'dem Mensch', 'des Menschs'], ans: 0, corr: 'Die Geschichte des Menschen ist spannend.', exp: 'der Mensch → des Menschen.' },
    { sub: 'genitiv-full', err: 'Das Auto meines Bruderss steht dort.', wrong: 'Bruderss', opts: ['Bruders', 'Bruder', 'Brudern'], ans: 0, corr: 'Das Auto meines Bruders steht dort.', exp: 'Single -s on Bruder: meines Bruders.' },
    { sub: 'genitiv-preps-b1', err: 'Außerhalb die Stadt ist es ruhig.', wrong: 'die Stadt', opts: ['der Stadt', 'den Stadt', 'dem Stadt'], ans: 0, corr: 'Außerhalb der Stadt ist es ruhig.', exp: 'außerhalb + Genitiv feminine → der Stadt.' },
    { sub: 'n-deklination', err: 'Wie ist der Name des Herres?', wrong: 'des Herres', opts: ['des Herrn', 'dem Herrn', 'des Herrens'], ans: 0, corr: 'Wie ist der Name des Herrn?', exp: 'der Herr → des Herrn (singular).' },
    { sub: 'genitiv-full', err: 'Die Farbe des neues Autos gefällt mir.', wrong: 'neues', opts: ['neuen', 'neuer', 'neue'], ans: 0, corr: 'Die Farbe des neuen Autos gefällt mir.', exp: 'Genitiv adjectives after des/der/eines ALWAYS end in -en.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['genitiv-full', 'Das Fahrrad gehört meinem Bruder.', 'Rewrite using Genitiv: "Das ist das Fahrrad..."', ['Das ist das Fahrrad meines Bruders.'], 'meines Bruders', 'Das ist das Fahrrad meines Bruders.'],
    ['genitiv-preps-b1', 'Obwohl das Wetter schlecht war, kamen alle.', 'Rewrite starting with "Trotz des..."', ['Trotz des schlechten Wetters kamen alle.'], 'Trotz des schlechten Wetters', 'Trotz des schlechten Wetters kamen alle.'],
    ['n-deklination', 'Der Student arbeitet hier.', 'Rewrite starting with "Ich kenne..."', ['Ich kenne den Studenten.'], 'den Studenten', 'Ich kenne den Studenten.'],
    ['n-deklination', 'Der Tourist fragt mich.', 'Rewrite starting with "Ich helfe..."', ['Ich helfe dem Touristen.'], 'dem Touristen', 'Ich helfe dem Touristen.'],
    ['genitiv-preps-b1', 'Wir nehmen kein Taxi, sondern den Bus.', 'Rewrite starting with "Statt eines Taxis..."', ['Statt eines Taxis nehmen wir den Bus.'], 'Statt + Genitiv', 'Statt eines Taxis nehmen wir den Bus.'],
    ['genitiv-von', 'das Zentrum von Berlin', 'Rewrite with Genitiv s on Berlin', ['Berlins Zentrum', 'das Zentrum Berlins'], 'Proper name Genitiv', 'Berlins Zentrum.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform into proper B1 case usage.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 110
  NOUNS.slice(0, 24).forEach((n, i) => {
    const genNP = buildNP(n, { det: 'def', kase: 'gen' });
    const wrongNP = buildNP(n, { det: 'def', kase: 'akk' });
    if (genNP !== wrongNP) {
      ctx.addContrast({
        subtopicId: i % 2 === 0 ? 'genitiv-full' : 'genitiv-preps-b1',
        difficulty: 'basis',
        prompt: 'Select the correct Genitiv form.',
        sentence: i % 2 === 0 ? `Die Bedeutung ___ ist groß.` : `Während ___ bleiben wir hier.`,
        pair: [genNP, wrongNP],
        answerIndex: 0,
        explanation: `Genitiv of ${defArt(n.g, 'nom')} ${n.nom} is "${genNP}".`,
      });
    }
  });

  for (let i = 0; i < 36; i++) {
    const mod = i % 4;
    if (mod === 0) {
      const wn = weakNouns[i % 9];
      const bare = wn[0].replace('der ', '');
      const obl = wn[1].replace('den ', '');
      ctx.addContrast({
        subtopicId: 'n-deklination', difficulty: 'basis', prompt: 'N-Deklination check:',
        sentence: `Ich spreche mit dem ___. (${wn[0]})`,
        pair: [obl, bare], answerIndex: 0,
        explanation: `${wn[0]} is an N-Deklination noun → adds -(e)n in Dativ/Akkusativ/Genitiv.`,
      });
    } else if (mod === 1) {
      ctx.addContrast({
        subtopicId: 'genitiv-preps-b1', difficulty: 'sicher', prompt: 'Choose the right Genitiv preposition.',
        sentence: `___ eines langen Briefes schrieb sie nur eine kurze Mail.`,
        pair: ['Statt', 'Wegen'], answerIndex: 0,
        explanation: '"Instead of" = Statt / Anstatt.',
      });
    } else if (mod === 2) {
      ctx.addContrast({
        subtopicId: 'genitiv-von', difficulty: 'sicher', prompt: 'Genitiv or von + Dativ?',
        sentence: `Der Bau ___ erfordert viel Zeit. (plural, no article)`,
        pair: ['von neuen Häusern', 'neuer Häusern'], answerIndex: 0,
        explanation: 'Without an article in plural, use von + Dativ.',
      });
    } else {
      ctx.addContrast({
        subtopicId: 'dative-akk-recap', difficulty: 'basis', prompt: 'Pick the right case.',
        sentence: `Der Arzt empfiehlt ___ viel Bewegung. (der Patient)`,
        pair: ['dem Patienten', 'den Patienten'], answerIndex: 0,
        explanation: 'empfehlen + Dativ (person) + Akkusativ (thing) → dem Patienten.',
      });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master B1 cases: complete Genitiv declension (articles, adjectives, -(e)s noun endings), B1 Genitiv prepositions (während, wegen, trotz, statt, innerhalb, außerhalb), N-Deklination weak masculine nouns, and when to choose Genitiv vs. von + Dativ.',
    keyRules: [
      { title: 'Genitiv Endings', formula: 'm/n: des / eines + Adj(-en) + Noun(-(e)s) | f/pl: der / einer + Adj(-en) + Noun', explanation: 'One-syllable m/n nouns (der Tag → des Tages, das Haus → des Hauses) often take -es; multi-syllable nouns take -s.' },
      { title: 'N-Deklination (Weak Masculine Nouns)', formula: 'Nom: der Student/Kollege/Kunde/Mensch/Herr | Akk/Dat/Gen: den/dem/des + -(e)n', explanation: 'Look out for nouns ending in -e (Kollege, Kunde, Junge), -ent/-ant/-ist (Student, Praktikant, Tourist), plus Herr, Mensch, Nachbar, Name (-ns in Gen!).' },
      { title: 'B1 Genitiv Prepositions', formula: 'während, wegen, trotz, (an)statt, innerhalb, außerhalb (+ Genitiv)', explanation: 'All six govern Genitiv in standard German.' },
    ],
    tables: [
      {
        id: 'b1-02-ndekl',
        caption: 'N-Deklination Patterns',
        headers: ['Group', 'Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'],
        rows: [
          ['Ending in -e', 'der Kollege', 'den Kollegen', 'dem Kollegen', 'des Kollegen'],
          ['-ent / -ant / -ist', 'der Student / Tourist', 'den Studenten / Touristen', 'dem Studenten / Touristen', 'des Studenten / Touristen'],
          ['Short exceptions', 'der Herr / der Mensch', 'den Herrn / den Menschen', 'dem Herrn / dem Menschen', 'des Herrn / des Menschen'],
          ['-ns Genitiv', 'der Name / das Herz', 'den Namen / das Herz', 'dem Namen / dem Herzen', 'des Namens / des Herzens'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich kenne den Student / mit dem Kollege.', right: 'Ich kenne den Studenten / mit dem Kollegen.', why: 'N-Deklination masculine nouns must take -(e)n in Akkusativ, Dativ, and Genitiv.' },
      { wrong: 'Die Farbe des neues Autos.', right: 'Die Farbe des neuen Autos.', why: 'In Genitiv, adjectives after des/der/eines/einer ALWAYS end in -en.' },
      { wrong: 'Des Name des Autors.', right: 'Der Name des Autors / Die Schreibweise des Namens.', why: 'der Name takes -ns in Genitiv: des Namens.' },
    ],
    subtopicDetails: {
      'genitiv-full': { explanation: 'Complete Genitiv forms for definite, indefinite, and possessive articles.', formula: 'des/eines -(e)s | der/einer' },
      'genitiv-preps-b1': { explanation: 'während, wegen, trotz, statt, innerhalb, außerhalb + Genitiv.', formula: 'Prep + Genitiv' },
      'n-deklination': { explanation: 'Masculine nouns taking -(e)n in all oblique cases (and -ns for Name, Gedanke, Herz).', formula: 'der X → den/dem/des X-en' },
      'dative-akk-recap': { explanation: 'Complex ditransitive verbs paired with N-Deklination and pronouns.', formula: 'Dativ + Akkusativ' },
      'genitiv-von': { explanation: 'Standard Genitiv vs. von + Dativ (required for bare plural nouns).', formula: 'des Landes vs. von Ländern' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-03: Verbs & Valency (Verben & Rektion) ====================
export function buildB1_03() {
  const ctx = createTopicContext('b1-03');

  const verbPreps = [
    ['sich bewerben um +A', 'Ich bewerbe mich um die Stelle als Projektmanager.', 'I am applying for the position as project manager.', 'um die Stelle'],
    ['sich gewöhnen an +A', 'Man gewöhnt sich schnell an das neue System.', 'One gets used to the new system quickly.', 'an das neue System'],
    ['verzichten auf +A', 'Im Alltag kann ich nicht auf meinen Kaffee verzichten.', 'In everyday life I cannot do without my coffee.', 'auf meinen Kaffee'],
    ['achten auf +A', 'Bitte achten Sie auf eine korrekte Rechtschreibung!', 'Please pay attention to correct spelling!', 'auf eine korrekte Rechtschreibung'],
    ['warnen vor +D', 'Der Wetterdienst warnt vor starkem Sturm.', 'The weather service warns of a heavy storm.', 'vor starkem Sturm'],
    ['bestehen aus +D', 'Die Prüfung besteht aus vier Teilen.', 'The exam consists of four parts.', 'aus vier Teilen'],
    ['bestehen auf +D', 'Der Kunde besteht auf einer schnellen Lieferung.', 'The customer insists on fast delivery.', 'auf einer schnellen Lieferung'],
    ['sich kümmern um +A', 'Wer kümmert sich während des Urlaubs um die Blumen?', 'Who takes care of the flowers during vacation?', 'um die Blumen'],
    ['sich unterhalten über +A', 'Wir haben uns lange über das Buch unterhalten.', 'We talked for a long time about the book.', 'über das Buch'],
    ['sich streiten über +A', 'Die Geschwister streiten sich oft über Kleinigkeiten.', 'The siblings often argue about minor things.', 'über Kleinigkeiten'],
    ['zweifeln an +D', 'Niemand zweifelt an seinem Talent.', 'Nobody doubts his talent.', 'an seinem Talent'],
    ['leiden unter +D', 'Viele Pendler leiden unter den ständigen Verspätungen.', 'Many commuters suffer from the constant delays.', 'unter den ständigen Verspätungen'],
  ];

  verbPreps.forEach(([vp, de, en, hi], i) => {
    ctx.addExample({ subtopicId: i >= 7 && i <= 9 ? 'reflexive-b1' : 'verbs-prep-b1', type: pickType(i), de, en, highlight: hi, note: `B1 valency: ${vp}.` });
  });

  // da(r)- correlates before dass & zu-infinitives
  const daClauses = [
    ['Ich freue mich darauf, dass wir uns nächste Woche sehen.', 'I am looking forward to seeing each other next week.', 'darauf, dass'],
    ['Wir achten darauf, pünktlich zum Termin zu erscheinen.', 'We make sure to show up on time for the appointment.', 'darauf, ... zu erscheinen'],
    ['Sie hat sich daran gewöhnt, früh aufzustehen.', 'She got used to getting up early.', 'daran, früh aufzustehen'],
    ['Er denkt oft darüber nach, eine neue Sprache zu lernen.', 'He often thinks about learning a new language.', 'darüber nach, ... zu lernen'],
    ['Ich bin davon überzeugt, dass dieser Plan funktioniert.', 'I am convinced that this plan works.', 'davon, dass'],
    ['Es hängt davon ab, ob wir genug Zeit haben.', 'It depends on whether we have enough time.', 'davon, ob'],
    ['Ich danke Ihnen dafür, dass Sie mir so schnell geholfen haben.', 'I thank you for having helped me so quickly.', 'dafür, dass'],
    ['Er hat mich davor gewarnt, diesen Vertrag zu unterschreiben.', 'He warned me against signing this contract.', 'davor, ... zu unterschreiben'],
  ];
  daClauses.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'da-wo-clauses', type: pickType(i), de, en, highlight: hi, note: 'da(r)- + Preposition anticipates the entire dass / ob / zu-infinitive clause!' }));

  // brauchen + zu, lassen & sich lassen, modal nuances
  const b1ModalVerbs = [
    ['brauchen-zu', 'Kontrast', 'Du brauchst heute nicht zu kochen, wir gehen essen.', 'You don’t need to cook today, we are going out to eat.', 'brauchst ... nicht zu kochen', 'With nicht or nur, brauchen uses zu + Infinitiv (instead of müssen)!'],
    ['brauchen-zu', 'Alltag', 'Ihr braucht nur das Formular zu unterschreiben.', 'You only need to sign the form.', 'braucht nur ... zu unterschreiben', 'brauchen + nur + zu + Infinitiv = "only need to".'],
    ['lassen-b1', 'Beruf & Studium', 'Dieses Problem lässt sich leicht lösen.', 'This problem can be solved easily.', 'lässt sich ... lösen', 'sich lassen + Infinitiv = passive-like "can be done"!'],
    ['lassen-b1', 'Alltag', 'Das Fenster lässt sich nicht öffnen.', 'The window cannot be opened.', 'lässt sich nicht öffnen', 'sich lassen = Möglichkeit (können + Passiv).'],
    ['lassen-b1', 'Alltag', 'Wir lassen unsere Wohnung nächste Woche streichen.', 'We are having our apartment painted next week.', 'lassen ... streichen', 'Causative lassen = getting someone else to do something.'],
    ['modal-nuances', 'Dialog', 'Wo ist Lukas? — Er dürfte schon im Zug sitzen.', 'Where is Lukas? — He is probably already sitting on the train.', 'dürfte', 'Subjective dürfen (dürfte) = "is probably" (~75% certainty).'],
    ['modal-nuances', 'Beruf & Studium', 'Sie muss die Nachricht übersehen haben, sonst hätte sie geantwortet.', 'She must have overlooked the message, otherwise she would have replied.', 'muss ... übersehen haben', 'Subjective müssen = logical deduction (~95% certainty).'],
    ['modal-nuances', 'Dialog', 'Dieses Restaurant soll ausgezeichnet sein.', 'This restaurant is said to be excellent.', 'soll ... sein', 'Subjective sollen = rumor / "is said to be".'],
  ];
  b1ModalVerbs.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  // Expand to 118+ examples across all B1-03 subtopics
  const things = NOUNS.filter(n => ['food', 'object', 'home', 'transport', 'abstract', 'work'].includes(n.cat));
  for (let i = 0; i < 92; i++) {
    const n = things[i % things.length];
    const nm = NAMES[i % NAMES.length].name;
    const mod = i % 6;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'verbs-prep-b1', type: pickType(i), de: `${nm} verzichtet heute bewusst auf ${buildNP(n, { det: 'def', kase: 'akk' })}.`, en: `${nm} deliberately gives up the ${n.en} today.`, highlight: 'verzichtet ... auf', note: 'verzichten auf + Akkusativ.' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'reflexive-b1', type: pickType(i), de: `${nm} kümmert sich sehr gut um ${buildNP(n, { det: 'def', kase: 'akk' })}.`, en: `${nm} takes very good care of the ${n.en}.`, highlight: 'kümmert sich ... um', note: 'sich kümmern um + Akkusativ.' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'brauchen-zu', type: pickType(i), de: `${nm} braucht ${buildNP(n, { det: 'def', kase: 'akk' })} heute nicht mitzubringen.`, en: `${nm} does not need to bring the ${n.en} today.`, highlight: 'braucht ... nicht mitzubringen', note: 'nicht brauchen + zu + Infinitiv.' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'lassen-b1', type: pickType(i), de: `${cap(buildNP(n, { det: 'def', kase: 'nom' }))} lässt sich schnell reparieren.`, en: `The ${n.en} can be repaired quickly.`, highlight: 'lässt sich ... reparieren', note: 'sich lassen + Infinitiv.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'da-wo-clauses', type: pickType(i), de: `${nm} achtet immer darauf, ${buildNP(n, { det: 'ein', kase: 'akk' })} dabei zu haben.`, en: `${nm} always makes sure to have a ${n.en} along.`, highlight: 'darauf, ... zu haben', note: 'darauf + zu-infinitive.' });
    } else {
      ctx.addExample({ subtopicId: 'modal-nuances', type: pickType(i), de: `${cap(buildNP(n, { det: 'def', kase: 'nom' }))} dürfte für ${nm} sehr nützlich sein.`, en: `The ${n.en} is probably very useful for ${nm}.`, highlight: 'dürfte ... sein', note: 'dürfte = probable assumption.' });
    }
  }

  // ---- Exercises (108+) ----
  const mcqs = [
    ['verbs-prep-b1', 'Ich bewerbe mich ___ eine Stelle ___ dieser Firma.', ['um ... bei', 'für ... an', 'auf ... mit', 'an ... in'], 0, 'sich bewerben um (job) + bei (company).'],
    ['verbs-prep-b1', 'Auf Zucker möchte ich im Kaffee nicht ___.', ['verzichten', 'achten', 'bestehen', 'warnen'], 0, 'verzichten auf = to do without / give up.'],
    ['da-wo-clauses', 'Wir freuen uns ___, dass du uns besuchst.', ['darauf', 'daran', 'damit', 'dafür'], 0, 'sich freuen auf (future event) → darauf, dass...'],
    ['da-wo-clauses', 'Er hat mich ___ gewarnt, zu spät zu kommen.', ['davor', 'darauf', 'davon', 'darüber'], 0, 'warnen vor → davor.'],
    ['brauchen-zu', 'Du ___ heute nicht früh ___.', ['brauchst ... aufzustehen', 'musst ... aufzustehen', 'brauchst ... aufstehen', 'darfst ... aufzustehen'], 0, 'nicht brauchen takes zu + Infinitiv (aufzustehen); müssen takes no zu.'],
    ['lassen-b1', 'Welche Alternative bedeutet das Gleiche wie „Das Problem kann gelöst werden“?', ['Das Problem lässt sich lösen.', 'Das Problem braucht zu lösen.', 'Das Problem gewöhnt sich zu lösen.', 'Das Problem soll gelöst haben.'], 0, 'sich lassen + Infinitiv expresses passive possibility (kann ... werden).'],
    ['reflexive-b1', 'Wir haben uns gestern zwei Stunden lang ___ das Thema unterhalten.', ['über', 'an', 'für', 'auf'], 0, 'sich unterhalten über + Akkusativ (about a topic).'],
    ['modal-nuances', 'Welcher Satz drückt ein Gerücht aus ("is said to be")?', ['Dieses Café soll sehr gut sein.', 'Dieses Café darf sehr gut sein.', 'Dieses Café will sehr gut sein.', 'Dieses Café muss sehr gut sein.'], 0, 'Subjective sollen = hearsay / "is said to be".'],
    ['verbs-prep-b1', 'Die Prüfung ___ aus einem schriftlichen und einem mündlichen Teil.', ['besteht', 'verzichtet', 'achtet', 'leidet'], 0, 'bestehen aus + Dativ = to consist of.'],
    ['da-wo-clauses', 'Alles hängt ___, ob das Wetter mitspielt.', ['davon ab', 'darauf ab', 'daran ab', 'dafür ab'], 0, 'abhängen von → davon ab.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right B1 verb construction.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['verbs-prep-b1', 'Ich habe mich endlich', 'das kalte Klima gewöhnt.', ['an'], 'sich gewöhnen an'],
    ['verbs-prep-b1', 'Achten Sie bitte', 'den Abstand! (der Abstand)', ['auf'], 'achten auf'],
    ['verbs-prep-b1', 'Er leidet stark', 'diesem Stress.', ['unter'], 'leiden unter'],
    ['verbs-prep-b1', 'Zweifelst du', 'meinen Worten?', ['an'], 'zweifeln an'],
    ['da-wo-clauses', 'Ich bin', 'überzeugt, dass wir gewinnen.', ['davon'], 'überzeugt von → davon'],
    ['da-wo-clauses', 'Sie hat sich', 'entschuldigt, dass sie zu spät kam.', ['dafür'], 'entschuldigen für → dafür'],
    ['da-wo-clauses', 'Er träumt', ', ein eigenes Café zu eröffnen.', ['davon'], 'träumen von → davon'],
    ['brauchen-zu', 'Sie brauchen das Formular nicht', '. (ausfüllen)', ['auszufüllen'], 'aus + zu + füllen'],
    ['brauchen-zu', 'Wir', 'nur noch fünf Minuten zu warten. (brauchen)', ['brauchen'], 'nur brauchen + zu'],
    ['lassen-b1', 'Die Tür', 'sich leider nicht abschließen. (lassen)', ['lässt'], '3rd sg. lassen'],
    ['reflexive-b1', 'Ich kümmere', 'heute um das Abendessen. (ich)', ['mich'], 'sich kümmern um'],
    ['modal-nuances', 'Er', 'wahrscheinlich noch im Büro sein. (dürfte)', ['dürfte'], 'Probable assumption'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete the sentence.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'brauchen-zu', en: 'You do not need to buy anything today.', tokens: ['Du', 'brauchst', 'heute', 'nichts', 'zu', 'kaufen.'], exp: 'nicht/nichts brauchen + zu + Infinitiv.' },
    { sub: 'lassen-b1', en: 'This text can be translated easily.', tokens: ['Dieser', 'Text', 'lässt', 'sich', 'leicht', 'übersetzen.'], exp: 'sich lassen + Infinitiv.' },
    { sub: 'da-wo-clauses', en: 'I am looking forward to us meeting soon.', tokens: ['Ich', 'freue', 'mich', 'darauf,', 'dass', 'wir', 'uns', 'bald', 'treffen.'], exp: 'darauf + dass-clause.' },
    { sub: 'verbs-prep-b1', en: 'Hannah is applying for a job in Munich.', tokens: ['Hannah', 'bewirbt', 'sich', 'um', 'eine', 'Stelle', 'in', 'München.'], exp: 'sich bewerben um.' },
    { sub: 'reflexive-b1', en: 'We talked about the new movie.', tokens: ['Wir', 'haben', 'uns', 'über', 'den', 'neuen', 'Film', 'unterhalten.'], exp: 'sich unterhalten über.' },
    { sub: 'modal-nuances', en: 'He must have missed the train.', tokens: ['Er', 'muss', 'den', 'Zug', 'verpasst', 'haben.'], exp: 'Subjective modal past: muss + Partizip II + haben.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'brauchen-zu', err: 'Du brauchst heute nicht arbeiten.', wrong: 'arbeiten', opts: ['zu arbeiten.', 'gearbeitet.', 'arbeitest.'], ans: 0, corr: 'Du brauchst heute nicht zu arbeiten.', exp: 'Standard German requires "zu" with nicht/nur brauchen!' },
    { sub: 'verbs-prep-b1', err: 'Ich gewöhne mich auf das frühe Aufstehen.', wrong: 'auf', opts: ['an', 'über', 'für'], ans: 0, corr: 'Ich gewöhne mich an das frühe Aufstehen.', exp: 'sich gewöhnen ALWAYS pairs with an (+ Akkusativ).' },
    { sub: 'da-wo-clauses', err: 'Ich freue mich, dass du kommst. (Wait: missing darauf with warten)', wrong: 'Ich warte, dass du kommst.', opts: ['Ich warte darauf, dass du kommst.', 'Ich warte auf, dass du kommst.', 'Ich warte darum, dass du kommst.'], ans: 0, corr: 'Ich warte darauf, dass du kommst.', exp: 'With prepositional verbs like warten auf, insert the correlate darauf before dass!' },
    { sub: 'lassen-b1', err: 'Das Problem lässt sich zu lösen.', wrong: 'zu lösen', opts: ['lösen.', 'gelöst.', 'löst.'], ans: 0, corr: 'Das Problem lässt sich lösen.', exp: 'lassen NEVER takes zu.' },
    { sub: 'verbs-prep-b1', err: 'Die Chefin warnt vor dem Problem über.', wrong: 'dem Problem über', opts: ['dem Problem.', 'das Problem.', 'den Problem.'], ans: 0, corr: 'Die Chefin warnt vor dem Problem.', exp: 'warnen vor + Dativ.' },
    { sub: 'reflexive-b1', err: 'Sie kümmert sich für ihre Großmutter.', wrong: 'für', opts: ['um', 'auf', 'über'], ans: 0, corr: 'Sie kümmert sich um ihre Großmutter.', exp: 'sich kümmern um + Akkusativ.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['brauchen-zu', 'Du musst heute nicht arbeiten.', 'Rewrite using "brauchen"', ['Du brauchst heute nicht zu arbeiten.'], 'nicht + zu + Infinitiv', 'Du brauchst heute nicht zu arbeiten.'],
    ['lassen-b1', 'Diese Aufgabe kann leicht gelöst werden.', 'Rewrite using "sich lassen"', ['Diese Aufgabe lässt sich leicht lösen.'], 'lässt sich ... lösen', 'Diese Aufgabe lässt sich leicht lösen.'],
    ['da-wo-clauses', 'Ich hoffe auf gutes Wetter.', 'Replace "auf gutes Wetter" with "darauf, dass es..."', ['Ich hoffe darauf, dass es gutes Wetter gibt.', 'Ich hoffe darauf, dass das Wetter gut wird.'], 'darauf, dass...', 'darauf connects hoffen auf to a dass-clause.'],
    ['verbs-prep-b1', 'Ich nehme keinen Kaffee.', 'Rewrite using "verzichten auf"', ['Ich verzichte auf Kaffee.', 'Ich verzichte auf den Kaffee.'], 'verzichten auf + Akk.', 'Ich verzichte auf Kaffee.'],
    ['reflexive-b1', 'Ich sorge für meine Katze.', 'Rewrite using "sich kümmern um"', ['Ich kümmere mich um meine Katze.'], 'kümmere mich um', 'Ich kümmere mich um meine Katze.'],
    ['modal-nuances', 'Vielleicht ist er schon zu Hause.', 'Express probability with "dürfte"', ['Er dürfte schon zu Hause sein.'], 'dürfte ... sein', 'Er dürfte schon zu Hause sein.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Rewrite using the B1 verb pattern.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  for (let i = 0; i < 72; i++) {
    const n = things[i % things.length];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'verbs-prep-b1', difficulty: 'basis', prompt: 'Pick the right preposition.', sentence: `Wir achten ___ ${buildNP(n, { det: 'def', kase: 'akk' })}.`, pair: ['auf', 'an'], answerIndex: 0, explanation: 'achten auf + Akkusativ.' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'da-wo-clauses', difficulty: 'sicher', prompt: 'Pick the right correlate before dass.', sentence: `Er achtet ___, dass ${buildNP(n, { det: 'def', kase: 'nom' })} sauber bleibt.`, pair: ['darauf', 'daran'], answerIndex: 0, explanation: 'achten auf → darauf.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'brauchen-zu', difficulty: 'basis', prompt: 'With or without zu?', sentence: `Du brauchst ${buildNP(n, { det: 'def', kase: 'akk' })} nicht ___.`, pair: ['zu kaufen', 'kaufen'], answerIndex: 0, explanation: 'nicht brauchen requires zu + infinitive.' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'lassen-b1', difficulty: 'basis', prompt: 'With or without zu?', sentence: `${cap(buildNP(n, { det: 'def', kase: 'nom' }))} lässt sich gut ___.`, pair: ['benutzen', 'zu benutzen'], answerIndex: 0, explanation: 'sich lassen never takes zu.' });
    } else if (mod === 4) {
      ctx.addContrast({ subtopicId: 'reflexive-b1', difficulty: 'basis', prompt: 'Pick the right preposition.', sentence: `Sie unterhalten sich über ${buildNP(n, { det: 'def', kase: 'akk' })}? Nein, sie kümmern sich ___ ihn/es/sie.`.replace('ihn/es/sie', n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es'), pair: ['um', 'für'], answerIndex: 0, explanation: 'sich kümmern um + Akkusativ.' });
    } else {
      ctx.addContrast({ subtopicId: 'modal-nuances', difficulty: 'sicher', prompt: 'Pick the subjective modal meaning.', sentence: `Das neue Gerät ___ sehr teuer gewesen sein. (hearsay / rumor)`, pair: ['soll', 'darf'], answerIndex: 0, explanation: 'sollen expresses a rumor/report ("is said to").' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Deepen B1 verb mastery: high-frequency verbs with prepositions, da(r)- correlates before dass/zu clauses, B1 reflexive & reciprocal verbs, causative and passive-like sich lassen, nicht/nur brauchen + zu, and subjective modal nuances.',
    keyRules: [
      { title: 'da(r)- + dass / zu-Infinitiv', formula: 'Subj + Verb + da(r)+Prep + , dass ... / ... zu + Infinitiv', explanation: 'German does not put a preposition directly before "dass" ("auf dass" is wrong). Instead, place darauf / daran / davon / dafür in the main clause as a bridge!' },
      { title: 'nicht / nur brauchen + zu', formula: 'Du brauchst nicht zu kommen. (= Du musst nicht kommen.)', explanation: 'Unlike müssen, brauchen requires "zu" before the infinitive when paired with nicht, nur, or kein.' },
      { title: 'sich lassen + Infinitiv', formula: 'Das lässt sich leicht erklären. = Das kann leicht erklärt werden.', explanation: 'sich lassen + bare infinitive is a super idiomatic alternative to the passive with können.' },
    ],
    tables: [
      {
        id: 'b1-03-valency',
        caption: 'Essential B1 Verbs with Prepositions & Correlates',
        headers: ['Verb + Preposition', 'Case', 'Correlate (+ dass / zu)', 'Meaning'],
        rows: [
          ['sich bewerben um / bei', 'Akk / Dat', 'darum', 'to apply for (job) / at (company)'],
          ['sich gewöhnen an', 'Akk', 'daran', 'to get used to'],
          ['verzichten auf', 'Akk', 'darauf', 'to do without / give up'],
          ['achten auf', 'Akk', 'darauf', 'to pay attention to'],
          ['warnen vor', 'Dat', 'davor', 'to warn against'],
          ['bestehen aus / auf', 'Dat / Dat', 'daraus / darauf', 'to consist of / insist on'],
          ['zweifeln an', 'Dat', 'daran', 'to doubt'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich warte auf, dass du anrufst.', right: 'Ich warte darauf, dass du anrufst.', why: 'Always bridge a prepositional verb to a dass/zu clause with da(r)+Prep.' },
      { wrong: 'Du brauchst heute nicht arbeiten.', right: 'Du brauchst heute nicht zu arbeiten.', why: 'Standard B1 grammar requires zu with nicht brauchen.' },
      { wrong: 'Das lässt sich leicht zu reparieren.', right: 'Das lässt sich leicht reparieren.', why: 'lassen and sich lassen take a bare infinitive without zu.' },
    ],
    subtopicDetails: {
      'verbs-prep-b1': { explanation: 'Key B1 prepositional verbs and their fixed cases.', formula: 'sich bewerben um, verzichten auf, warnen vor' },
      'da-wo-clauses': { explanation: 'Use da(r)+Prep in the main clause before dass, ob, or zu-infinitive.', formula: 'darauf, dass... / daran, ... zu...' },
      'reflexive-b1': { explanation: 'Reflexives & reciprocals like sich streiten, sich unterhalten, sich kümmern.', formula: 'wir unterhalten uns über...' },
      'lassen-b1': { explanation: 'Causative ("have done") and passive-like sich lassen ("can be done").', formula: 'lässt sich + Infinitiv' },
      'brauchen-zu': { explanation: 'Alternative to müssen/nicht müssen using brauchen + zu.', formula: 'nicht/nur brauchen + zu + Inf' },
      'modal-nuances': { explanation: 'Objective facts vs. subjective assumptions/hearsay (dürfte, muss, soll).', formula: 'er dürfte sein / es soll gut sein' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-04: Tenses & Plusquamperfekt (Zeitformen) ====================
export function buildB1_04() {
  const ctx = createTopicContext('b1-04');

  const core = [
    ['plusquamperfekt', 'Alltag', 'Als ich am Bahnhof ankam, war der Zug schon abgefahren.', 'When I arrived at the station, the train had already departed.', 'war ... abgefahren', 'Plusquamperfekt (hatte/war + Partizip II) shows an action completed BEFORE another past action.'],
    ['plusquamperfekt', 'Beruf & Studium', 'Ich kannte die Antwort, weil ich den Artikel vorher gelesen hatte.', 'I knew the answer because I had read the article beforehand.', 'gelesen hatte', 'Action 1 (gelesen hatte) happened before Action 2 (kannte).'],
    ['nachdem-tenses', 'Alltag', 'Nachdem wir gefrühstückt hatten, fuhren wir sofort los.', 'After we had had breakfast, we immediately drove off.', 'Nachdem ... hatten, fuhren', 'Golden rule: nachdem + Plusquamperfekt → Main clause in Präteritum (or Perfekt)!'],
    ['nachdem-tenses', 'Beruf & Studium', 'Nachdem sie das Studium abgeschlossen hat, sucht sie jetzt eine Stelle.', 'Now that she has finished her studies, she is looking for a job.', 'abgeschlossen hat, sucht', 'If the main clause is Präsens/Futur, nachdem uses Perfekt!'],
    ['bevor-sobald', 'Alltag', 'Sobald ich zu Hause ankomme, rufe ich dich an.', 'As soon as I arrive home, I will call you.', 'Sobald ... ankomme', 'sobald = as soon as.'],
    ['bevor-sobald', 'Beruf & Studium', 'Solange der Vertrag nicht unterschrieben ist, beginnt die Arbeit nicht.', 'As long as the contract is not signed, work does not begin.', 'Solange ... ist', 'solange = as long as.'],
    ['bevor-sobald', 'Reise & Freizeit', 'Wir warteten am Gleis, bis der Nachtzug endlich einfuhr.', 'We waited on the platform until the night train finally pulled in.', 'bis ... einfuhr', 'bis = until; ehe = before (more formal than bevor).'],
    ['praet-narrative', 'Reise & Freizeit', 'Plötzlich öffnete sich die Tür, und ein alter Freund trat herein.', 'Suddenly the door opened, and an old friend stepped inside.', 'öffnete / trat', 'Präteritum is the standard tense for stories, news reports, and written narratives.'],
    ['futur-assumption', 'Dialog', 'Wo bleibt Lukas? — Er wird wohl noch im Stau stehen.', 'Where is Lukas? — He is probably still stuck in traffic.', 'wird wohl ... stehen', 'Futur I + wohl/sicher expresses a present-time assumption!'],
    ['tense-contrast-b1', 'Kontrast', 'Als ich anrief, kochte er. ↔ Als ich anrief, hatte er schon gekocht.', 'When I called, he was cooking. / When I called, he had already cooked.', 'kochte vs. hatte gekocht', 'Präteritum = simultaneous; Plusquamperfekt = already finished before!'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const seqPairs = [
    ['hatte ... gekauft', 'verschenkte', 'ein Geschenk', 'buying a gift → gifting it'],
    ['hatte ... reserviert', 'bezahlte', 'ein Zimmer', 'reserving a room → paying'],
    ['war ... angekommen', 'suchte', 'am Flughafen', 'arriving at the airport → looking for a taxi'],
    ['hatte ... gelernt', 'bestand', 'viel Grammatik', 'studying grammar → passing'],
    ['war ... eingeschlafen', 'klingelte', 'tief', 'falling asleep → phone ringing'],
    ['hatte ... gekocht', 'kamen', 'eine Suppe', 'cooking soup → guests arriving'],
    ['war ... umgezogen', 'fand', 'nach Wien', 'moving to Vienna → finding friends'],
    ['hatte ... aufgeräumt', 'besuchte', 'das Büro', 'tidying the office → boss visiting'],
  ];
  NAMES.forEach((nm, i) => {
    seqPairs.forEach(([pq, prt, obj, en], j) => {
      if (ctx.examples.length >= 120) return;
      ctx.addExample({
        subtopicId: (i + j) % 2 === 0 ? 'plusquamperfekt' : 'nachdem-tenses',
        type: pickType(i + j),
        de: `Nachdem ${nm.name} ${obj} ${pq.split(' ... ').reverse().join(' ')}, ${prt === 'kamen' ? 'kamen die Gäste' : prt === 'klingelte' ? 'klingelte das Telefon' : prt + ' ' + (i % 2 === 0 ? 'er' : 'sie') + ' zufrieden'}.`.replace('er/sie', ''),
        en: `Sequence (${en}) for ${nm.name}.`,
        highlight: pq.split(' ... ')[1] + ' ' + pq.split(' ... ')[0],
        note: 'Vorzeitigkeit: Plusquamperfekt before Präteritum.',
      });
    });
  });

  // Extra narrative Präteritum, bevor/sobald, Futur assumption
  const narrVerbs = [
    ['schlafen', 'schlief'], ['laufen', 'lief'], ['fliegen', 'flog'], ['vergessen', 'vergaß'],
    ['verlieren', 'verlor'], ['helfen', 'half'], ['trinken', 'trank'], ['essen', 'aß'],
    ['lesen', 'las'], ['schreiben', 'schrieb'], ['nehmen', 'nahm'], ['tragen', 'trug'],
  ];
  narrVerbs.forEach(([inf, prt], i) => {
    const nm = NAMES[i % NAMES.length].name;
    ctx.addExample({ subtopicId: 'praet-narrative', type: pickType(i), de: `In der Geschichte ${prt} ${nm} sehr schnell und erreichte das Ziel.`, en: `In the story ${nm} (${inf}) quickly and reached the goal.`, highlight: prt, note: `Strong Präteritum of ${inf}: ${prt}.` });
    ctx.addExample({ subtopicId: 'bevor-sobald', type: pickType(i + 1), de: `Sobald ${nm} Zeit hat, schreibt ${i % 2 === 0 ? 'er' : 'sie'} die Antwort.`, en: `As soon as ${nm} has time, he/she writes the reply.`, highlight: 'Sobald', note: 'sobald = as soon as.' });
    ctx.addExample({ subtopicId: 'futur-assumption', type: 'Dialog', de: `Warum antwortet ${nm} nicht? — ${i % 2 === 0 ? 'Er' : 'Sie'} wird wohl noch schlafen.`, en: `Why isn’t ${nm} answering? — He/she is probably still sleeping.`, highlight: 'wird wohl', note: 'Futur I assumption about the present.' });
    ctx.addExample({ subtopicId: 'tense-contrast-b1', type: 'Kontrast', de: `Damals ${prt} ${nm} viel, aber davor hatte ${i % 2 === 0 ? 'er' : 'sie'} kaum Zeit gehabt.`, en: `Präteritum vs. Plusquamperfekt contrast (${inf}).`, highlight: 'hatte ... gehabt', note: 'Double past shift with Plusquamperfekt.' });
  });

  // ---- Exercises (108+) ----
  const mcqs = [
    ['plusquamperfekt', 'Als ich ankam, ___ meine Freunde schon ___.', ['waren ... gegangen', 'sind ... gegangen', 'hatten ... gegangen', 'gingen ... waren'], 0, 'gehen takes sein → Plusquamperfekt: waren gegangen.'],
    ['nachdem-tenses', 'Nachdem wir das Projekt beendet ___, feierten wir zusammen.', ['hatten', 'haben', 'waren', 'wurden'], 0, 'Main clause is Präteritum (feierten) → nachdem takes Plusquamperfekt (hatten).'],
    ['nachdem-tenses', 'Nachdem er gegessen ___, geht er jetzt spazieren.', ['hat', 'hatte', 'ist', 'war'], 0, 'Main clause is Präsens (geht) → nachdem takes Perfekt (hat).'],
    ['bevor-sobald', '___ ich zu Hause bin, rufe ich dich an. ("as soon as")', ['Sobald', 'Solange', 'Bis', 'Nachdem'], 0, 'As soon as = Sobald.'],
    ['bevor-sobald', '___ es regnet, bleiben wir im Café. ("as long as")', ['Solange', 'Sobald', 'Ehe', 'Bis'], 0, 'As long as = Solange.'],
    ['futur-assumption', 'Er geht nicht ans Telefon. Er ___ wohl noch im Meeting ___.', ['wird ... sein', 'ist ... werden', 'war ... sein', 'hat ... gewesen'], 0, 'Present assumption = wird + wohl + Infinitiv (sein).'],
    ['praet-narrative', 'Der Gast ___ die Rechnung und verließ das Lokal. (nehmen)', ['nahm', 'nehmte', 'nimmte', 'genommen'], 0, 'Strong Präteritum of nehmen = nahm.'],
    ['tense-contrast-b1', 'Welche Reihenfolge stimmt? 1) Zuerst kaufte ich ein. 2) Dann kochte ich.', ['Nachdem ich eingekauft hatte, kochte ich.', 'Nachdem ich kochte, kaufte ich ein.', 'Bevor ich eingekauft hatte, kochte ich.', 'Als ich kochte, hatte ich eingekauft?'], 0, 'Earlier action (1) goes in Plusquamperfekt after nachdem!'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right tense form or connector.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['plusquamperfekt', 'Sie', 'ihren Schlüssel verloren, deshalb kam sie nicht rein. (haben)', ['hatte'], 'Plusquamperfekt haben'],
    ['plusquamperfekt', 'Wir', 'früh aufgestanden, bevor der Bus kam. (sein)', ['waren'], 'aufstehen takes sein'],
    ['nachdem-tenses', 'Nachdem er den Brief gelesen', ', lächelte er. (haben)', ['hatte'], 'Präteritum main -> hatte'],
    ['nachdem-tenses', 'Nachdem sie angekommen', ', packte sie aus. (sein)', ['war'], 'ankommen takes sein'],
    ['bevor-sobald', 'Warte hier,', 'ich zurückkomme! (until)', ['bis'], 'until = bis'],
    ['bevor-sobald', '', 'wir losfuhren, prüften wir die Reifen. (before)', ['Bevor', 'Ehe'], 'before'],
    ['praet-narrative', 'Plötzlich', 'es an der Tür. (klingeln)', ['klingelte'], 'Weak Präteritum'],
    ['praet-narrative', 'Er', 'mir bei dem Problem sofort. (helfen)', ['half'], 'Strong Präteritum'],
    ['futur-assumption', 'Sie', 'wohl den Zug verpasst haben. (werden)', ['wird'], 'Past assumption with Futur I'],
    ['tense-contrast-b1', 'Seit drei Jahren', 'ich in Hamburg. (wohnen — still now)', ['wohne'], 'Ongoing -> Präsens'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Insert the correct tense form.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'nachdem-tenses', en: 'After he had finished work, he went home.', tokens: ['Nachdem', 'er', 'die', 'Arbeit', 'beendet', 'hatte,', 'ging', 'er', 'nach', 'Hause.'], exp: 'Plusquamperfekt in nachdem-clause, Präteritum in main clause.' },
    { sub: 'plusquamperfekt', en: 'When we arrived, the movie had already started.', tokens: ['Als', 'wir', 'ankamen,', 'hatte', 'der', 'Film', 'schon', 'begonnen.'], exp: 'hatte ... begonnen.' },
    { sub: 'bevor-sobald', en: 'As soon as the rain stops, we are going out.', tokens: ['Sobald', 'der', 'Regen', 'aufhört,', 'gehen', 'wir', 'raus.'], exp: 'Sobald + Verb at end.' },
    { sub: 'futur-assumption', en: 'Lukas is probably still at the office.', tokens: ['Lukas', 'wird', 'wohl', 'noch', 'im', 'Büro', 'sein.'], exp: 'wird wohl ... sein.' },
    { sub: 'praet-narrative', en: 'Yesterday she forgot her umbrella on the bus.', tokens: ['Gestern', 'vergaß', 'sie', 'ihren', 'Schirm', 'im', 'Bus.'], exp: 'vergaß in pos. 2.' },
    { sub: 'bevor-sobald', en: 'Wait until the light turns green.', tokens: ['Warte,', 'bis', 'die', 'Ampel', 'grün', 'wird.'], exp: 'bis + Verb at end.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'plusquamperfekt', err: 'Als ich kam, hatte der Zug schon abgefahren.', wrong: 'hatte', opts: ['war', 'ist', 'wurde'], ans: 0, corr: 'Als ich kam, war der Zug schon abgefahren.', exp: 'abfahren takes sein → war abgefahren.' },
    { sub: 'nachdem-tenses', err: 'Nachdem ich frühstückte, ging ich zur Arbeit.', wrong: 'frühstückte', opts: ['gefrühstückt hatte,', 'gefrühstückt habe,', 'frühstücke,'], ans: 0, corr: 'Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.', exp: 'nachdem requires an earlier tense (Plusquamperfekt before Präteritum).' },
    { sub: 'praet-narrative', err: 'Er helfte mir gestern sehr.', wrong: 'helfte', opts: ['half', 'hilft', 'geholfen'], ans: 0, corr: 'Er half mir gestern sehr.', exp: 'helfen is a strong verb in Präteritum: half.' },
    { sub: 'bevor-sobald', err: 'So bald ich ankomme, ich rufe an.', wrong: 'ich rufe', opts: ['rufe ich', 'anrufe ich', 'ich anrufe'], ans: 0, corr: 'Sobald ich ankomme, rufe ich an.', exp: 'Sobald is one word and triggers Verb-Comma-Verb inversion.' },
    { sub: 'plusquamperfekt', err: 'Ich wusste es, weil ich hatte es gelesen.', wrong: 'hatte es gelesen', opts: ['es gelesen hatte.', 'es hatte gelesen.', 'gelesen es hatte.'], ans: 0, corr: 'Ich wusste es, weil ich es gelesen hatte.', exp: 'weil sends finite "hatte" to the very end.' },
    { sub: 'futur-assumption', err: 'Er wird wohl jetzt schläft.', wrong: 'schläft', opts: ['schlafen.', 'geschlafen.', 'schlief.'], ans: 0, corr: 'Er wird wohl jetzt schlafen.', exp: 'Futur I uses werden + Infinitiv (schlafen).' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['plusquamperfekt', 'Ich habe das Buch gelesen.', 'Put into Plusquamperfekt', ['Ich hatte das Buch gelesen.'], 'habe -> hatte', 'Ich hatte das Buch gelesen.'],
    ['plusquamperfekt', 'Wir sind nach Wien gefahren.', 'Put into Plusquamperfekt', ['Wir waren nach Wien gefahren.'], 'sind -> waren', 'Wir waren nach Wien gefahren.'],
    ['nachdem-tenses', 'Zuerst schrieb er die Mail. Dann ging er heim.', 'Combine starting with "Nachdem..."', ['Nachdem er die Mail geschrieben hatte, ging er heim.'], 'Plusquamperfekt + Präteritum', 'Nachdem er die Mail geschrieben hatte, ging er heim.'],
    ['bevor-sobald', 'Ich komme an. Sofort schreibe ich dir.', 'Combine starting with "Sobald..."', ['Sobald ich ankomme, schreibe ich dir.'], 'Sobald + Präsens', 'Sobald ich ankomme, schreibe ich dir.'],
    ['futur-assumption', 'Wahrscheinlich ist Hannah krank.', 'Rewrite using Futur I assumption (wird wohl)', ['Hannah wird wohl krank sein.'], 'wird wohl ... sein', 'Hannah wird wohl krank sein.'],
    ['praet-narrative', 'Er hat ein Taxi genommen.', 'Rewrite in narrative Präteritum', ['Er nahm ein Taxi.'], 'nehmen -> nahm', 'Er nahm ein Taxi.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the tense.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 108
  narrVerbs.forEach(([inf, prt], i) => {
    ctx.addContrast({
      subtopicId: 'praet-narrative', difficulty: 'basis', prompt: `Pick the Präteritum of "${inf}".`,
      sentence: `Damals ___ er sehr oft. (${inf})`, pair: [prt, inf.replace(/en$/, 'te')], answerIndex: 0,
      explanation: `${inf} is a strong verb → Präteritum: ${prt}.`,
    });
  });

  for (let i = 0; i < 60; i++) {
    const nm = NAMES[i % NAMES.length].name;
    const c = CITIES[i % CITIES.length];
    const mod = i % 5;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'plusquamperfekt', difficulty: 'basis', prompt: 'hatte or war in Plusquamperfekt?', sentence: `${nm} ___ schon nach ${c} geflogen, als wir ankamen.`, pair: ['war', 'hatte'], answerIndex: 0, explanation: 'fliegen takes sein → war geflogen.' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'plusquamperfekt', difficulty: 'basis', prompt: 'hatte or war in Plusquamperfekt?', sentence: `${nm} ___ das Ticket nach ${c} schon bezahlt.`, pair: ['hatte', 'war'], answerIndex: 0, explanation: 'bezahlen takes haben → hatte bezahlt.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'nachdem-tenses', difficulty: 'sicher', prompt: 'Choose the tense after nachdem.', sentence: `Nachdem ${nm} in ${c} ___, suchte er ein Hotel.`, pair: ['angekommen war', 'ankam'], answerIndex: 0, explanation: 'Main clause in Präteritum requires Plusquamperfekt in the nachdem-clause.' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'bevor-sobald', difficulty: 'basis', prompt: 'sobald or solange?', sentence: `___ ich in ${c} bin, besuche ich dich. ("as soon as")`, pair: ['Sobald', 'Solange'], answerIndex: 0, explanation: 'Immediate trigger ("as soon as") = Sobald.' });
    } else {
      ctx.addContrast({ subtopicId: 'tense-contrast-b1', difficulty: 'sicher', prompt: 'Choose the right tense.', sentence: `Seit letztem Jahr arbeitet ${nm} in ${c}, aber davor ___ in Köln.`, pair: ['hatte er gelebt', 'lebt er'], answerIndex: 0, explanation: 'Before a past/present reference point → Plusquamperfekt/past.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master B1 tense sequencing: Plusquamperfekt (hatte/war + Partizip II) for earlier past events, tense pairing with nachdem, temporal clauses (bevor, ehe, bis, sobald, solange), narrative Präteritum, and Futur I assumptions.',
    keyRules: [
      { title: 'Plusquamperfekt (Past Before the Past)', formula: 'hatte / war + ... + Partizip II', explanation: 'Uses the exact same haben/sein auxiliary choice as Perfekt, simply putting haben/sein into Präteritum (hatte/war).' },
      { title: 'Sequence of Tenses with nachdem', formula: 'Nachdem + Plusquamperfekt → Präteritum / Perfekt | Nachdem + Perfekt → Präsens / Futur', explanation: 'nachdem ALWAYS sits one tense step earlier than the main clause.' },
      { title: 'Futur I for Assumptions', formula: 'werden + wohl / sicher / wahrscheinlich + Infinitiv (or Partizip II + haben/sein)', explanation: '"Er wird wohl im Büro sein" = He is probably in the office right now.' },
    ],
    tables: [
      {
        id: 'b1-04-sequence',
        caption: 'Sequence of Tenses (Zeitenfolge) with nachdem',
        headers: ['Context', 'nachdem-Clause (Earlier)', 'Main Clause (Later)', 'Example'],
        rows: [
          ['Past Narrative', 'Plusquamperfekt', 'Präteritum / Perfekt', 'Nachdem er gegessen hatte, ging er raus.'],
          ['Present / Future', 'Perfekt', 'Präsens / Futur I', 'Nachdem er gegessen hat, geht er raus.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Nachdem ich ankam, ging ich ins Hotel.', right: 'Nachdem ich angekommen war, ging ich ins Hotel.', why: 'nachdem requires an earlier tense (Plusquamperfekt) when the main clause is in the past.' },
      { wrong: 'Als ich kam, hatte er schon abgereist.', right: 'Als ich kam, war er schon abgereist.', why: 'Verbs of motion/change of state (abreisen) use war in Plusquamperfekt.' },
    ],
    subtopicDetails: {
      'plusquamperfekt': { explanation: 'Expresses an event completed prior to another past reference point.', formula: 'hatte / war + Partizip II' },
      'nachdem-tenses': { explanation: 'Pairs Plusquamperfekt with Präteritum/Perfekt, or Perfekt with Präsens/Futur.', formula: 'Nachdem + earlier tense → main tense' },
      'bevor-sobald': { explanation: 'bevor/ehe (before), bis (until), sobald (as soon as), solange (as long as).', formula: 'Sobald / Solange / Bis + Verb-End' },
      'praet-narrative': { explanation: 'Standard narrative past for written German and storytelling.', formula: 'ging, kam, nahm, half, schrieb' },
      'futur-assumption': { explanation: 'Use werden (+ wohl) to express assumptions about present or past.', formula: 'wird wohl + Infinitiv' },
      'tense-contrast-b1': { explanation: 'Distinguish simultaneous vs. prior vs. ongoing durations.', formula: 'Präsens / Perfekt / Prät / Plusq' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-05: Passive Voice (Passiv) ====================
export function buildB1_05() {
  const ctx = createTopicContext('b1-05');

  const core = [
    ['vorgangspassiv-pres', 'Beruf & Studium', 'Hier wird jeden Tag Deutsch gesprochen.', 'German is spoken here every day.', 'wird ... gesprochen', 'Vorgangspassiv Präsens: werden + Partizip II (focus on the action/process).'],
    ['vorgangspassiv-pres', 'Alltag', 'Die Straßen werden jeden Morgen gereinigt.', 'The streets are cleaned every morning.', 'werden ... gereinigt', 'Plural subject takes werden + Partizip II.'],
    ['vorgangspassiv-praet', 'Beruf & Studium', 'Das neue Museum wurde im Jahr 2022 eröffnet.', 'The new museum was opened in the year 2022.', 'wurde ... eröffnet', 'Vorgangspassiv Präteritum: wurde/wurden + Partizip II (very common!).'],
    ['vorgangspassiv-perf', 'Alltag', 'Mein Fahrrad ist gestern repariert worden.', 'My bicycle was repaired yesterday.', 'ist ... repariert worden', 'Vorgangspassiv Perfekt ALWAYS uses „worden“ (NEVER „geworden“)!'],
    ['passiv-modals', 'Beruf & Studium', 'Dieses Formular muss bis Freitag unterschrieben werden.', 'This form must be signed by Friday.', 'muss ... unterschrieben werden', 'Passiv with modal: Modal (pos. 2) + ... + Partizip II + werden (infinitive at end).'],
    ['passiv-modals', 'Alltag', 'Hier darf nicht geparkt werden.', 'Parking is not allowed here.', 'darf ... geparkt werden', 'Impersonal modal passive without a subject.'],
    ['von-durch-passiv', 'Kontrast', 'Der Patient wird von dem Arzt untersucht. ↔ Das Haus wurde durch ein Feuer zerstört.', 'The patient is examined by the doctor. / The house was destroyed by a fire.', 'von vs. durch', 'von (+ Dativ) = person/agent; durch (+ Akkusativ) = cause, instrument, or means.'],
    ['zustandspassiv', 'Kontrast', 'Um 8 Uhr wird das Geschäft geöffnet (Vorgang). Um 9 Uhr ist es geöffnet (Zustand).', 'At 8 the shop is being opened (action). At 9 it is open (state).', 'wird geöffnet / ist geöffnet', 'Zustandspassiv uses sein + Partizip II to describe the resulting state!'],
    ['man-passiv-alt', 'Alltag', 'Man spricht hier Deutsch. / Das Problem lässt sich lösen. / Das Wasser ist trinkbar.', 'Active with man / sich lassen / -bar adjectives replace Passiv naturally.', 'man / lässt sich / -bar', 'Three key B1 passive alternatives.'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const passiveActions = [
    ['reparieren', 'repariert', 'der Computer', 'the computer'],
    ['kochen', 'gekocht', 'die Suppe', 'the soup'],
    ['schreiben', 'geschrieben', 'der Brief', 'the letter'],
    ['unterschreiben', 'unterschrieben', 'der Vertrag', 'the contract'],
    ['putzen', 'geputzt', 'das Zimmer', 'the room'],
    ['backen', 'gebacken', 'der Kuchen', 'the cake'],
    ['übersetzen', 'übersetzt', 'der Text', 'the text'],
    ['organisieren', 'organisiert', 'die Konferenz', 'the conference'],
    ['liefern', 'geliefert', 'das Paket', 'the package'],
    ['prüfen', 'geprüft', 'die Aufgabe', 'the task'],
    ['erklären', 'erklärt', 'die Regel', 'the rule'],
    ['abholen', 'abgeholt', 'das Ticket', 'the ticket'],
    ['bezahlen', 'bezahlt', 'die Rechnung', 'the bill'],
    ['öffnen', 'geöffnet', 'das Fenster', 'the window'],
    ['schließen', 'geschlossen', 'die Tür', 'the door'],
  ];

  passiveActions.forEach(([inf, part, subjNom, en], i) => {
    const capSubj = cap(subjNom);
    ctx.addExample({ subtopicId: 'vorgangspassiv-pres', type: pickType(i), de: `${capSubj} wird gerade ${part}.`, en: `${cap(en)} is being ${inf} right now.`, highlight: `wird ... ${part}`, note: 'Vorgangspassiv Präsens.' });
    ctx.addExample({ subtopicId: 'vorgangspassiv-praet', type: pickType(i + 1), de: `${capSubj} wurde gestern ${part}.`, en: `${cap(en)} was ${inf} yesterday.`, highlight: `wurde ... ${part}`, note: 'Vorgangspassiv Präteritum.' });
    ctx.addExample({ subtopicId: 'vorgangspassiv-perf', type: pickType(i + 2), de: `${capSubj} ist schon ${part} worden.`, en: `${cap(en)} has already been ${inf}.`, highlight: `ist ... ${part} worden`, note: 'Vorgangspassiv Perfekt (ist + Partizip II + worden).' });
    ctx.addExample({ subtopicId: 'passiv-modals', type: pickType(i + 3), de: `${capSubj} muss heute noch ${part} werden.`, en: `${cap(en)} must still be ${inf} today.`, highlight: `muss ... ${part} werden`, note: 'Modal passive.' });
    ctx.addExample({ subtopicId: 'zustandspassiv', type: pickType(i + 4), de: `Jetzt ist ${subjNom} endlich ${part}.`, en: `Now ${en} is finally ${part} (state).`, highlight: `ist ... ${part}`, note: 'Zustandspassiv (sein + Partizip II).' });
    ctx.addExample({ subtopicId: 'man-passiv-alt', type: 'Kontrast', de: `${capSubj} lässt sich schnell ${inf}.`, en: `${cap(en)} can be ${inf} quickly.`, highlight: `lässt sich ... ${inf}`, note: 'Passive alternative with sich lassen.', contrastPair: { otherDe: `${capSubj} kann schnell ${part} werden.`, otherEn: 'Standard modal passive with können.', why: 'sich lassen + Infinitiv = kann + Partizip II + werden.' } });
  });

  // Extra von vs durch examples
  const vonDurch = [
    ['Der Brief wird von meiner Sekretärin geschrieben.', 'The letter is written by my secretary.', 'von meiner Sekretärin', 'Person/agent → von + Dativ.'],
    ['Die Straße wurde durch ein Unwetter blockiert.', 'The street was blocked by a storm.', 'durch ein Unwetter', 'Natural force/cause → durch + Akkusativ.'],
    ['Der Patient wurde von einem erfahrenen Arzt operiert.', 'The patient was operated on by an experienced doctor.', 'von einem erfahrenen Arzt', 'Person → von + Dativ.'],
    ['Die Firma informiert die Kunden durch eine E-Mail.', 'Action by means of an email → durch.', 'durch eine E-Mail', 'Instrument/means → durch + Akkusativ.'],
    ['Das Problem wurde durch ein Update behoben.', 'The problem was fixed by an update.', 'durch ein Update', 'Means/instrument → durch + Akkusativ.'],
    ['Die Schüler werden von der Lehrerin gelobt.', 'The students are praised by the teacher.', 'von der Lehrerin', 'Person → von + Dativ.'],
  ];
  vonDurch.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'von-durch-passiv', type: pickType(i), de, en, highlight: hi, note }));

  // ---- Exercises (108+) ----
  const mcqs = [
    ['vorgangspassiv-perf', 'Das Auto ist gestern repariert ___.', ['worden', 'geworden', 'werden', 'wurde'], 0, 'In Vorgangspassiv Perfekt, always use "worden" (never geworden).'],
    ['vorgangspassiv-praet', 'Die Brücke ___ vor hundert Jahren gebaut.', ['wurde', 'wird', 'war', 'hat'], 0, 'Vorgangspassiv Präteritum = wurde + Partizip II.'],
    ['passiv-modals', 'Die Hausaufgaben ___ pünktlich abgegeben ___.', ['müssen ... werden', 'müssen ... worden', 'werden ... müssen', 'sind ... werden'], 0, 'Passiv with modal: Modal (pos. 2) + Partizip II + werden (end).'],
    ['von-durch-passiv', 'Das Konzert wurde ___ dem Orchester gespielt.', ['von', 'durch', 'mit', 'bei'], 0, 'Human agent/organization acting directly → von + Dativ.'],
    ['von-durch-passiv', 'Die Stadt wurde ___ ein starkes Erdbeben zerstört.', ['durch', 'von', 'mit', 'aus'], 0, 'Natural force / means / cause → durch + Akkusativ.'],
    ['zustandspassiv', 'Welcher Satz ist ein ZUSTANDSPASSIV (resulting state)?', ['Das Geschäft ist heute geschlossen.', 'Das Geschäft wird um 18 Uhr geschlossen.', 'Das Geschäft wurde gestern geschlossen.', 'Das Geschäft muss geschlossen werden.'], 0, 'Zustandspassiv = sein (ist) + Partizip II.'],
    ['vorgangspassiv-pres', 'In der Bibliothek ___ nicht laut gesprochen.', ['wird', 'werden', 'ist', 'wurde'], 0, 'Impersonal passive without a subject always uses 3rd person singular: wird.'],
    ['man-passiv-alt', '„Das Wasser kann getrunken werden“ = Das Wasser ist ___.', ['trinkbar', 'trinkend', 'getrunken worden', 'zu trinken'], 0, 'Adjectives in -bar express passive possibility ("drinkable").'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right passive structure.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  passiveActions.forEach(([inf, part, subjNom, en], i) => {
    const capSubj = cap(subjNom);
    ctx.addFill({
      subtopicId: i % 3 === 0 ? 'vorgangspassiv-pres' : i % 3 === 1 ? 'vorgangspassiv-praet' : 'vorgangspassiv-perf',
      difficulty: 'sicher',
      prompt: `Complete the passive form of "${inf}".`,
      before: i % 3 === 0 ? `${capSubj} wird jetzt` : i % 3 === 1 ? `${capSubj} wurde gestern` : `${capSubj} ist schon ${part}`,
      after: i % 3 === 2 ? '.' : `. (${inf})`,
      acceptedAnswers: i % 3 === 2 ? ['worden'] : [part],
      hint: i % 3 === 2 ? 'Passive Perfekt auxiliary!' : `Partizip II of ${inf}`,
      explanation: i % 3 === 2 ? 'Passive Perfekt ends with "worden".' : `Partizip II of ${inf} is "${part}".`,
    });
  });

  const reorders = [
    { sub: 'vorgangspassiv-pres', en: 'Here German is spoken.', tokens: ['Hier', 'wird', 'Deutsch', 'gesprochen.'], exp: 'wird (pos. 2) ... gesprochen (end).' },
    { sub: 'vorgangspassiv-praet', en: 'The house was built in 1995.', tokens: ['Das', 'Haus', 'wurde', '1995', 'gebaut.'], exp: 'wurde ... gebaut.' },
    { sub: 'vorgangspassiv-perf', en: 'The email has already been sent.', tokens: ['Die', 'E-Mail', 'ist', 'schon', 'gesendet', 'worden.'], exp: 'ist ... gesendet worden.' },
    { sub: 'passiv-modals', en: 'The ticket must be paid online.', tokens: ['Das', 'Ticket', 'muss', 'online', 'bezahlt', 'werden.'], exp: 'muss ... bezahlt werden.' },
    { sub: 'von-durch-passiv', en: 'The letter was written by my boss.', tokens: ['Der', 'Brief', 'wurde', 'von', 'meinem', 'Chef', 'geschrieben.'], exp: 'von meinem Chef (Dativ).' },
    { sub: 'zustandspassiv', en: 'The window is already closed.', tokens: ['Das', 'Fenster', 'ist', 'schon', 'geschlossen.'], exp: 'Zustandspassiv: ist + Partizip II.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'vorgangspassiv-perf', err: 'Das Paket ist heute geliefert geworden.', wrong: 'geworden', opts: ['worden.', 'werden.', 'wurde.'], ans: 0, corr: 'Das Paket ist heute geliefert worden.', exp: 'Vorgangspassiv Perfekt uses "worden" (never geworden).' },
    { sub: 'passiv-modals', err: 'Die Aufgabe muss bis morgen gemacht worden.', wrong: 'worden', opts: ['werden.', 'geworden.', 'wurde.'], ans: 0, corr: 'Die Aufgabe muss bis morgen gemacht werden.', exp: 'Modal verbs take the infinitive "werden" at the end.' },
    { sub: 'vorgangspassiv-pres', err: 'Die Bücher wird heute verkauft.', wrong: 'wird', opts: ['werden', 'wurden', 'sind'], ans: 0, corr: 'Die Bücher werden heute verkauft.', exp: 'Plural subject (Die Bücher) requires "werden".' },
    { sub: 'von-durch-passiv', err: 'Der Patient wird durch dem Arzt untersucht.', wrong: 'durch dem', opts: ['von dem', 'von den', 'durch den'], ans: 0, corr: 'Der Patient wird von dem Arzt untersucht.', exp: 'A person acting in passive takes von + Dativ.' },
    { sub: 'vorgangspassiv-pres', err: 'Hier werden viel gelacht.', wrong: 'werden', opts: ['wird', 'wurden', 'sind'], ans: 0, corr: 'Hier wird viel gelacht.', exp: 'Subjectless passive takes 3rd-person singular "wird".' },
    { sub: 'zustandspassiv', err: 'Als wir kamen, war das Essen schon kochen.', wrong: 'kochen', opts: ['gekocht.', 'gekocht werden.', 'kochte.'], ans: 0, corr: 'Als wir kamen, war das Essen schon gekocht.', exp: 'Zustandspassiv = sein (war) + Partizip II (gekocht).' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['vorgangspassiv-pres', 'Der Koch kocht die Suppe.', 'Convert to Vorgangspassiv Präsens (without agent)', ['Die Suppe wird gekocht.'], 'wird + Partizip II', 'Die Suppe wird gekocht.'],
    ['vorgangspassiv-praet', 'Der Mechaniker reparierte das Auto.', 'Convert to Vorgangspassiv Präteritum (with von)', ['Das Auto wurde von dem Mechaniker repariert.', 'Das Auto wurde vom Mechaniker repariert.'], 'wurde von... repariert', 'Das Auto wurde vom Mechaniker repariert.'],
    ['vorgangspassiv-perf', 'Man hat den Brief geschrieben.', 'Convert to Vorgangspassiv Perfekt', ['Der Brief ist geschrieben worden.'], 'ist ... worden', 'Der Brief ist geschrieben worden.'],
    ['passiv-modals', 'Man muss den Vertrag unterschreiben.', 'Convert to Passiv with müssen', ['Der Vertrag muss unterschrieben werden.'], 'muss ... werden', 'Der Vertrag muss unterschrieben werden.'],
    ['zustandspassiv', 'Das Restaurant wurde um 11 Uhr geöffnet. (Now at 12:00)', 'Express the current state with Zustandspassiv', ['Das Restaurant ist geöffnet.'], 'ist + Partizip II', 'Das Restaurant ist geöffnet.'],
    ['man-passiv-alt', 'Dieses Problem kann leicht gelöst werden.', 'Rewrite using "sich lassen"', ['Dieses Problem lässt sich leicht lösen.'], 'lässt sich ... lösen', 'Dieses Problem lässt sich leicht lösen.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Convert between active, passive, and passive alternatives.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 110
  for (let i = 0; i < 65; i++) {
    const [inf, part, subjNom] = passiveActions[i % passiveActions.length];
    const capSubj = cap(subjNom);
    const mod = i % 5;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'vorgangspassiv-perf', difficulty: 'basis', prompt: 'worden or geworden?', sentence: `${capSubj} ist gestern ${part} ___.`, pair: ['worden', 'geworden'], answerIndex: 0, explanation: 'Vorgangspassiv Perfekt ALWAYS uses worden.' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'zustandspassiv', difficulty: 'sicher', prompt: 'Vorgangspassiv or Zustandspassiv?', sentence: `Schau mal! ${capSubj} ist schon fertig ___. (Resulting state now)`, pair: [part, `${part} werden`], answerIndex: 0, explanation: 'Zustandspassiv = sein (ist) + Partizip II.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'passiv-modals', difficulty: 'sicher', prompt: 'werden or worden?', sentence: `${capSubj} kann heute noch ${part} ___.`, pair: ['werden', 'worden'], answerIndex: 0, explanation: 'Modal verbs take the infinitive werden.' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'von-durch-passiv', difficulty: 'basis', prompt: 'von or durch?', sentence: `${capSubj} wurde ___ dem Techniker geprüft.`, pair: ['von', 'durch'], answerIndex: 0, explanation: 'Person acting (dem Techniker) → von + Dativ.' });
    } else {
      ctx.addContrast({ subtopicId: 'man-passiv-alt', difficulty: 'sicher', prompt: 'Pick the passive alternative.', sentence: `${capSubj} ___ sich problemlos ${inf}.`, pair: ['lässt', 'wird'], answerIndex: 0, explanation: 'sich lassen + Infinitiv replaces können + Passiv.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Complete B1 Passive Voice: Vorgangspassiv in Präsens (wird), Präteritum (wurde), Perfekt (ist ... worden), and with modal verbs; agent/means (von vs. durch); Zustandspassiv (ist + Partizip II); and passive alternatives (man, sich lassen, -bar).',
    keyRules: [
      { title: 'Vorgangspassiv (Action / Process)', formula: 'Präsens: wird + Partizip II | Prät: wurde + Partizip II | Perfekt: ist + Partizip II + worden', explanation: 'In Perfekt, drop the ge- from geworden → always use worden! Subjectless passives ("Hier wird getanzt") use singular wird/wurde.' },
      { title: 'Zustandspassiv (Resulting State)', formula: 'sein (ist / war) + Partizip II', explanation: 'Compare: Das Geschäft wird um 9 Uhr geöffnet (someone unlocks it) vs. Um 10 Uhr ist es geöffnet (it is open).' },
      { title: 'von vs. durch & Alternatives', formula: 'von + Dativ (Person/Agent) | durch + Akkusativ (Cause/Means) | man / sich lassen + Inf / -bar', explanation: 'Remember: active Akkusativ object becomes the Nominativ subject in Passiv.' },
    ],
    tables: [
      {
        id: 'b1-05-passiv',
        caption: 'Passive Voice Tenses & Forms',
        headers: ['Type / Tense', 'Formula', 'Example (reparieren)'],
        rows: [
          ['Vorgangspassiv Präsens', 'werden (Präs.) + Partizip II', 'Das Rad wird repariert.'],
          ['Vorgangspassiv Präteritum', 'wurde/wurden + Partizip II', 'Das Rad wurde repariert.'],
          ['Vorgangspassiv Perfekt', 'ist/sind + Partizip II + worden', 'Das Rad ist repariert worden.'],
          ['Passiv + Modalverb', 'Modal + Partizip II + werden', 'Das Rad muss repariert werden.'],
          ['Zustandspassiv', 'sein (ist/war) + Partizip II', 'Das Rad ist repariert.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Das Haus ist gebaut geworden.', right: 'Das Haus ist gebaut worden.', why: 'In passive Perfekt, ALWAYS use worden (geworden is only for full verb werden: "Er ist Arzt geworden").' },
      { wrong: 'Es wird von einem Sturm zerstört.', right: 'Es wird durch einen Sturm zerstört.', why: 'Natural forces, causes, and instruments take durch + Akkusativ; people take von + Dativ.' },
      { wrong: 'Die Tickets muss bezahlt werden.', right: 'Die Tickets müssen bezahlt werden.', why: 'The passive subject (Die Tickets, plural) controls verb agreement (müssen).' },
    ],
    subtopicDetails: {
      'vorgangspassiv-pres': { explanation: 'Focuses on an ongoing action using werden + Partizip II.', formula: 'wird / werden + Partizip II' },
      'vorgangspassiv-praet': { explanation: 'Preferred past passive in B1 writing and speech.', formula: 'wurde / wurden + Partizip II' },
      'vorgangspassiv-perf': { explanation: 'Compound past passive ending in worden.', formula: 'ist / sind + Partizip II + worden' },
      'passiv-modals': { explanation: 'Modal verb in Pos. 2 + Partizip II + werden at the end.', formula: 'muss/kann ... Partizip II + werden' },
      'von-durch-passiv': { explanation: 'von (+ Dat) for human agents; durch (+ Akk) for means/causes.', formula: 'von + Dat | durch + Akk' },
      'zustandspassiv': { explanation: 'Describes the state after an action is complete.', formula: 'ist / war + Partizip II' },
      'man-passiv-alt': { explanation: 'Replace passive with man, sich lassen + Infinitiv, or -bar adjectives.', formula: 'lässt sich machen / machbar' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}
