import { NOUNS, ADJECTIVES, NAMES, CITIES } from './lexicon.mjs';
import { defArt, indefArt, inflectAdj, buildNP, cap } from './inflect.mjs';
import { createTopicContext } from './builders.mjs';

const TYPES = ['Alltag', 'Dialog', 'Kontrast', 'Beruf & Studium', 'Reise & Freizeit'];
const pickType = (i) => TYPES[i % TYPES.length];

// ==================== B1-06: Konjunktiv II & Wishes (Konjunktiv II B1) ====================
export function buildB1_06() {
  const ctx = createTopicContext('b1-06');

  const core = [
    ['k2-unreal-cond', 'Alltag', 'Wenn ich heute mehr Zeit hätte, würde ich dich besuchen.', 'If I had more time today, I would visit you.', 'hätte, würde ... besuchen', 'Unreal present conditional: wenn ... hätte/wäre/würde + ..., verb₂.'],
    ['k2-unreal-cond', 'Reise & Freizeit', 'Wäre das Wetter besser, gingen wir heute wandern.', 'If the weather were better, we would go hiking today.', 'Wäre ..., gingen wir', 'Conditional without wenn: put Konjunktiv II verb in Position 1!'],
    ['k2-past', 'Alltag', 'Wenn ich das gewusst hätte, wäre ich früher losgefahren.', 'If I had known that, I would have set off earlier.', 'gewusst hätte, wäre ... losgefahren', 'Past Konjunktiv II: hätte / wäre + Partizip II!'],
    ['k2-past', 'Beruf & Studium', 'Ohne deine Hilfe hätte ich die Prüfung nicht bestanden.', 'Without your help I would not have passed the exam.', 'hätte ... bestanden', 'Past regret or counterfactual condition.'],
    ['k2-modals-past', 'Alltag', 'Du hättest mir das gestern sagen sollen!', 'You should have told me that yesterday!', 'hättest ... sagen sollen', 'Past modal Konjunktiv II uses double infinitive: hätte + Infinitiv + Modalverb!'],
    ['k2-modals-past', 'Beruf & Studium', 'Wir hätten das Projekt schon letzte Woche beenden können.', 'We could have finished the project already last week.', 'hätten ... beenden können', 'ALWAYS use hätte (never wäre!) with double-infinitive modals!'],
    ['k2-als-ob', 'Alltag', 'Er tut so, als ob er alles verstehen würde.', 'He acts as if he understood everything.', 'als ob ... verstehen würde', 'als ob ("as if") sends the Konjunktiv II verb to the end.'],
    ['k2-als-ob', 'Beruf & Studium', 'Sie spricht so ruhig, als ob nichts passiert wäre.', 'She speaks so calmly as if nothing had happened.', 'als ob ... passiert wäre', 'als ob with past Konjunktiv II (wäre passiert).'],
    ['k2-wishes-b1', 'Alltag', 'Hätte ich doch bloß meinen Regenschirm mitgenommen!', 'If only I had brought my umbrella along!', 'Hätte ... doch bloß ... mitgenommen', 'Past unreal wish uses doch/bloß/nur with Konjunktiv II.'],
    ['k2-polite-b1', 'Beruf & Studium', 'Dürfte ich Sie um eine kurze Rückmeldung bitten?', 'Might I ask you for brief feedback?', 'Dürfte ich', 'Dürfte ich / Könnten Sie / Wären Sie so freundlich...'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const condPairs = [
    ['mehr Geld haben', 'ein Haus kaufen', 'hätte', 'würde ... kaufen'],
    ['in Berlin wohnen', 'oft ins Theater gehen', 'wohnen würde', 'würde ... gehen'],
    ['besser Deutsch sprechen', 'in Wien arbeiten', 'sprechen würde', 'würde ... arbeiten'],
    ['ein Auto besitzen', 'ans Meer fahren', 'besäße', 'würde ... fahren'],
    ['genug Urlaub bekommen', 'nach Japan fliegen', 'bekäme', 'würde ... fliegen'],
    ['heute frei haben', 'lange schlafen', 'hätte', 'würde ... schlafen'],
  ];
  NAMES.forEach((nm, ni) => {
    condPairs.forEach(([cond, res, v1, v2], ci) => {
      if (ctx.examples.length >= 120) return;
      const subj = ni % 2 === 0 ? 'er' : 'sie';
      ctx.addExample({
        subtopicId: (ni + ci) % 2 === 0 ? 'k2-unreal-cond' : 'k2-wishes-b1',
        type: pickType(ni + ci),
        de: (ni + ci) % 2 === 0
          ? `Wenn ${nm.name} ${cond.replace('haben', 'hätte').replace('wohnen', 'wohnte').replace('sprechen', 'spräche').replace('besitzen', 'besäße').replace('bekommen', 'bekäme')}, ${v2.replace(' ... ', ' ' + subj + ' ')}.`
          : `Wenn ${nm.name} doch nur ${cond.replace('haben', 'hätte').replace('wohnen', 'wohnen würde').replace('sprechen', 'sprechen würde').replace('besitzen', 'hätte').replace('bekommen', 'bekommen würde')}!`,
        en: `Unreal conditional / wish (${nm.name}: ${cond}).`,
        highlight: 'Wenn',
        note: 'Konjunktiv II expresses unreal conditions and wishes.',
      });
    });
  });

  // Past Konjunktiv II & modals & als ob & polite expansion
  const pastPartList = [
    ['hat', 'gekauft', 'hätte', 'gekauft'], ['ist', 'gefahren', 'wäre', 'gefahren'],
    ['hat', 'gesagt', 'hätte', 'gesagt'], ['ist', 'geblieben', 'wäre', 'geblieben'],
    ['hat', 'gefunden', 'hätte', 'gefunden'], ['ist', 'gekommen', 'wäre', 'gekommen'],
    ['hat', 'gelesen', 'hätte', 'gelesen'], ['ist', 'aufgestanden', 'wäre', 'aufgestanden'],
  ];
  pastPartList.forEach(([, part, k2Aux], i) => {
    const nm = NAMES[i % NAMES.length].name;
    const c = CITIES[i % CITIES.length];
    ctx.addExample({ subtopicId: 'k2-past', type: pickType(i), de: `${nm} ${k2Aux} gestern beinahe in ${c} ${part}.`, en: `${nm} would almost have ${part} in ${c} yesterday.`, highlight: `${k2Aux} ... ${part}`, note: 'Past Konjunktiv II: hätte/wäre + Partizip II.' });
    ctx.addExample({ subtopicId: 'k2-modals-past', type: pickType(i + 1), de: `${nm} hätte das in ${c} wirklich besser machen ${i % 2 === 0 ? 'können' : 'sollen'}.`, en: `${nm} could/should have done that better in ${c}.`, highlight: `hätte ... machen ${i % 2 === 0 ? 'können' : 'sollen'}`, note: 'Double infinitive at end of clause.' });
    ctx.addExample({ subtopicId: 'k2-als-ob', type: pickType(i + 2), de: `${nm} tut so, als ob ${i % 2 === 0 ? 'er' : 'sie'} noch nie in ${c} gewesen wäre.`, en: `${nm} acts as if he/she had never been to ${c}.`, highlight: 'als ob ... gewesen wäre', note: 'als ob + Konjunktiv II.' });
    ctx.addExample({ subtopicId: 'k2-polite-b1', type: 'Dialog', de: `Wären Sie so freundlich, mir die Unterlagen für ${c} zuzusenden?`, en: `Would you be so kind as to send me the documents for ${c}?`, highlight: 'Wären Sie so freundlich', note: 'Formal polite B1 request.' });
  });

  // ---- Exercises (108+) ----
  const mcqs = [
    ['k2-past', 'Wenn ich das früher gewusst ___, ___ ich nicht gekommen.', ['hätte ... wäre', 'habe ... bin', 'hätte ... würde', 'wäre ... hätte'], 0, 'Past Konjunktiv II: wissen takes hätte, kommen takes wäre.'],
    ['k2-modals-past', 'Du ___ mich gestern anrufen ___!', ['hättest ... sollen', 'hättest ... gesollt', 'wärst ... sollen', 'solltest ... haben'], 0, 'Past modal Konjunktiv II ALWAYS uses hätte + Infinitiv + Modal-Infinitiv (double infinitive!).'],
    ['k2-modals-past', 'Wir ___ pünktlich ankommen ___, aber der Zug fiel aus.', ['hätten ... können', 'wären ... können', 'hätten ... gekonnt', 'könnten ... sein'], 0, 'Even with ankommen (sein verb!), double-infinitive modals use HÄTTEN: hätten ankommen können!'],
    ['k2-als-ob', 'Er sieht aus, als ob er drei Tage nicht geschlafen ___.', ['hätte', 'hat', 'wäre', 'würde'], 0, 'als ob takes Konjunktiv II (schlafen → hätte geschlafen).'],
    ['k2-unreal-cond', '___ ich ein Auto, könnte ich schneller fahren.', ['Hätte', 'Wenn hätte', 'Habe', 'Würde haben'], 0, 'When omitting "wenn", place the Konjunktiv II verb directly in Position 1.'],
    ['k2-wishes-b1', 'Wenn es doch heute nicht regnen ___!', ['würde', 'wird', 'werde', 'hatte'], 0, 'Present unreal wish: Wenn ... doch ... würde!'],
    ['k2-polite-b1', '___ es Ihnen möglich, den Termin auf Dienstag zu verschieben?', ['Wäre', 'Ist', 'Wird', 'Hätte'], 0, 'Formal polite hedging: Wäre es Ihnen möglich...?'],
    ['k2-past', 'Sie ___ gestern beinahe den Flug verpasst.', ['hätte', 'wäre', 'hatte', 'würde'], 0, 'verpassen takes haben → hätte verpasst.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right B1 Konjunktiv II form.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['k2-past', 'Wenn du gefragt', ', hätte ich dir geholfen. (haben)', ['hättest'], 'du + hätte-'],
    ['k2-past', 'Ohne das Taxi', 'wir zu spät gekommen. (sein)', ['wären'], 'kommen takes wäre'],
    ['k2-modals-past', 'Ich', 'früher aufstehen müssen. (haben)', ['hätte'], 'Double infinitive uses hätte!'],
    ['k2-modals-past', 'Du hättest das Wort nachschlagen', '. (können)', ['können'], 'Double infinitive: nachschlagen können'],
    ['k2-als-ob', 'Sie lächelt, als', 'sie das Ergebnis schon kennen würde.', ['ob'], 'als ob'],
    ['k2-unreal-cond', 'Wenn ich du', ', würde ich sofort zusagen. (sein)', ['wäre'], 'ich + wäre'],
    ['k2-wishes-b1', '', 'ich doch damals mehr geübt! (haben)', ['Hätte'], 'Wish without wenn'],
    ['k2-polite-b1', '', 'Sie so nett, das Fenster zu schließen? (sein)', ['Wären'], 'Polite formal request'],
    ['k2-unreal-cond', 'Er', 'gern mitkommen, wenn er Zeit hätte. (würde)', ['würde'], 'er + würde'],
    ['k2-past', 'Das', 'ich nie gedacht! (haben)', ['hätte'], 'ich + hätte'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete the Konjunktiv II sentence.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'k2-past', en: 'If I had known that, I would have stayed.', tokens: ['Wenn', 'ich', 'das', 'gewusst', 'hätte,', 'wäre', 'ich', 'geblieben.'], exp: 'Past conditional: gewusst hätte, wäre ich geblieben.' },
    { sub: 'k2-modals-past', en: 'You should have called me earlier.', tokens: ['Du', 'hättest', 'mich', 'früher', 'anrufen', 'sollen.'], exp: 'hättest ... anrufen sollen.' },
    { sub: 'k2-als-ob', en: 'He acts as if he knew everything.', tokens: ['Er', 'tut', 'so,', 'als', 'ob', 'er', 'alles', 'wüsste.'], exp: 'als ob + ... + Konjunktiv II.' },
    { sub: 'k2-wishes-b1', en: 'If only I had taken the key along!', tokens: ['Hätte', 'ich', 'doch', 'nur', 'den', 'Schlüssel', 'mitgenommen!'], exp: 'Hätte ich doch nur...' },
    { sub: 'k2-unreal-cond', en: 'Had I time, I would help you.', tokens: ['Hätte', 'ich', 'Zeit,', 'würde', 'ich', 'dir', 'helfen.'], exp: 'V1 conditional without wenn.' },
    { sub: 'k2-polite-b1', en: 'Would you be so kind as to wait briefly?', tokens: ['Wären', 'Sie', 'so', 'freundlich,', 'kurz', 'zu', 'warten?'], exp: 'Wären Sie so freundlich...' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'k2-modals-past', err: 'Ich wäre gestern früher gehen müssen.', wrong: 'wäre', opts: ['hätte', 'bin', 'wurde'], ans: 0, corr: 'Ich hätte gestern früher gehen müssen.', exp: 'Modal double infinitives ALWAYS use hätte (even with gehen/fahren/bleiben!).' },
    { sub: 'k2-modals-past', err: 'Du hättest das machen gekonnt.', wrong: 'gekonnt', opts: ['können.', 'könnte.', 'konnte.'], ans: 0, corr: 'Du hättest das machen können.', exp: 'Use the bare modal infinitive (können, müssen, sollen) at the end, not gekonnt.' },
    { sub: 'k2-past', err: 'Wenn er pünktlich gewesen hätte, ...', wrong: 'gewesen hätte', opts: ['gewesen wäre,', 'wäre gewesen,', 'gewest wäre,'], ans: 0, corr: 'Wenn er pünktlich gewesen wäre, ...', exp: 'sein forms past Konjunktiv II with wäre (gewesen wäre).' },
    { sub: 'k2-als-ob', err: 'Sie spricht, als ob sie weiß alles.', wrong: 'weiß alles', opts: ['alles wüsste.', 'alles weiß.', 'wüsste alles.'], ans: 0, corr: 'Sie spricht, als ob sie alles wüsste.', exp: 'als ob sends the Konjunktiv II verb to the end.' },
    { sub: 'k2-unreal-cond', err: 'Wenn ich mehr Geld hätte, ich würde reisen.', wrong: 'ich würde', opts: ['würde ich', 'werde ich', 'ich werde'], ans: 0, corr: 'Wenn ich mehr Geld hätte, würde ich reisen.', exp: 'Verb-Comma-Verb inversion after the wenn-clause.' },
    { sub: 'k2-wishes-b1', err: 'Wenn ich doch nur mehr Zeit hatte!', wrong: 'hatte', opts: ['hätte!', 'habe!', 'würde haben!'], ans: 0, corr: 'Wenn ich doch nur mehr Zeit hätte!', exp: 'Unreal wishes require Konjunktiv II (hätte, with Umlaut).' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['k2-past', 'Ich habe den Bus verpasst.', 'Express as past regret: "Ich ... den Bus fast ...!"', ['Ich hätte den Bus fast verpasst.'], 'hätte ... verpasst', 'Ich hätte den Bus fast verpasst.'],
    ['k2-past', 'Wir sind zu spät gekommen.', 'Put into past Konjunktiv II: "Sonst ... wir zu spät ..."', ['Sonst wären wir zu spät gekommen.'], 'wären ... gekommen', 'Sonst wären wir zu spät gekommen.'],
    ['k2-modals-past', 'Du musstest gestern arbeiten.', 'Rewrite as past advice: "Du ... gestern nicht arbeiten ..."', ['Du hättest gestern nicht arbeiten müssen.'], 'hättest ... arbeiten müssen', 'Du hättest gestern nicht arbeiten müssen.'],
    ['k2-unreal-cond', 'Wenn ich Zeit hätte, käme ich mit.', 'Omit "Wenn" (start with Verb)', ['Hätte ich Zeit, käme ich mit.'], 'Hätte ich Zeit, ...', 'Hätte ich Zeit, käme ich mit.'],
    ['k2-wishes-b1', 'Ich habe heute leider keine Zeit.', 'Express wish: "Hätte ich heute doch nur..."', ['Hätte ich heute doch nur Zeit!'], 'Hätte ... doch nur', 'Hätte ich heute doch nur Zeit!'],
    ['k2-polite-b1', 'Schicken Sie mir bitte die Rechnung!', 'Soften with "Könnten Sie mir bitte..."', ['Könnten Sie mir bitte die Rechnung schicken?'], 'Könnten Sie ... schicken?', 'Könnten Sie mir bitte die Rechnung schicken?'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform into B1 Konjunktiv II.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  for (let i = 0; i < 66; i++) {
    const nm = NAMES[i % NAMES.length].name;
    const c = CITIES[i % CITIES.length];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'k2-past', difficulty: 'basis', prompt: 'hätte or wäre?', sentence: `${nm} ___ fast nach ${c} geflogen.`, pair: ['wäre', 'hätte'], answerIndex: 0, explanation: 'fliegen takes sein → wäre geflogen.' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'k2-past', difficulty: 'basis', prompt: 'hätte or wäre?', sentence: `${nm} ___ das Ticket nach ${c} fast vergessen.`, pair: ['hätte', 'wäre'], answerIndex: 0, explanation: 'vergessen takes haben → hätte vergessen.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'k2-modals-past', difficulty: 'sicher', prompt: 'hätte or wäre with double infinitive?', sentence: `${nm} ___ gestern nach ${c} fahren können.`, pair: ['hätte', 'wäre'], answerIndex: 0, explanation: 'ALL double-infinitive modals use hätte (never wäre!).' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'k2-als-ob', difficulty: 'sicher', prompt: 'Indicative or Konjunktiv II after als ob?', sentence: `Er spricht, als ob er in ${c} geboren ___.`, pair: ['wäre', 'ist'], answerIndex: 0, explanation: 'als ob takes Konjunktiv II (wäre).' });
    } else if (mod === 4) {
      ctx.addContrast({ subtopicId: 'k2-unreal-cond', difficulty: 'basis', prompt: 'Real (wenn + Indikativ) or Unreal (Konjunktiv II)?', sentence: `Wenn ich im Lotto gewänne, ___ ich eine Wohnung in ${c}.`, pair: ['kaufte / würde kaufen', 'kaufe'], answerIndex: 0, explanation: 'Unreal condition requires Konjunktiv II in both clauses.' });
    } else {
      ctx.addContrast({ subtopicId: 'k2-polite-b1', difficulty: 'basis', prompt: 'Choose the polite B1 form.', sentence: `___ Sie mir bitte eine kurze Bestätigung für ${c} senden?`, pair: ['Könnten', 'Konnten'], answerIndex: 0, explanation: 'Polite request uses Konjunktiv II Könnten.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master B1 Konjunktiv II: unreal present & V1 conditionals (without wenn), past Konjunktiv II (hätte/wäre + Partizip II), past modal double-infinitives (hätte machen können), unreal comparisons with als ob, wishes, and formal diplomacy.',
    keyRules: [
      { title: 'Konjunktiv II of the Past', formula: 'hätte / wäre + ... + Partizip II', explanation: 'Expresses missed opportunities, counterfactuals, and regrets ("Wenn ich früher gekommen wäre, hätte ich ihn getroffen").' },
      { title: 'Past Modals: Always hätte + Double Infinitive!', formula: 'hätte / hättest / hätten + Infinitiv + Modal-Infinitiv (können, müssen, sollen)', explanation: 'Even with sein-verbs like gehen or fahren, double-infinitive modals ALWAYS take hätte: "Ich hätte gehen müssen".' },
      { title: 'als ob & V1 Conditionals', formula: '..., als ob + Subj + ... + Konj. II | [Konj. II Verb₁] + Subj ..., [Konj. II Verb₂]...', explanation: 'Omit wenn by placing the Konjunktiv II verb in Position 1: "Hätte ich Zeit, würde ich kommen."' },
    ],
    tables: [
      {
        id: 'b1-06-past',
        caption: 'Present vs. Past Konjunktiv II',
        headers: ['Type', 'Structure', 'Example'],
        rows: [
          ['Unreal Present', 'hätte / wäre / würde + Infinitiv', 'Wenn ich Zeit hätte, würde ich kochen.'],
          ['Unreal Past', 'hätte / wäre + Partizip II', 'Wenn ich Zeit gehabt hätte, hätte ich gekocht.'],
          ['Past Modal', 'hätte + Infinitiv + Modal-Infinitiv', 'Ich hätte früher aufstehen sollen.'],
          ['als ob (Unreal)', 'als ob + ... + Konjunktiv II (End)', 'Er tut so, als ob er alles wüsste.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich wäre gestern kommen müssen.', right: 'Ich hätte gestern kommen müssen.', why: 'Double infinitives always take hätte as the auxiliary, never wäre.' },
      { wrong: 'Du hättest mir helfen gekonnt.', right: 'Du hättest mir helfen können.', why: 'Use the modal infinitive (können), not the Partizip II (gekonnt).' },
      { wrong: 'Wenn ich reich bin, würde ich reisen.', right: 'Wenn ich reich wäre, würde ich reisen.', why: 'Unreal conditionals use Konjunktiv II in BOTH clauses.' },
    ],
    subtopicDetails: {
      'k2-unreal-cond': { explanation: 'Hypothetical present/future conditions with wenn or V1 verb-first inversion.', formula: 'Wenn ... hätte/wäre, ... würde' },
      'k2-past': { explanation: 'Counterfactual past events using hätte/wäre + Partizip II.', formula: 'hätte/wäre + Partizip II' },
      'k2-modals-past': { explanation: 'Regrets and past possibilities with hätte + double infinitive.', formula: 'hätte + Inf + können/müssen/sollen' },
      'k2-als-ob': { explanation: 'Unreal "as if" clauses with Konjunktiv II at the end.', formula: '..., als ob + S + ... + K2' },
      'k2-wishes-b1': { explanation: 'Present and past unreal wishes reinforced with doch, nur, bloß.', formula: 'Hätte ich doch nur...!' },
      'k2-polite-b1': { explanation: 'Diplomatic workplace and formal requests.', formula: 'Wären Sie so freundlich / Dürfte ich...' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-07: Subordinate & Infinitive Clauses (Nebensätze B1) ====================
export function buildB1_07() {
  const ctx = createTopicContext('b1-07');

  const core = [
    ['kausal-da-weil', 'Beruf & Studium', 'Da ich morgen eine wichtige Präsentation habe, bereite ich heute alles vor.', 'Since I have an important presentation tomorrow, I am preparing everything today.', 'Da ... habe', 'da introduces a KNOWN/given reason and very often stands at the start of the sentence.'],
    ['konzessiv-obwohl', 'Alltag', 'Obwohl der Wecker klingelte, blieb er noch zehn Minuten liegen. / Er war müde, dennoch arbeitete er weiter.', 'Although the alarm rang, he stayed in bed. / He was tired; nevertheless he kept working.', 'Obwohl / dennoch', 'obwohl = subordinating (verb end); trotzdem / dennoch = Pos. 1 adverb (V2 inversion).'],
    ['konditional-falls', 'Beruf & Studium', 'Falls es morgen regnet, verlegen wir das Treffen nach drinnen.', 'In case it rains tomorrow, we will move the meeting indoors.', 'Falls ... regnet', 'falls / sofern = "in case / provided that" (pure condition, unlike temporal wenn).'],
    ['konsekutiv-sodass', 'Alltag', 'Der Zug hatte Verspätung, sodass ich den Anschluss verpasst habe.', 'The train was delayed, so that I missed the connection.', 'sodass ... verpasst habe', 'sodass / so dass states the result/consequence.'],
    ['konsekutiv-sodass', 'Alltag', 'Es war so laut, dass ich kein Wort verstehen konnte.', 'It was so loud that I could not understand a word.', 'so laut, dass', 'so + Adjective/Adverb + , dass ... expresses degree + result.'],
    ['ohne-statt-zu', 'Kontrast', 'Er ging, ohne sich zu verabschieden. ↔ Er ging, ohne dass wir es merkten.', 'Same subject (ohne...zu) vs. different subjects (ohne dass).', 'ohne...zu vs. ohne dass', 'Same subject → ohne ... zu; different subjects → ohne dass!'],
    ['ohne-statt-zu', 'Kontrast', 'Statt zu lernen, schaut er Videos. ↔ Anstatt dass er lernt, helfen wir ihm.', 'Same subject ((an)statt...zu) vs. different subjects ((an)statt dass).', 'statt...zu vs. statt dass', 'Same subject → (an)statt ... zu; different subjects → (an)statt dass.'],
    ['indem', 'Beruf & Studium', 'Man lernt am schnellsten, indem man jeden Tag laut spricht.', 'One learns fastest by speaking aloud every day.', 'indem ... spricht', 'indem ("by doing X") explains the method or means!'],
    ['je-desto', 'Alltag', 'Je länger ich in Deutschland wohne, desto besser verstehe ich die Kultur.', 'The longer I live in Germany, the better I understand the culture.', 'Je länger ..., desto besser', 'Golden rule: Je + Comp + ... + Verb (END), desto/umso + Comp + Verb (POS. 2) + Subject!'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const jeDestoPairs = [
    ['mehr', 'besser', 'du übst', 'sprichst du'],
    ['früher', 'mehr', 'wir losfahren', 'Zeit haben wir'],
    ['älter', 'ruhiger', 'man wird', 'wird man'],
    ['kälter', 'wärmer', 'es draußen wird', 'ziehen wir uns an'],
    ['öfter', 'leichter', 'ich den Text lese', 'fällt er mir'],
    ['teurer', 'besser', 'das Restaurant ist', 'schmeckt meist das Essen'],
    ['länger', 'müder', 'wir warten', 'werden wir'],
    ['weniger', 'gesünder', 'man Zucker isst', 'lebt man'],
  ];
  jeDestoPairs.forEach(([c1, c2, cl1, cl2], i) => {
    ctx.addExample({ subtopicId: 'je-desto', type: pickType(i), de: `Je ${c1} ${cl1}, desto ${c2} ${cl2}.`, en: `The ${c1} ..., the ${c2} ...`, highlight: `Je ${c1} ..., desto ${c2}`, note: 'Je-clause sends verb to END; desto-clause puts verb right after comparative (Pos. 2)!' });
  });

  // Expand examples across all 7 subtopics to 120+
  for (let i = 0; i < 100; i++) {
    const nm = NAMES[i % NAMES.length].name;
    const c = CITIES[i % CITIES.length];
    const mod = i % 7;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'kausal-da-weil', type: pickType(i), de: `Da ${nm} in ${c} arbeitet, pendelt ${i % 2 === 0 ? 'er' : 'sie'} täglich.`, en: `Since ${nm} works in ${c}, he/she commutes daily.`, highlight: 'Da', note: 'da-clause at the start for background reason.' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'konzessiv-obwohl', type: pickType(i), de: `Der Weg nach ${c} war weit, dennoch kam ${nm} pünktlich an.`, en: `The way to ${c} was far; nevertheless ${nm} arrived on time.`, highlight: 'dennoch kam', note: 'dennoch = Position 1 adverb (V2 inversion).' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'konditional-falls', type: pickType(i), de: `Falls ${nm} morgen in ${c} ist, treffen wir uns kurz.`, en: `In case ${nm} is in ${c} tomorrow, we will meet briefly.`, highlight: 'Falls', note: 'falls = conditional "in case".' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'konsekutiv-sodass', type: pickType(i), de: `In ${c} schneite es stark, sodass ${nm} den Zug nahm.`, en: `It snowed heavily in ${c}, so that ${nm} took the train.`, highlight: 'sodass', note: 'sodass expresses consequence.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'ohne-statt-zu', type: pickType(i), de: `${nm} fuhr nach ${c}, ohne ein Hotel gebucht zu haben.`, en: `${nm} went to ${c} without having booked a hotel.`, highlight: 'ohne ... gebucht zu haben', note: 'ohne ... zu in the past!' });
    } else if (mod === 5) {
      ctx.addExample({ subtopicId: 'indem', type: pickType(i), de: `${nm} spart Geld, indem ${i % 2 === 0 ? 'er' : 'sie'} selbst kocht.`, en: `${nm} saves money by cooking himself/herself.`, highlight: 'indem', note: 'indem = by doing X.' });
    } else {
      ctx.addExample({ subtopicId: 'je-desto', type: pickType(i), de: `Je öfter ${nm} nach ${c} fährt, umso wohler fühlt ${i % 2 === 0 ? 'er' : 'sie'} sich dort.`, en: `The more often ${nm} goes to ${c}, the more comfortable he/she feels there.`, highlight: 'Je öfter ..., umso wohler', note: 'umso is interchangeable with desto.' });
    }
  }

  // ---- Exercises (108+) ----
  const mcqs = [
    ['je-desto', 'Je früher wir abfahren, desto ___ kommen wir an.', ['schneller', 'schnell', 'am schnellsten', 'schnelle'], 0, 'je + Komparativ ..., desto + Komparativ!'],
    ['je-desto', 'Welche Wortstellung stimmt im zweiten Teil von „je ... desto“?', ['..., desto besser verstehe ich den Text.', '..., desto ich den Text besser verstehe.', '..., desto besser ich verstehe den Text.', '..., desto verstehe ich besser den Text.'], 0, 'desto + Comparative (1 slot together!) + Conjugated Verb (Pos. 2) + Subject.'],
    ['indem', 'Man verbessert sein Deutsch, ___ man regelmäßig Podcasts hört.', ['indem', 'damit', 'sodass', 'falls'], 0, 'Method/means ("by listening") = indem.'],
    ['ohne-statt-zu', 'Er verließ das Büro, ___ das Licht auszuschalten.', ['ohne', 'statt', 'um', 'damit'], 0, 'without turning off = ohne ... auszuschalten.'],
    ['ohne-statt-zu', 'Sie half mir sofort, ___ dass ich sie fragen musste.', ['ohne', 'anstatt', 'sodass', 'indem'], 0, 'Different subjects (sie ≠ ich) → ohne dass.'],
    ['konditional-falls', '___ Sie noch Fragen haben, melden Sie sich gern.', ['Falls', 'Indem', 'Obwohl', 'Sodass'], 0, '"In case you have questions" = Falls / Sofern.'],
    ['konsekutiv-sodass', 'Die Musik war ___ laut, ___ niemand schlafen konnte.', ['so ... dass', 'je ... desto', 'zwar ... aber', 'ohne ... zu'], 0, 'Degree + consequence = so + adj, dass...'],
    ['konzessiv-obwohl', 'Es regnete stark, ___ gingen alle nach draußen.', ['dennoch', 'obwohl', 'deshalb', 'sodass'], 0, 'Verb "gingen" follows immediately → dennoch (Position 1 adverb, same as trotzdem).'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Select the best B1 clause connector.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['je-desto', 'Je mehr ich lese,', 'größer wird mein Wortschatz.', ['desto', 'umso'], 'je ... desto/umso'],
    ['indem', 'Du sparst Strom,', 'du das Licht ausschaltest.', ['indem'], 'by doing X = indem'],
    ['konsekutiv-sodass', 'Er sprach sehr leise,', 'ich ihn kaum hörte.', ['sodass'], 'consequence'],
    ['kausal-da-weil', '', 'wir schon spät dran sind, nehmen wir ein Taxi.', ['Da', 'Weil'], 'Known reason at start = Da'],
    ['konditional-falls', '', 'der Zug Verspätung hat, rufe ich dich an.', ['Falls', 'Wenn', 'Sofern'], 'In case'],
    ['ohne-statt-zu', 'Er schlief ein,', 'den Film zu Ende zu sehen.', ['ohne'], 'without'],
    ['ohne-statt-zu', '', 'mit dem Auto zu fahren, nimmt sie das Rad.', ['Statt', 'Anstatt'], 'instead of'],
    ['konzessiv-obwohl', 'Die Prüfung war schwer,', 'habe ich sie bestanden.', ['dennoch', 'trotzdem'], 'Pos. 1 adverb'],
    ['konsekutiv-sodass', 'Der Koffer war', 'schwer, dass ich ihn nicht heben konnte.', ['so'], 'so + adj, dass'],
    ['je-desto', '', 'länger der Tag dauert, desto müder werde ich.', ['Je'], 'je ... desto'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Fill in the missing connector.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'je-desto', en: 'The more you practice, the easier it becomes.', tokens: ['Je', 'mehr', 'du', 'übst,', 'desto', 'leichter', 'wird', 'es.'], exp: 'Je mehr du übst, desto leichter wird es.' },
    { sub: 'indem', en: 'You stay healthy by exercising regularly.', tokens: ['Man', 'bleibt', 'gesund,', 'indem', 'man', 'regelmäßig', 'Sport', 'treibt.'], exp: 'indem + ... + treibt.' },
    { sub: 'ohne-statt-zu', en: 'Instead of complaining, let’s find a solution.', tokens: ['Anstatt', 'zu', 'meckern,', 'finden', 'wir', 'eine', 'Lösung.'], exp: 'Anstatt zu meckern, finden wir...' },
    { sub: 'konsekutiv-sodass', en: 'It was so cold that the lake froze.', tokens: ['Es', 'war', 'so', 'kalt,', 'dass', 'der', 'See', 'zufror.'], exp: 'so kalt, dass ...' },
    { sub: 'konditional-falls', en: 'In case he calls, tell him I’m out.', tokens: ['Falls', 'er', 'anruft,', 'sag', 'ihm,', 'ich', 'bin', 'weg.'], exp: 'Falls + Verb at end.' },
    { sub: 'kausal-da-weil', en: 'Since it is already late, we are going home.', tokens: ['Da', 'es', 'schon', 'spät', 'ist,', 'gehen', 'wir', 'heim.'], exp: 'Da ... ist, gehen wir...' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'je-desto', err: 'Je mehr ich esse, desto ich werde müder.', wrong: 'ich werde müder', opts: ['müder werde ich.', 'werde müder ich.', 'ich müder werde.'], ans: 0, corr: 'Je mehr ich esse, desto müder werde ich.', exp: 'desto + comparative stay together in Position 1, followed immediately by the verb (werde).' },
    { sub: 'ohne-statt-zu', err: 'Er kam rein, ohne zu klopfen an.', wrong: 'zu klopfen an', opts: ['anzuklopfen.', 'anklopfen zu.', 'geklopft.'], ans: 0, corr: 'Er kam rein, ohne anzuklopfen.', exp: 'Separable anklopfen → anzuklopfen.' },
    { sub: 'ohne-statt-zu', err: 'Er ging weg, ohne mich zu sagen.', wrong: 'ohne mich zu sagen', opts: ['ohne es mir zu sagen.', 'ohne dass zu sagen.', 'ohne mir gesagt.'], ans: 0, corr: 'Er ging weg, ohne es mir zu sagen.', exp: 'sagen takes Dativ person (mir) + Akkusativ thing (es).' },
    { sub: 'indem', err: 'Man lernt, damit man viel übt.', wrong: 'damit', opts: ['indem', 'sodass', 'obwohl'], ans: 0, corr: 'Man lernt, indem man viel übt.', exp: 'Method/means ("by practicing") uses indem, not damit (purpose).' },
    { sub: 'konzessiv-obwohl', err: 'Obwohl es kalt war, trotzdem gingen wir raus.', wrong: 'trotzdem', opts: ['— (remove trotzdem)', 'deshalb', 'sodass'], ans: 0, corr: 'Obwohl es kalt war, gingen wir raus.', exp: 'Never double obwohl and trotzdem for the same contrast.' },
    { sub: 'konditional-falls', err: 'Falls es regnet, wir bleiben hier.', wrong: 'wir bleiben', opts: ['bleiben wir', 'wir bleibt', 'bleibst wir'], ans: 0, corr: 'Falls es regnet, bleiben wir hier.', exp: 'Verb-Comma-Verb inversion.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['je-desto', 'Wenn du mehr übst, wirst du besser.', 'Rewrite with "Je ... desto"', ['Je mehr du übst, desto besser wirst du.'], 'Je mehr ..., desto besser...', 'Je mehr du übst, desto besser wirst du.'],
    ['indem', 'Du drückst diesen Knopf. So öffnest du die Tür.', 'Combine using "indem"', ['Du öffnest die Tür, indem du diesen Knopf drückst.'], 'indem + ... + drückst', 'Du öffnest die Tür, indem du diesen Knopf drückst.'],
    ['ohne-statt-zu', 'Er verließ den Raum. Er grüßte nicht.', 'Combine with "ohne ... zu"', ['Er verließ den Raum, ohne zu grüßen.'], 'ohne zu grüßen', 'Er verließ den Raum, ohne zu grüßen.'],
    ['ohne-statt-zu', 'Sie telefonierte, statt dass sie arbeitete.', 'Shorten to "(an)statt ... zu"', ['Sie telefonierte, statt zu arbeiten.', 'Sie telefonierte, anstatt zu arbeiten.'], 'Same subject → statt zu arbeiten', 'Sie telefonierte, statt zu arbeiten.'],
    ['konsekutiv-sodass', 'Es war sehr windig. Deshalb fielen Bäume um.', 'Combine with "sodass"', ['Es war sehr windig, sodass Bäume umfielen.'], 'sodass + Verb-End', 'Es war sehr windig, sodass Bäume umfielen.'],
    ['kausal-da-weil', 'Ich kenne den Weg gut, weil ich hier wohne.', 'Start with "Da..."', ['Da ich hier wohne, kenne ich den Weg gut.'], 'Da + Verb-End, Verb₂...', 'Da ich hier wohne, kenne ich den Weg gut.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Combine or transform using B1 connectors.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  for (let i = 0; i < 68; i++) {
    const c = CITIES[i % CITIES.length];
    const nm = NAMES[i % NAMES.length].name;
    const mod = i % 6;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'je-desto', difficulty: 'sicher', prompt: 'Pick the right word order.', sentence: `Je länger ${nm} in ${c} lebt, ___`, pair: ['desto besser spricht er Deutsch.', 'desto er spricht besser Deutsch.'], answerIndex: 0, explanation: 'desto + comparative + verb (pos. 2) + subject.' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'ohne-statt-zu', difficulty: 'sicher', prompt: 'ohne ... zu or ohne dass?', sentence: `${nm} reiste nach ${c}, ___ es seinen Eltern zu sagen.`, pair: ['ohne', 'ohne dass'], answerIndex: 0, explanation: 'Same subject + zu-infinitive → ohne.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'ohne-statt-zu', difficulty: 'sicher', prompt: 'ohne ... zu or ohne dass?', sentence: `${nm} reiste nach ${c}, ___ seine Eltern es merkten.`, pair: ['ohne dass', 'ohne'], answerIndex: 0, explanation: 'Different subjects (Lukas ≠ seine Eltern) → ohne dass.' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'indem', difficulty: 'basis', prompt: 'indem or obwohl?', sentence: `Man entdeckt ${c} am besten, ___ man zu Fuß geht.`, pair: ['indem', 'obwohl'], answerIndex: 0, explanation: 'Method/means ("by walking") → indem.' });
    } else if (mod === 4) {
      ctx.addContrast({ subtopicId: 'konsekutiv-sodass', difficulty: 'basis', prompt: 'sodass or falls?', sentence: `Der Zug nach ${c} war voll, ___ wir stehen mussten.`, pair: ['sodass', 'falls'], answerIndex: 0, explanation: 'Result/consequence → sodass.' });
    } else {
      ctx.addContrast({ subtopicId: 'konditional-falls', difficulty: 'basis', prompt: 'falls or indem?', sentence: `___ du in ${c} ankommst, sag mir bitte Bescheid. ("in case")`, pair: ['Falls', 'Indem'], answerIndex: 0, explanation: 'Condition ("in case") → Falls.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master every B1 clause connector: da vs. weil, obwohl vs. trotzdem/dennoch, falls/sofern, sodass / so...dass, ohne/statt...zu vs. ohne/statt dass, instrumental indem ("by doing X"), and proportional je ... desto/umso.',
    keyRules: [
      { title: 'Same Subject vs. Different Subjects (ohne / statt)', formula: 'Same subject: ohne / (an)statt ... zu + Infinitiv | Different subjects: ohne dass / (an)statt dass', explanation: 'If both clauses share the subject, use the sleek infinitive clause; if subjects differ, you MUST use dass.' },
      { title: 'je ... desto / umso (Proportional)', formula: 'Je + Komparativ + ... + Verb (END), desto/umso + Komparativ + Verb (POS. 2) + Subject', explanation: 'The je-clause is subordinate (verb last); the desto-clause puts "desto + comparative" in Position 1 followed immediately by the verb.' },
      { title: 'indem vs. sodass vs. falls', formula: 'indem = by doing X (method) | sodass = so that (result) | falls = in case (condition)', explanation: 'Notice the difference between purpose (damit/um...zu = goal) and consequence (sodass = actual outcome).' },
    ],
    tables: [
      {
        id: 'b1-07-clauses',
        caption: 'B1 Clause Types & Word Order',
        headers: ['Relation', 'Connectors', 'Word Order', 'Example'],
        rows: [
          ['Reason (given)', 'da, weil', 'Verb at end', 'Da es regnet, bleiben wir hier.'],
          ['Concession', 'obwohl / trotzdem, dennoch', 'End / Pos. 1 (V+S)', 'Es regnet, dennoch gehen wir raus.'],
          ['Condition', 'falls, sofern, wenn', 'Verb at end', 'Falls es klappt, sage ich Bescheid.'],
          ['Result', 'sodass / so ..., dass', 'Verb at end', 'Es war so voll, dass wir gingen.'],
          ['Means ("by")', 'indem', 'Verb at end', 'Er spart, indem er radelt.'],
          ['Proportional', 'je + Komp ..., desto + Komp', 'End, then V2', 'Je mehr du lernst, desto leichter wird es.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Je mehr ich übe, desto ich besser werde.', right: 'Je mehr ich übe, desto besser werde ich.', why: 'desto + comparative stay together in Position 1, followed immediately by the finite verb.' },
      { wrong: 'Er ging, ohne dass sich zu verabschieden.', right: 'Er ging, ohne sich zu verabschieden.', why: 'Never mix dass and zu in the same clause!' },
      { wrong: 'Obwohl es spät ist, dennoch arbeite ich.', right: 'Obwohl es spät ist, arbeite ich.', why: 'Use either obwohl OR dennoch, never both.' },
    ],
    subtopicDetails: {
      'kausal-da-weil': { explanation: 'da introduces known background reasons (often clause-initial); weil gives new reasons.', formula: 'Da ..., V₂ ... / ..., weil ... V' },
      'konzessiv-obwohl': { explanation: 'Contrast subordinate obwohl against Pos. 1 adverbs trotzdem and dennoch.', formula: 'obwohl (End) vs. dennoch (V2)' },
      'konditional-falls': { explanation: 'Pure conditional "in case / provided that" without temporal ambiguity.', formula: 'Falls / Sofern ..., V₂ ...' },
      'konsekutiv-sodass': { explanation: 'Expresses outcome/consequence ("so that / with the result that").', formula: '..., sodass ... / so + Adj, dass' },
      'ohne-statt-zu': { explanation: 'ohne/statt ... zu (same subject) vs. ohne/statt dass (different subjects).', formula: 'ohne...zu vs. ohne dass' },
      'indem': { explanation: 'Describes the method or means ("by doing X").', formula: '..., indem + S + ... + Verb' },
      'je-desto': { explanation: 'Proportional comparison with paired comparatives.', formula: 'Je + Komp ... V, desto + Komp + V + S' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-08: Adjectives & Participles ====================
export function buildB1_08() {
  const ctx = createTopicContext('b1-08');

  const core = [
    ['adj-decl-gen', 'Beruf & Studium', 'Trotz des starken Regens und einer langen Verspätung kamen wir an.', 'Despite the heavy rain and a long delay we arrived.', 'des starken Regens / einer langen Verspätung', 'In Genitiv after des/der/eines/einer, ALL adjectives end in -en!'],
    ['adj-decl-gen', 'Alltag', 'Der Geruch frischen Kaffees weckte mich am Morgen.', 'The smell of fresh coffee woke me in the morning.', 'frischen Kaffees', 'Zero-article Genitiv m/n takes -en (frischen Kaffees), while f/pl takes -er (frischer Milch).'],
    ['adj-comp-decl', 'Alltag', 'Wir suchen eine größere Wohnung in einem ruhigeren Viertel.', 'We are looking for a bigger apartment in a quieter neighborhood.', 'eine größere / einem ruhigeren', 'Comparative/superlative BEFORE a noun declines just like any adjective: Stem(-er / -st) + Case Ending!'],
    ['adj-comp-decl', 'Beruf & Studium', 'Das war der beste Vortrag des ganzen Tages.', 'That was the best presentation of the entire day.', 'der beste Vortrag', 'Superlative with definite article: der beste / den besten / dem besten.'],
    ['partizip1-adj', 'Alltag', 'Der lachende Junge winkte seiner Mutter zu.', 'The laughing boy waved to his mother.', 'Der lachende Junge', 'Partizip I = Infinitive + -d + Adjective Ending (active & ongoing!).'],
    ['partizip1-adj', 'Beruf & Studium', 'Angesichts der steigenden Preise planen wir sparsamer.', 'In view of the rising prices we plan more thriftily.', 'der steigenden Preise', 'steigen → steigend → der steigenden Preise (Gen. Pl.).'],
    ['partizip2-adj', 'Alltag', 'Zum Frühstück esse ich gern ein gekochtes Ei.', 'For breakfast I like eating a boiled egg.', 'ein gekochtes Ei', 'Partizip II + Adjective Ending (passive & completed!).'],
    ['partizip2-adj', 'Reise & Freizeit', 'Vor dem geschlossenen Museum standen viele Touristen.', 'Many tourists were standing in front of the closed museum.', 'dem geschlossenen Museum', 'geschlossen + -en (Dativ Neutrum).'],
    ['adj-preps', 'Beruf & Studium', 'Wir sind mit dem Ergebnis sehr zufrieden und stolz auf unser Team.', 'We are very satisfied with the result and proud of our team.', 'zufrieden mit / stolz auf', 'Adjectives with fixed prepositions: stolz auf +A, zufrieden mit +D, interessiert an +D, abhängig von +D.'],
    ['nominalized-adj-b1', 'Alltag', 'Ich habe unterwegs einen alten Bekannten getroffen.', 'On the way I met an old acquaintance.', 'einen alten Bekannten', 'Nominalized adjectives decline according to the article/case before them!'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const part1Verbs = [
    ['lachen', 'lachend', 'laughing'], ['schlafen', 'schlafend', 'sleeping'],
    ['weinen', 'weinend', 'crying'], ['wachsen', 'wachsend', 'growing'],
    ['fliegen', 'fliegend', 'flying'], ['fahren', 'fahrend', 'moving/driving'],
    ['arbeiten', 'arbeitend', 'working'], ['warten', 'wartend', 'waiting'],
  ];
  const part2Verbs = [
    ['kochen', 'gekocht', 'boiled/cooked'], ['öffnen', 'geöffnet', 'opened'],
    ['schließen', 'geschlossen', 'closed'], ['schreiben', 'geschrieben', 'written'],
    ['reparieren', 'repariert', 'repaired'], ['waschen', 'gewaschen', 'washed'],
    ['verlieren', 'verloren', 'lost'], ['bestellen', 'bestellt', 'ordered'],
  ];

  const things = NOUNS.filter(n => ['food', 'object', 'home', 'transport'].includes(n.cat));
  things.slice(0, 24).forEach((n, i) => {
    const adj = ADJECTIVES[i % 15];
    const genNP = buildNP(n, { det: 'def', kase: 'gen', adj });
    const compStem = adj.comp;
    const compAdj = compStem + (n.g === 'm' ? 'er' : n.g === 'f' ? 'e' : 'es');
    ctx.addExample({ subtopicId: 'adj-decl-gen', type: pickType(i), de: `Wegen ${genNP} änderten wir den Plan.`, en: `Because of the ${adj.en} ${n.en}, we changed the plan.`, highlight: genNP, note: 'Genitiv adjective ending after des/der is -en.' });
    ctx.addExample({ subtopicId: 'adj-comp-decl', type: pickType(i + 1), de: `Wir brauchen ${indefArt(n.g, 'nom', 'ein')} ${compAdj} ${n.nom}!`.replace('brauchen ein ', 'brauchen einen ').replace('brauchen eine ', 'brauchen eine '), en: `We need a ${adj.enComp} ${n.en}!`, highlight: compAdj, note: 'Declined comparative before a noun.' });
    const p2 = part2Verbs[i % part2Verbs.length];
    const p2Form = p2[1] + (n.g === 'f' ? 'e' : n.g === 'm' ? 'en' : 'es');
    ctx.addExample({ subtopicId: 'partizip2-adj', type: pickType(i + 2), de: `Ich nehme ${indefArt(n.g, 'akk', 'ein')} ${p2Form} ${n.nom}.`, en: `I’ll take a ${p2[2]} ${n.en}.`, highlight: `${p2Form} ${n.nom}`, note: `Partizip II adjective (${p2[0]} → ${p2[1]}) with Akkusativ ending.` });
  });

  part1Verbs.forEach(([inf, p1, en], i) => {
    const p = NOUNS.filter(n => n.cat === 'person')[i % 10];
    ctx.addExample({ subtopicId: 'partizip1-adj', type: pickType(i), de: `Ich sehe ${defArt(p.g, 'akk')} ${p1}${p.g === 'm' ? 'en' : 'e'} ${p.weak ? p.weakObl : p.nom}.`, en: `I see the ${en} ${p.en}.`, highlight: `${p1}${p.g === 'm' ? 'en' : 'e'}`, note: `Partizip I (${inf} → ${p1}) shows active ongoing action.` });
  });

  const adjPreps = [
    ['stolz auf +A', 'Die Eltern sind stolz auf ihre Tochter.', 'The parents are proud of their daughter.'],
    ['zufrieden mit +D', 'Bist du mit deinem neuen Laptop zufrieden?', 'Are you satisfied with your new laptop?'],
    ['interessiert an +D', 'Viele Schüler sind an digitalen Kursen interessiert.', 'Many students are interested in digital courses.'],
    ['abhängig von +D', 'Der Erfolg ist von guter Vorbereitung abhängig.', 'Success depends on good preparation.'],
    ['freundlich zu +D', 'Die Verkäuferin war sehr freundlich zu allen Kunden.', 'The saleswoman was very friendly to all customers.'],
    ['bekannt für +A', 'Wien ist bekannt für seine historischen Kaffeehäuser.', 'Vienna is famous for its historic coffeehouses.'],
    ['typisch für +A', 'Pünktlichkeit ist typisch für dieses Team.', 'Punctuality is typical for this team.'],
    ['fertig mit +D', 'Seid ihr schon fertig mit den Übungen?', 'Are you all already finished with the exercises?'],
  ];
  adjPreps.forEach(([ap, de, en], i) => ctx.addExample({ subtopicId: 'adj-preps', type: pickType(i), de, en, highlight: ap.split(' +')[0], note: `Adjective + fixed preposition: ${ap}.` }));

  const nomAdjs = [
    ['Viele Reisende warten auf dem Bahnsteig.', 'Many travelers are waiting on the platform.', 'Reisende'],
    ['Die Jugendlichen treffen sich im Jugendzentrum.', 'The young people meet at the youth center.', 'Jugendlichen'],
    ['Ich habe von dem Neuen noch nichts gehört.', 'I haven’t heard anything about the new thing/guy yet.', 'dem Neuen'],
    ['Alles Gute für deine Zukunft!', 'All the best for your future!', 'Alles Gute'],
    ['Der Verletzte wurde ins Krankenhaus gebracht.', 'The injured man was brought to the hospital.', 'Der Verletzte'],
    ['Wir helfen den Verletzten sofort.', 'We help the injured people immediately.', 'den Verletzten'],
  ];
  nomAdjs.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'nominalized-adj-b1', type: pickType(i), de, en, highlight: hi, note: 'Nominalized adjectives capitalize AND keep adjective declension!' }));

  // ---- Exercises (108+) ----
  const mcqs = [
    ['partizip1-adj', 'Der ___ Bus hält genau vor uns. (ankommen — active now)', ['ankommende', 'angekommene', 'ankommender', 'angekommener'], 0, 'Active ongoing action after "Der" → Partizip I: ankommende.'],
    ['partizip2-adj', 'Wir lesen den gestern ___ Artikel. (veröffentlichen — completed)', ['veröffentlichten', 'veröffentlichenden', 'veröffentlichte', 'veröffentlichter'], 0, 'Completed/passive action after "den" → Partizip II + -en: veröffentlichten.'],
    ['adj-comp-decl', 'Ich brauche ein ___ Fahrrad als mein altes. (schnell)', ['schnelleres', 'schnellere', 'schneller', 'schnellstes'], 0, 'Comparative stem (schneller-) + Neutrum Akkusativ ending (-es) → schnelleres.'],
    ['adj-comp-decl', 'Das ist die ___ Idee des ganzen Abends! (gut)', ['beste', 'bestere', 'am besten', 'gute'], 0, 'Attributive superlative of gut after "die" → die beste Idee.'],
    ['adj-decl-gen', 'Wegen des ___ Wetters bleiben wir drinnen. (schlecht)', ['schlechten', 'schlechtes', 'schlechter', 'schlechte'], 0, 'In Genitiv after des/der, adjectives ALWAYS take -en.'],
    ['adj-preps', 'Ich bin sehr stolz ___ meinen kleinen Bruder.', ['auf', 'über', 'mit', 'für'], 0, 'stolz auf + Akkusativ.'],
    ['adj-preps', 'Sind Sie ___ dem Service zufrieden?', ['mit', 'über', 'auf', 'von'], 0, 'zufrieden mit + Dativ.'],
    ['nominalized-adj-b1', 'Ein ___ hat mir dieses Restaurant empfohlen. (bekannt, mask.)', ['Bekannter', 'Bekannte', 'Bekannten', 'Bekanntes'], 0, 'ein + m. Nom → Bekannter (capitalized).'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right adjective or participle form.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['partizip1-adj', 'Das', 'Wasser kocht bald. (singen -> wait: kochen -> kochend)', ['kochende'], 'Partizip I + -e'],
    ['partizip1-adj', 'Die', 'Kinder spielen im Hof. (lachen)', ['lachenden'], 'Plural Partizip I + -en'],
    ['partizip2-adj', 'Er isst ein', 'Ei. (kochen — completed)', ['gekochtes'], 'ein + n. Akk → -es'],
    ['partizip2-adj', 'Sie trägt ein frisch', 'Hemd. (bügeln)', ['gebügeltes'], 'Partizip II + -es'],
    ['adj-comp-decl', 'Er hat ein', 'Auto als ich. (groß)', ['größeres'], 'größer + -es'],
    ['adj-comp-decl', 'Sie sucht eine', 'Lösung. (gut — comparative)', ['bessere'], 'besser + -e'],
    ['adj-decl-gen', 'Trotz der', 'Kosten machen wir den Kurs. (hoch)', ['hohen'], 'Genitiv Plural → -en'],
    ['adj-decl-gen', 'Die Qualität', 'Wassers ist top. (kalt — zero art.)', ['kalten'], 'Zero-art. Gen. Neut. → -en'],
    ['adj-preps', 'Dieser Zug ist bekannt', 'seine Pünktlichkeit.', ['für'], 'bekannt für'],
    ['adj-preps', 'Das hängt', 'deiner Entscheidung ab. / Bist du abhängig ___ ihm?', ['von'], 'abhängig von'],
    ['nominalized-adj-b1', 'Wir wünschen euch alles', '! (gut)', ['Gute'], 'alles Gute'],
    ['nominalized-adj-b1', 'Viele', 'fotografieren das Schloss. (reisend — Pl.)', ['Reisende'], 'Viele + -e'],
  ];
  fills[0] = ['partizip1-adj', 'Wir beobachten die', 'Sonne. (aufgehen)', ['aufgehende'], 'aufgehend + -e'];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Type the correct adjective/participle form.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'partizip1-adj', en: 'The crying child is looking for its mother.', tokens: ['Das', 'weinende', 'Kind', 'sucht', 'seine', 'Mutter.'], exp: 'Partizip I: das weinende Kind.' },
    { sub: 'partizip2-adj', en: 'We bought a repaired bicycle.', tokens: ['Wir', 'haben', 'ein', 'repariertes', 'Fahrrad', 'gekauft.'], exp: 'Partizip II: ein repariertes Fahrrad.' },
    { sub: 'adj-comp-decl', en: 'She is looking for a quieter apartment.', tokens: ['Sie', 'sucht', 'eine', 'ruhigere', 'Wohnung.'], exp: 'ruhiger + -e.' },
    { sub: 'adj-decl-gen', en: 'Despite the bad weather we went hiking.', tokens: ['Trotz', 'des', 'schlechten', 'Wetters', 'wanderten', 'wir.'], exp: 'Genitiv adjective takes -en.' },
    { sub: 'adj-preps', en: 'We are very satisfied with the new system.', tokens: ['Wir', 'sind', 'mit', 'dem', 'neuen', 'System', 'zufrieden.'], exp: 'zufrieden mit + Dativ.' },
    { sub: 'nominalized-adj-b1', en: 'I met an acquaintance in the city.', tokens: ['Ich', 'habe', 'einen', 'Bekannten', 'in', 'der', 'Stadt', 'getroffen.'], exp: 'einen + m. Akk → Bekannten.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'partizip1-adj', err: 'Das geschlafene Baby atmet ruhig. (currently sleeping)', wrong: 'geschlafene', opts: ['schlafende', 'schlafendes', 'schläfende'], ans: 0, corr: 'Das schlafende Baby atmet ruhig.', exp: 'Active ongoing action requires Partizip I (schlafende), not Partizip II.' },
    { sub: 'adj-comp-decl', err: 'Wir brauchen ein größer Zimmer.', wrong: 'größer', opts: ['größeres', 'größere', 'größeren'], ans: 0, corr: 'Wir brauchen ein größeres Zimmer.', exp: 'Attributive comparatives before nouns must take case endings: ein größeres Zimmer.' },
    { sub: 'adj-decl-gen', err: 'Wegen des starker Windes fahren wir nicht.', wrong: 'starker', opts: ['starken', 'starkes', 'starke'], ans: 0, corr: 'Wegen des starken Windes fahren wir nicht.', exp: 'Genitiv after des takes -en.' },
    { sub: 'adj-preps', err: 'Er ist stolz über seinen Erfolg.', wrong: 'über', opts: ['auf', 'an', 'für'], ans: 0, corr: 'Er ist stolz auf seinen Erfolg.', exp: 'stolz always pairs with auf (+ Akkusativ).' },
    { sub: 'nominalized-adj-b1', err: 'Der Bekannte? Nein, ich spreche mit einem Bekannter.', wrong: 'Bekannter', opts: ['Bekannten', 'Bekannte', 'Bekanntem'], ans: 0, corr: 'Ich spreche mit einem Bekannten.', exp: 'Dativ after einem takes -en: einem Bekannten.' },
    { sub: 'partizip2-adj', err: 'Die geschriebend E-Mail liegt im Postausgang.', wrong: 'geschriebend', opts: ['geschriebene', 'schreibende', 'geschreibt'], ans: 0, corr: 'Die geschriebene E-Mail liegt im Postausgang.', exp: 'Partizip II of schreiben is geschrieben + -e → geschriebene.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['partizip1-adj', 'Der Hund bellt laut.', 'Turn into attributive phrase: "Ich höre den laut..."', ['Ich höre den laut bellenden Hund.'], 'bellend + -en', 'Ich höre den laut bellenden Hund.'],
    ['partizip2-adj', 'Die Tür wurde geschlossen.', 'Turn into attributive phrase: "Wir stehen vor der..."', ['Wir stehen vor der geschlossenen Tür.'], 'geschlossen + -en', 'Wir stehen vor der geschlossenen Tür.'],
    ['adj-comp-decl', 'Diese Wohnung ist klein. (bigger)', 'Rewrite: "Wir suchen eine..."', ['Wir suchen eine größere Wohnung.'], 'größer + -e', 'Wir suchen eine größere Wohnung.'],
    ['adj-decl-gen', 'Der neue Film ist toll. (der Erfolg)', 'Rewrite: "Der Erfolg des..."', ['Der Erfolg des neuen Films ist toll.', 'Der Erfolg des neuen Filmes ist toll.'], 'des neuen Films', 'Der Erfolg des neuen Films ist toll.'],
    ['nominalized-adj-b1', 'Ein junger Mann hilft mir.', 'Replace "junger Mann" with nominalized "Jugendlich-"', ['Ein Jugendlicher hilft mir.'], 'ein + m. Nom → -er', 'Ein Jugendlicher hilft mir.'],
    ['adj-preps', 'Die Arbeit macht mich zufrieden.', 'Rewrite with "Ich bin..."', ['Ich bin mit der Arbeit zufrieden.'], 'zufrieden mit + Dativ', 'Ich bin mit der Arbeit zufrieden.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the phrase.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  for (let i = 0; i < 66; i++) {
    const n = things[i % things.length];
    const mod = i % 6;
    if (mod === 0) {
      const p1 = part1Verbs[i % part1Verbs.length];
      ctx.addContrast({ subtopicId: 'partizip1-adj', difficulty: 'basis', prompt: 'Partizip I (ongoing) or Partizip II (completed)?', sentence: `Die gerade ___ Frau ist meine Nachbarin. (${p1[0]} — right now)`, pair: [`${p1[1]}e`, `ge${p1[0].replace(/en$/, 't')}e`], answerIndex: 0, explanation: `Ongoing active action → Partizip I (${p1[1]}e).` });
    } else if (mod === 1) {
      const p2 = part2Verbs[i % part2Verbs.length];
      const end = n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es';
      ctx.addContrast({ subtopicId: 'partizip2-adj', difficulty: 'basis', prompt: 'Choose Partizip II (completed state).', sentence: `Ich kaufe ${indefArt(n.g, 'akk', 'ein')} ___ ${n.nom}. (${p2[0]})`, pair: [p2[1] + end, `${p2[0].replace(/en$/, 'end')}${end}`], answerIndex: 0, explanation: `Completed state → Partizip II (${p2[1] + end}).` });
    } else if (mod === 2) {
      const adj = ADJECTIVES[i % 12];
      ctx.addContrast({ subtopicId: 'adj-decl-gen', difficulty: 'basis', prompt: 'Pick the Genitiv adjective ending.', sentence: `Trotz ${defArt(n.g, 'gen')} ___ ${n.g === 'f' ? n.nom : n.gen} gehen wir raus.`, pair: [(adj.attrStem || adj.base) + 'en', (adj.attrStem || adj.base) + 'es'], answerIndex: 0, explanation: 'Genitiv after des/der ALWAYS takes -en.' });
    } else if (mod === 3) {
      const adj = ADJECTIVES[i % 12];
      const end = n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es';
      ctx.addContrast({ subtopicId: 'adj-comp-decl', difficulty: 'sicher', prompt: 'Decline the comparative before a noun.', sentence: `Sie möchte ${indefArt(n.g, 'akk', 'ein')} ___ ${n.nom}. (${adj.base} → comp.)`, pair: [adj.comp + end, adj.comp], answerIndex: 0, explanation: `Comparative before a noun needs its case ending: ${adj.comp + end}.` });
    } else if (mod === 4) {
      ctx.addContrast({ subtopicId: 'adj-preps', difficulty: 'basis', prompt: 'Choose the right preposition.', sentence: `Er ist mit ${buildNP(n, { det: 'sein', kase: 'dat' })} sehr ___.`, pair: ['zufrieden', 'stolz'], answerIndex: 0, explanation: 'zufrieden pairs with mit; stolz pairs with auf.' });
    } else {
      ctx.addContrast({ subtopicId: 'nominalized-adj-b1', difficulty: 'sicher', prompt: 'Choose the right nominalized ending.', sentence: `Wir haben nichts ___ über ${buildNP(n, { det: 'def', kase: 'akk' })} gehört.`, pair: ['Neues', 'Neue'], answerIndex: 0, explanation: 'nichts + nominalized adjective takes -es: nichts Neues.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master B1 adjectives and participles: Genitiv adjective endings (-en!), declined comparative & superlative adjectives before nouns, Partizip I (active/ongoing) vs. Partizip II (passive/completed) as adjectives, adjectives with fixed prepositions, and nominalized adjectives.',
    keyRules: [
      { title: 'Partizip I vs. Partizip II as Adjectives', formula: 'Partizip I (Infinitiv + -d + Ending) = Active/Ongoing | Partizip II (+ Ending) = Passive/Completed', explanation: 'Compare: das kochende Wasser (the water that is boiling) vs. das gekochte Ei (the egg that has been boiled).' },
      { title: 'Declined Comparatives & Genitiv', formula: 'Comparative Stem (-er) + Case Ending (ein schnelleres Auto) | Genitiv after des/der/eines = ALWAYS -en', explanation: 'Never stop at -er when a comparative stands in front of a noun—add the regular declension ending afterward!' },
      { title: 'Adjectives with Fixed Prepositions', formula: 'stolz auf +A | zufrieden mit +D | interessiert an +D | abhängig von +D | bekannt für +A', explanation: 'Pair these adjectives with da(r)-/wo(r)- just like prepositional verbs ("Ich bin stolz darauf!").' },
    ],
    tables: [
      {
        id: 'b1-08-participles',
        caption: 'Partizip I vs. Partizip II Before Nouns',
        headers: ['Verb', 'Partizip I (Active / Ongoing)', 'Partizip II (Passive / Completed)'],
        rows: [
          ['lachen', 'der lachende Junge (the laughing boy)', '—'],
          ['kochen', 'das kochende Wasser (the boiling water)', 'das gekochte Ei (the boiled egg)'],
          ['öffnen', 'die öffnende Tür (the opening door)', 'die geöffnete Tür (the opened door)'],
          ['reparieren', 'der reparierende Techniker', 'das reparierte Fahrrad (the repaired bike)'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Wir suchen ein größer Auto.', right: 'Wir suchen ein größeres Auto.', why: 'Attributive comparatives before a noun require BOTH -er and the case ending (-es).' },
      { wrong: 'Wegen des starkes Regens.', right: 'Wegen des starken Regens.', why: 'Genitiv adjectives after des/der/eines/einer ALWAYS take -en.' },
      { wrong: 'Das gekochte Wasser kocht gerade.', right: 'Das kochende Wasser kocht gerade.', why: 'Ongoing active action takes Partizip I (-end), not Partizip II.' },
    ],
    subtopicDetails: {
      'adj-decl-gen': { explanation: 'Genitiv endings after articles (-en) and without articles (-en for m/n, -er for f/pl).', formula: 'des guten Mannes / guter Milch' },
      'adj-comp-decl': { explanation: 'Attach standard declension endings after -er / -st.', formula: 'ein schnelleres Auto / der beste Plan' },
      'partizip1-adj': { explanation: 'Infinitive + -d + adjective ending for active ongoing processes.', formula: 'der lachende Gast' },
      'partizip2-adj': { explanation: 'Partizip II + adjective ending for completed/passive states.', formula: 'der geschriebene Brief' },
      'adj-preps': { explanation: 'Adjectives paired with fixed prepositions and cases.', formula: 'stolz auf, zufrieden mit, interessiert an' },
      'nominalized-adj-b1': { explanation: 'Capitalized adjectives declining after articles or indefinites.', formula: 'ein Bekannter / mit Bekannten / nichts Neues' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-09: Prepositions & Connectors ====================
export function buildB1_09() {
  const ctx = createTopicContext('b1-09');

  const core = [
    ['b1-gen-preps', 'Beruf & Studium', 'Aufgrund der hohen Nachfrage bieten wir einen zweiten Kurs an.', 'Due to the high demand we are offering a second course.', 'Aufgrund der hohen Nachfrage', 'aufgrund + Genitiv = because of / due to (formal).'],
    ['b1-gen-preps', 'Alltag', 'Innerhalb eines Jahres hat sie fließend Deutsch gelernt.', 'Within one year she learned German fluently.', 'Innerhalb eines Jahres', 'innerhalb + Genitiv (time or space).'],
    ['b1-gen-preps', 'Reise & Freizeit', 'Außerhalb der Saison sind die Hotels deutlich günstiger.', 'Outside the season the hotels are significantly cheaper.', 'Außerhalb der Saison', 'außerhalb + Genitiv.'],
    ['b1-local-preps', 'Alltag', 'Wir gehen an dem alten Rathaus vorbei.', 'We are walking past the old city hall.', 'an ... vorbei', 'vorbei an + Dativ ("past X") — note "vorbei" goes at the end!'],
    ['b1-local-preps', 'Reise & Freizeit', 'Der Radweg führt durch den Park hindurch.', 'The bike path leads right through the park.', 'durch ... hindurch', 'durch + Akkusativ + hindurch = right through.'],
    ['b1-temporal-preps', 'Beruf & Studium', 'Bis zu zehn Teilnehmer können an dem Seminar teilnehmen.', 'Up to ten participants can take part in the seminar.', 'Bis zu zehn', 'bis zu + Dativ = up to / until.'],
    ['zweigliedrig-b1', 'Beruf & Studium', 'Einerseits bietet die Großstadt viele Jobs, andererseits sind die Mieten hoch.', 'On the one hand the big city offers many jobs; on the other hand rents are high.', 'Einerseits ..., andererseits', 'Balanced argument connector (inverts verb if starting clause!).'],
    ['konj-adverbien-b1', 'Beruf & Studium', 'Das Angebot klingt gut, allerdings ist die Frist sehr kurz.', 'The offer sounds good; however, the deadline is very short.', 'allerdings ist', 'allerdings ("however") in Pos. 1 triggers inversion.'],
    ['konj-adverbien-b1', 'Alltag', 'Er hatte keine Zeit zu kochen, stattdessen bestellte er eine Pizza.', 'He had no time to cook; instead he ordered a pizza.', 'stattdessen bestellte er', 'stattdessen ("instead") + Verb₂ + Subject.'],
    ['konj-adverbien-b1', 'Beruf & Studium', 'Alle Unterlagen fehlen, folglich können wir nicht beginnen.', 'All documents are missing; consequently we cannot start.', 'folglich können wir', 'folglich ("consequently") + Verb₂ + Subject.'],
    ['rel-wo-was', 'Reise & Freizeit', 'Berlin, wo ich drei Jahre gelebt habe, verändert sich schnell.', 'Berlin, where I lived for three years, is changing quickly.', 'wo ich ... gelebt habe', 'With cities and countries without articles, use relative adverb "wo".'],
    ['rel-wo-was', 'Alltag', 'Er hat die Prüfung bestanden, was uns alle sehr gefreut hat.', 'He passed the exam, which made us all very happy.', ', was uns ... gefreut hat', '", was" can refer back to an ENTIRE previous clause!'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const adverbs = [
    ['allerdings', 'however / though'], ['dennoch', 'nevertheless'],
    ['folglich', 'consequently'], ['außerdem', 'besides / moreover'],
    ['stattdessen', 'instead'], ['inzwischen', 'meanwhile'],
  ];
  CITIES.forEach((c, i) => {
    const nm = NAMES[i % NAMES.length].name;
    const [adv, enAdv] = adverbs[i % adverbs.length];
    ctx.addExample({ subtopicId: 'konj-adverbien-b1', type: pickType(i), de: `${nm} wollte nach ${c} fahren; ${adv} blieb ${i % 2 === 0 ? 'er' : 'sie'} zu Hause.`, en: `${nm} wanted to go to ${c}; ${enAdv} he/she stayed home.`, highlight: `${adv} blieb`, note: `${adv} (${enAdv}) in Position 1 triggers inversion.` });
    ctx.addExample({ subtopicId: 'rel-wo-was', type: pickType(i + 1), de: `${c}, wo ${nm} seit zwei Jahren studiert, hat eine tolle Altstadt.`, en: `${c}, where ${nm} has studied for two years, has a great old town.`, highlight: `wo ... studiert`, note: 'Relative "wo" for cities.' });
    ctx.addExample({ subtopicId: 'zweigliedrig-b1', type: 'Kontrast', de: `Einerseits gefällt ${nm} ${c}, andererseits vermisst ${i % 2 === 0 ? 'er' : 'sie'} die Berge.`, en: `On one hand ${nm} likes ${c}, on the other hand he/she misses the mountains.`, highlight: 'Einerseits ..., andererseits', note: 'Balanced two-part connector.' });
  });

  const things = NOUNS.filter(n => ['food', 'object', 'home', 'transport', 'place', 'work'].includes(n.cat));
  things.slice(0, 30).forEach((n, i) => {
    const genNP = buildNP(n, { det: 'def', kase: 'gen' });
    const datNP = buildNP(n, { det: 'def', kase: 'dat' });
    const mod = i % 4;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'b1-gen-preps', type: pickType(i), de: `Aufgrund ${genNP} musste der Termin verschoben werden.`, en: `Due to the ${n.en}, the appointment had to be postponed.`, highlight: `Aufgrund ${genNP}`, note: 'aufgrund + Genitiv.' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'b1-local-preps', type: pickType(i), de: `Der Weg führt direkt an ${datNP} vorbei.`, en: `The path leads right past the ${n.en}.`, highlight: `an ${datNP} vorbei`, note: 'an + Dativ + vorbei.' });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'b1-temporal-preps', type: pickType(i), de: `Innerhalb einer Woche wird ${buildNP(n, { det: 'def', kase: 'nom' })} geliefert.`, en: `Within one week the ${n.en} will be delivered.`, highlight: 'Innerhalb einer Woche', note: 'innerhalb + Genitiv.' });
    } else {
      ctx.addExample({ subtopicId: 'zweigliedrig-b1', type: pickType(i), de: `Wir brauchen sowohl ${buildNP(n, { det: 'ein', kase: 'akk' })} als auch viel Geduld.`, en: `We need both a ${n.en} and lots of patience.`, highlight: 'sowohl ... als auch', note: 'Double connector.' });
    }
  });

  // ---- Exercises (108+) ----
  const mcqs = [
    ['b1-gen-preps', '___ des Streiks fuhren heute keine Straßenbahnen.', ['Aufgrund', 'Durch', 'Vorbei', 'Bis'], 0, 'aufgrund + Genitiv = due to.'],
    ['b1-local-preps', 'Wir fahren gerade ___ dem Museum ___.', ['an ... vorbei', 'auf ... vorbei', 'durch ... vorbei', 'über ... vorbei'], 0, 'vorbei an + Dativ (an dem Museum vorbei).'],
    ['rel-wo-was', 'Sie hat die Stelle bekommen, ___ mich sehr freut.', ['was', 'das', 'welches', 'wo'], 0, 'Referring back to an entire preceding clause uses ", was".'],
    ['rel-wo-was', 'München, ___ ich aufgewachsen bin, ist teuer.', ['wo', 'was', 'in dem', 'worauf'], 0, 'Cities without articles take "wo" in relative clauses.'],
    ['konj-adverbien-b1', 'Er hat viel geübt; ___ hat er den Test nicht bestanden.', ['dennoch', 'folglich', 'außerdem', 'deswegen'], 0, 'Contrast despite effort = dennoch ("nevertheless").'],
    ['konj-adverbien-b1', 'Sie hatte kein Bargeld dabei, ___ bezahlte sie mit Karte.', ['deswegen', 'dennoch', 'allerdings', 'trotzdem'], 0, 'Logical consequence = deswegen / folglich.'],
    ['zweigliedrig-b1', '___ spart das Homeoffice Zeit, ___ fehlt der direkte Kontakt.', ['Einerseits ... andererseits', 'Weder ... noch', 'Je ... desto', 'Entweder ... oder'], 0, 'Weighing pros and cons = Einerseits ..., andererseits...'],
    ['b1-temporal-preps', 'Der Umbau dauert ___ sechs Monate.', ['bis zu', 'vorbei an', 'während', 'außerhalb'], 0, '"Up to 6 months" = bis zu (+ Dativ).'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Choose the right B1 preposition or connector.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['b1-gen-preps', '', 'einer Woche erhalten Sie Bescheid. (within)', ['Innerhalb'], 'innerhalb + Genitiv'],
    ['b1-gen-preps', '', 'der Stadt gibt es viele Felder. (outside)', ['Außerhalb'], 'außerhalb + Genitiv'],
    ['b1-gen-preps', '', 'eines Briefes schickte er eine Mail. (instead of)', ['Statt', 'Anstatt'], 'statt + Genitiv'],
    ['b1-local-preps', 'Geh an der Ampel', 'und dann links! (past)', ['vorbei'], 'an ... vorbei'],
    ['rel-wo-was', 'Er kam pünktlich,', 'alle überraschte. (referring to whole clause)', ['was'], 'whole-clause relative = was'],
    ['rel-wo-was', 'Köln,', 'mein Bruder wohnt, liegt am Rhein.', ['wo'], 'city relative = wo'],
    ['konj-adverbien-b1', 'Ich koche heute nicht;', 'essen wir im Restaurant. (instead)', ['stattdessen'], 'Pos. 1 adverb'],
    ['konj-adverbien-b1', 'Der Kurs ist gut;', 'kostet er viel Geld. (however)', ['allerdings'], 'however = allerdings'],
    ['konj-adverbien-b1', 'Es ist spät;', 'müssen wir losgehen. (consequently)', ['folglich', 'deswegen', 'deshalb'], 'consequently'],
    ['zweigliedrig-b1', 'Einerseits mag ich den Sommer,', 'ist es mir oft zu heiß.', ['andererseits'], 'einerseits ... andererseits'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Fill in the missing connector or preposition.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'b1-gen-preps', en: 'Due to the rain the concert was canceled.', tokens: ['Aufgrund', 'des', 'Regens', 'wurde', 'das', 'Konzert', 'abgesagt.'], exp: 'Aufgrund + Genitiv in Position 1.' },
    { sub: 'b1-local-preps', en: 'The bus drives right past the station.', tokens: ['Der', 'Bus', 'fährt', 'am', 'Bahnhof', 'vorbei.'], exp: 'an dem (am) Bahnhof vorbei.' },
    { sub: 'konj-adverbien-b1', en: 'He had no time; instead he called briefly.', tokens: ['Er', 'hatte', 'keine', 'Zeit,', 'stattdessen', 'rief', 'er', 'kurz', 'an.'], exp: 'stattdessen (1) + rief (2) + er (3).' },
    { sub: 'rel-wo-was', en: 'She helped me, which was very kind.', tokens: ['Sie', 'hat', 'mir', 'geholfen,', 'was', 'sehr', 'nett', 'war.'], exp: ', was referring to whole clause.' },
    { sub: 'zweigliedrig-b1', en: 'On the one hand it is cheap, on the other hand far away.', tokens: ['Einerseits', 'ist', 'es', 'billig,', 'andererseits', 'weit', 'weg.'], exp: 'Einerseits + V + S, andererseits...' },
    { sub: 'b1-temporal-preps', en: 'Within two hours the problem was solved.', tokens: ['Innerhalb', 'zweier', 'Stunden', 'war', 'das', 'Problem', 'gelöst.'], exp: 'Innerhalb + Genitiv.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'b1-gen-preps', err: 'Aufgrund dem Stau kamen wir zu spät.', wrong: 'dem Stau', opts: ['des Staus', 'den Stau', 'der Stau'], ans: 0, corr: 'Aufgrund des Staus kamen wir zu spät.', exp: 'aufgrund requires Genitiv: des Staus.' },
    { sub: 'rel-wo-was', err: 'Er hat gewonnen, das mich sehr freut.', wrong: 'das', opts: ['was', 'welches', 'dem'], ans: 0, corr: 'Er hat gewonnen, was mich sehr freut.', exp: 'Referring back to an entire clause uses ", was", never ", das".' },
    { sub: 'konj-adverbien-b1', err: 'Es ist teuer, allerdings ich kaufe es.', wrong: 'ich kaufe', opts: ['kaufe ich', 'ich kaufen', 'kauft ich'], ans: 0, corr: 'Es ist teuer, allerdings kaufe ich es.', exp: 'allerdings occupies Position 1 → V2 inversion.' },
    { sub: 'b1-local-preps', err: 'Wir gehen den Park vorbei.', wrong: 'den Park vorbei', opts: ['am Park vorbei.', 'auf den Park vorbei.', 'im Park vorbei.'], ans: 0, corr: 'Wir gehen am Park vorbei.', exp: 'Fixed pattern: an + Dativ + vorbei.' },
    { sub: 'konj-adverbien-b1', err: 'Sie lernt viel, außerdem sie arbeitet.', wrong: 'sie arbeitet', opts: ['arbeitet sie.', 'arbeiten sie.', 'sie arbeiten.'], ans: 0, corr: 'Sie lernt viel, außerdem arbeitet sie.', exp: 'außerdem sits in Position 1 → arbeitet sie.' },
    { sub: 'b1-temporal-preps', err: 'Innerhalb einen Tag war alles fertig.', wrong: 'einen Tag', opts: ['eines Tages', 'einem Tag', 'einer Tag'], ans: 0, corr: 'Innerhalb eines Tages war alles fertig.', exp: 'innerhalb + Genitiv → eines Tages.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['b1-gen-preps', 'Weil das Wetter schlecht war, blieben wir hier.', 'Rewrite starting with "Aufgrund des..."', ['Aufgrund des schlechten Wetters blieben wir hier.'], 'Aufgrund + Genitiv', 'Aufgrund des schlechten Wetters blieben wir hier.'],
    ['konj-adverbien-b1', 'Es ist kalt, aber wir gehen raus.', 'Replace "aber" with "dennoch" (inversion)', ['Es ist kalt, dennoch gehen wir raus.'], 'dennoch gehen wir', 'Es ist kalt, dennoch gehen wir raus.'],
    ['konj-adverbien-b1', 'Ich koche nicht. Ich bestelle Pizza.', 'Combine using "stattdessen"', ['Ich koche nicht, stattdessen bestelle ich Pizza.'], 'stattdessen bestelle ich', 'Ich koche nicht, stattdessen bestelle ich Pizza.'],
    ['rel-wo-was', 'Er kam pünktlich. Das hat mich gefreut.', 'Combine using ", was..."', ['Er kam pünktlich, was mich gefreut hat.'], ', was ... hat', 'Er kam pünktlich, was mich gefreut hat.'],
    ['zweigliedrig-b1', 'Die Wohnung ist hell. Sie ist auch ruhig.', 'Combine with "sowohl ... als auch"', ['Die Wohnung ist sowohl hell als auch ruhig.'], 'sowohl ... als auch', 'Die Wohnung ist sowohl hell als auch ruhig.'],
    ['b1-local-preps', 'Wir gehen an der Bank vorbei.', 'Change "Bank" to "Post"', ['Wir gehen an der Post vorbei.'], 'an + Dativ + vorbei', 'Wir gehen an der Post vorbei.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  for (let i = 0; i < 66; i++) {
    const c = CITIES[i % CITIES.length];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addContrast({ subtopicId: 'rel-wo-was', difficulty: 'basis', prompt: 'was or das?', sentence: `Sie hat das Stipendium in ${c} erhalten, ___ toll ist.`, pair: ['was', 'das'], answerIndex: 0, explanation: 'Whole-clause reference takes relative pronoun "was".' });
    } else if (mod === 1) {
      ctx.addContrast({ subtopicId: 'konj-adverbien-b1', difficulty: 'sicher', prompt: 'Inversion after adverb?', sentence: `Das Ticket nach ${c} ist teuer; allerdings ___`, pair: ['lohnt sich die Reise.', 'die Reise lohnt sich.'], answerIndex: 0, explanation: 'allerdings in Pos. 1 → Verb (lohnt) comes immediately.' });
    } else if (mod === 2) {
      ctx.addContrast({ subtopicId: 'b1-gen-preps', difficulty: 'basis', prompt: 'Genitiv check:', sentence: `Außerhalb ___ gibt es viele Wanderwege.`, pair: ['der Stadt', 'die Stadt'], answerIndex: 0, explanation: 'außerhalb + Genitiv feminine → der Stadt.' });
    } else if (mod === 3) {
      ctx.addContrast({ subtopicId: 'b1-local-preps', difficulty: 'basis', prompt: 'Pick the right local preposition.', sentence: `Wir spazieren ___ dem Rathaus in ${c} vorbei.`, pair: ['an', 'auf'], answerIndex: 0, explanation: 'vorbei an + Dativ.' });
    } else if (mod === 4) {
      ctx.addContrast({ subtopicId: 'zweigliedrig-b1', difficulty: 'basis', prompt: 'Pick the balanced pair.', sentence: `___ ist ${c} modern, ___ hat es viel Geschichte.`, pair: ['Einerseits ... andererseits', 'Weder ... noch'], answerIndex: 0, explanation: 'Balanced contrast = Einerseits ..., andererseits.' });
    } else {
      ctx.addContrast({ subtopicId: 'b1-temporal-preps', difficulty: 'basis', prompt: 'Pick the right temporal preposition.', sentence: `___ eines Monats fahren wir nach ${c}.`, pair: ['Innerhalb', 'Vorbei'], answerIndex: 0, explanation: 'innerhalb + Genitiv = within.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Master B1 prepositions and discourse connectors: Genitiv prepositions (aufgrund, statt, innerhalb, außerhalb), spatial/temporal B1 prepositions, double connectors (einerseits...andererseits), Position-1 adverbs (allerdings, dennoch, folglich, außerdem, stattdessen), and relative was/wo.',
    keyRules: [
      { title: 'Position-1 Conjunctional Adverbs', formula: 'allerdings, dennoch, folglich, außerdem, stattdessen, inzwischen + VERB (Pos. 2) + Subject', explanation: 'Unlike ADUSO (Pos. 0) and weil (verb end), all conjunctional adverbs occupy Position 1 and trigger V2 inversion.' },
      { title: 'Relative Pronouns „was“ & „wo“', formula: 'Whole clause / alles / etwas / nichts → , was ... | Cities/Countries (no article) → , wo ...', explanation: '"Sie bestand die Prüfung, was mich freute" — "was" summarizes the whole event!' },
      { title: 'B1 Genitiv & Local Prepositions', formula: 'aufgrund / statt / innerhalb / außerhalb + Genitiv | an + Dativ + vorbei', explanation: 'Keep Genitiv articles (des/der/eines/einer) sharp in formal writing.' },
    ],
    tables: [
      {
        id: 'b1-09-advs',
        caption: 'High-Frequency B1 Conjunctional Adverbs (Position 1 → Inversion)',
        headers: ['Adverb', 'Meaning', 'Logical Function', 'Example'],
        rows: [
          ['allerdings', 'however / admittedly', 'Restriction', 'Es ist gut; allerdings fehlt ein Detail.'],
          ['dennoch', 'nevertheless', 'Concession', 'Es regnet; dennoch gehen wir raus.'],
          ['folglich', 'consequently', 'Result', 'Er fehlt; folglich verschieben wir es.'],
          ['außerdem', 'moreover / besides', 'Addition', 'Es ist nah; außerdem ist es billig.'],
          ['stattdessen', 'instead', 'Replacement', 'Er kam nicht; stattdessen rief er an.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Er kam zu spät, das mich geärgert hat.', right: 'Er kam zu spät, was mich geärgert hat.', why: 'When referring back to an entire clause, use ", was", not ", das".' },
      { wrong: 'Es ist teuer, allerdings es ist gut.', right: 'Es ist teuer, allerdings ist es gut.', why: 'allerdings takes Position 1, so the verb "ist" takes Position 2.' },
    ],
    subtopicDetails: {
      'b1-gen-preps': { explanation: 'aufgrund, statt, innerhalb, außerhalb + Genitiv.', formula: 'Prep + Genitiv' },
      'b1-local-preps': { explanation: 'an + Dat + vorbei, durch + Akk + hindurch, gegenüber.', formula: 'an ... vorbei / durch ... hindurch' },
      'b1-temporal-preps': { explanation: 'innerhalb, während, bis zu, zwischen.', formula: 'bis zu + Dat / innerhalb + Gen' },
      'zweigliedrig-b1': { explanation: 'einerseits...andererseits, je...desto, sowohl...als auch, weder...noch.', formula: 'Two-part connectors' },
      'konj-adverbien-b1': { explanation: 'allerdings, dennoch, folglich, außerdem, stattdessen, inzwischen.', formula: 'Adverb (Pos. 1) + Verb₂ + S' },
      'rel-wo-was': { explanation: 'was after clauses/indefinites; wo for geographical locations.', formula: '..., was / Berlin, wo...' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== B1-10: Word Formation & Discourse ====================
export function buildB1_10() {
  const ctx = createTopicContext('b1-10');

  const core = [
    ['noun-suffixes', 'Beruf & Studium', 'Die Entscheidung der Abteilung brachte eine große Verbesserung.', 'The department’s decision brought a big improvement.', 'Entscheidung / Abteilung / Verbesserung', 'Every noun ending in -ung, -heit, -keit, -schaft, -tion, -ität is ALWAYS feminine (die)!'],
    ['noun-suffixes', 'Alltag', 'Die Freundschaft und die Ehrlichkeit sind mir sehr wichtig.', 'Friendship and honesty are very important to me.', 'Freundschaft / Ehrlichkeit', '-schaft and -heit/-keit → always feminine (die).'],
    ['adj-prefixes-suffixes', 'Alltag', 'Dieses Problem ist unlösbar, aber der Plan ist machbar.', 'This problem is unsolvable, but the plan is feasible.', 'unlösbar / machbar', 'un- negates adjectives; -bar means "-able" (can be done).'],
    ['adj-prefixes-suffixes', 'Beruf & Studium', 'Er hat eine kostenlose App für einen sinnvollen Alltag entwickelt.', 'He developed a free app for a meaningful everyday life.', 'kostenlose / sinnvollen', '-los = "-less / without"; -voll = "-ful / rich in".'],
    ['compound-nouns', 'Beruf & Studium', 'Der Arbeitsplatz in der Sprachschule ist sehr modern.', 'The workplace at the language school is very modern.', 'Arbeitsplatz / Sprachschule', 'Compound nouns ALWAYS take the gender of the LAST noun (der Platz → der Arbeitsplatz)!'],
    ['modal-particles', 'Dialog', 'Komm doch mal vorbei! Das ist ja gar nicht weit!', 'Do come by sometime! That’s not far at all (as you see)!', 'doch mal / ja', 'Modal particles add tone: doch (warm urging), mal (casual), ja (shared surprise/fact), halt/eben (inevitable), denn (curious question).'],
    ['modal-particles', 'Dialog', 'Wo wohnst du denn eigentlich? — Ich wohne eben hier um die Ecke.', 'Where do you actually live then? — I just live right around the corner.', 'denn eigentlich / eben', 'denn + eigentlich soften questions; eben/halt = "just / simply".'],
    ['es-placeholders', 'Beruf & Studium', 'Es freut mich sehr, dass Sie das Angebot annehmen.', 'I am very glad that you accept the offer.', 'Es freut mich ..., dass', 'es acts as placeholder in Position 1 for a delayed dass or zu-infinitive clause.'],
    ['negation-b1', 'Alltag', 'Er hat kaum geschlafen und interessiert sich keineswegs für Sport.', 'He barely slept and is by no means interested in sports.', 'kaum / keineswegs', 'B1 nuanced negation: kaum (hardly), nie/niemals (never), nirgendwo (nowhere), keineswegs (by no means).'],
  ];
  core.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  const compounds = [
    ['die Arbeit', 'der Platz', 'der Arbeitsplatz', 'workplace', 'linking -s-'],
    ['die Sprache', 'die Schule', 'die Sprachschule', 'language school', 'drops -e'],
    ['der Sommer', 'der Urlaub', 'der Sommerurlaub', 'summer vacation', 'direct join'],
    ['das Haus', 'die Tür', 'die Haustür', 'front door', 'last noun die Tür → die'],
    ['die Stadt', 'das Zentrum', 'das Stadtzentrum', 'city center', 'last noun das Zentrum → das'],
    ['der Kaffee', 'die Tasse', 'die Kaffeetasse', 'coffee cup', 'last noun die Tasse → die'],
    ['das Fahrrad', 'der Weg', 'der Fahrradweg', 'bike path', 'last noun der Weg → der'],
    ['die Prüfung', 'die Angst', 'die Prüfungsangst', 'exam anxiety', 'linking -s- after -ung!'],
    ['die Gesundheit', 'das System', 'das Gesundheitssystem', 'healthcare system', 'linking -s- after -heit!'],
    ['das Kind', 'der Garten', 'der Kindergarten', 'kindergarten', 'linking -er-'],
  ];
  compounds.forEach(([n1, n2, comp, en, note], i) => {
    ctx.addExample({ subtopicId: 'compound-nouns', type: pickType(i), de: `${n1} + ${n2} → ${comp} (${en}) ist heute wichtig.`, en: `Compound noun: ${comp} (${en}).`, highlight: comp, note: `Gender follows the LAST component (${n2}): ${note}.` });
  });

  const suffixes = [
    ['die Wohnung', '-ung', 'apartment'], ['die Gesundheit', '-heit', 'health'],
    ['die Möglichkeit', '-keit', 'possibility'], ['die Gesellschaft', '-schaft', 'society'],
    ['die Information', '-tion', 'information'], ['die Universität', '-tät', 'university'],
    ['die Erklärung', '-ung', 'explanation'], ['die Sicherheit', '-heit', 'safety/certainty'],
    ['die Pünktlichkeit', '-keit', 'punctuality'], ['die Freundschaft', '-schaft', 'friendship'],
  ];
  suffixes.forEach(([noun, suf, en], i) => {
    ctx.addExample({ subtopicId: 'noun-suffixes', type: pickType(i), de: `${cap(noun)} (${en}) spielt im Alltag eine große Rolle.`, en: `${cap(en)} plays a major role in daily life.`, highlight: noun, note: `All nouns ending in ${suf} are feminine (die).` });
  });

  const adjWordForm = [
    ['unfreundlich', 'un-', 'unfriendly'], ['unmöglich', 'un-', 'impossible'],
    ['trinkbar', '-bar', 'drinkable'], ['essbar', '-bar', 'edible'],
    ['arbeitslos', '-los', 'unemployed'], ['fehlerlos', '-los', 'flawless'],
    ['hilfreich', '-reich', 'helpful'], ['wertvoll', '-voll', 'valuable'],
    ['freundlich', '-lich', 'friendly'], ['sportlich', '-lich', 'athletic'],
  ];
  adjWordForm.forEach(([adj, aff, en], i) => {
    ctx.addExample({ subtopicId: 'adj-prefixes-suffixes', type: pickType(i), de: `Das ist eine wirklich ${adj}e Situation (${en}).`.replace('ee', 'e'), en: `Adjective formation with ${aff}: ${adj} (${en}).`, highlight: adj, note: `Word-formation affix ${aff}.` });
  });

  // Modal particles, es placeholders, B1 negation expansion to 120+
  const particles = [
    ['doch', 'Das weißt du doch schon lange!', 'You’ve known that for a long time (after all)!'],
    ['ja', 'Du sprichst ja schon fließend Deutsch!', 'Why, you already speak fluent German!'],
    ['mal', 'Schau dir das mal kurz an!', 'Just take a quick look at this!'],
    ['halt', 'Das dauert halt manchmal etwas länger.', 'That just takes a bit longer sometimes.'],
    ['denn', 'Was machst du denn hier?', 'What are you doing here then?'],
    ['eigentlich', 'Hast du eigentlich schon gefrühstückt?', 'Have you actually had breakfast yet?'],
  ];
  NAMES.forEach((nm, i) => {
    particles.forEach(([p, de, en], j) => {
      if (ctx.examples.length >= 122) return;
      ctx.addExample({ subtopicId: 'modal-particles', type: 'Dialog', de: `${nm.name}: „${de}“`, en: `${nm.name}: "${en}"`, highlight: p, note: `Modal particle „${p}“ flavors attitude/tone.` });
    });
    const c = CITIES[i % CITIES.length];
    ctx.addExample({ subtopicId: 'es-placeholders', type: pickType(i), de: `Es lohnt sich wirklich, ${c} im Frühling zu besuchen.`, en: `It is really worth visiting ${c} in spring.`, highlight: 'Es lohnt sich ..., zu besuchen', note: 'Placeholder es in Pos. 1 + zu-infinitive.' });
    ctx.addExample({ subtopicId: 'negation-b1', type: pickType(i + 1), de: `${nm.name} war bisher nirgendwo so zufrieden wie in ${c} und hat kaum Heimweh.`, en: `${nm.name} was nowhere as satisfied as in ${c} and barely feels homesick.`, highlight: 'nirgendwo / kaum', note: 'B1 negative adverbs.' });
  });

  // ---- Exercises (108+) ----
  const mcqs = [
    ['compound-nouns', 'Welchen Artikel hat „das Fahrrad + der Weg = ___ Fahrradweg“?', ['der', 'das', 'die', 'den'], 0, 'Compound nouns ALWAYS inherit the gender of the LAST noun (der Weg → der Fahrradweg).'],
    ['compound-nouns', 'Welchen Artikel hat „die Stadt + das Zentrum = ___ Stadtzentrum“?', ['das', 'der', 'die', 'dem'], 0, 'Last noun = das Zentrum → das Stadtzentrum.'],
    ['noun-suffixes', 'Welchen Artikel haben Nomen mit -ung, -heit, -keit, -schaft, -tät?', ['Immer die (feminin)', 'Immer der (maskulin)', 'Immer das (neutrum)', 'Unterschiedlich'], 0, 'All of these noun suffixes are 100% feminine (die)!'],
    ['adj-prefixes-suffixes', 'Was bedeutet „alkoholfrei / fehlerlos“ (-los / -frei)?', ['ohne Alkohol / ohne Fehler', 'mit viel Alkohol', 'sehr groß', 'nicht möglich'], 0, '-los and -frei express "without X".'],
    ['adj-prefixes-suffixes', 'Was bedeutet das Suffix „-bar“ (z. B. trinkbar, lesbar)?', ['kann getrunken / gelesen werden', 'ohne Wasser', 'sehr teuer', 'gegen das Gesetz'], 0, '-bar corresponds to English "-able/-ible" (passive possibility).'],
    ['modal-particles', 'Welche Partikel macht eine Frage freundlicher und neugieriger? „Wie heißt du ___?“', ['denn', 'ja', 'halt', 'keineswegs'], 0, 'denn softens W- and Yes/No questions ("so / then").'],
    ['es-placeholders', '___ freut mich sehr, dass du die Prüfung bestanden hast.', ['Es', 'Man', 'Das', 'Was'], 0, 'Placeholder "Es" holds Position 1 when the dass-clause follows later.'],
    ['negation-b1', 'Ich habe heute Nacht ___ zwei Stunden geschlafen. ("barely / hardly")', ['kaum', 'keineswegs', 'nirgendwo', 'nie'], 0, 'barely/hardly = kaum.'],
  ];
  mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right B1 word-formation or discourse option.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const fills = [
    ['compound-nouns', 'die Arbeit + der Platz = der', '.', ['Arbeitsplatz'], 'Linking -s-!'],
    ['compound-nouns', 'das Haus + die Tür =', 'Haustür. (article)', ['die'], 'Gender of Tür'],
    ['compound-nouns', 'die Zeitung + der Artikel =', 'Zeitungsartikel. (article)', ['der'], 'Gender of Artikel'],
    ['noun-suffixes', 'Aus „entscheiden“ wird: die', '. (-ung)', ['Entscheidung'], 'Capitalized noun'],
    ['noun-suffixes', 'Aus „gesund“ wird: die', '. (-heit)', ['Gesundheit'], 'gesund + heit'],
    ['noun-suffixes', 'Aus „pünktlich“ wird: die', '. (-keit)', ['Pünktlichkeit'], '-lich takes -keit!'],
    ['adj-prefixes-suffixes', 'Gegenteil von „möglich“:', '. (un-)', ['unmöglich'], 'un + möglich'],
    ['adj-prefixes-suffixes', 'Ohne Arbeit =', '. (-los)', ['arbeitslos'], 'arbeit + s + los'],
    ['es-placeholders', '', 'ist wichtig, jeden Tag Wasser zu trinken.', ['Es'], 'Placeholder es'],
    ['negation-b1', 'Mein Schlüssel ist', 'zu finden! (nowhere)', ['nirgendwo'], 'nowhere = nirgendwo'],
  ];
  fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Type the correct German word or article.', before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const reorders = [
    { sub: 'es-placeholders', en: 'It is nice that you are visiting us.', tokens: ['Es', 'ist', 'schön,', 'dass', 'du', 'uns', 'besuchst.'], exp: 'Placeholder Es in Pos. 1.' },
    { sub: 'modal-particles', en: 'Just come by briefly tomorrow!', tokens: ['Komm', 'doch', 'morgen', 'mal', 'kurz', 'vorbei!'], exp: 'doch + mal soften imperatives.' },
    { sub: 'negation-b1', en: 'She barely had time for lunch.', tokens: ['Sie', 'hatte', 'kaum', 'Zeit', 'fürs', 'Mittagessen.'], exp: 'kaum Zeit.' },
    { sub: 'compound-nouns', en: 'The language school is near the center.', tokens: ['Die', 'Sprachschule', 'liegt', 'nah', 'am', 'Zentrum.'], exp: 'die Sprachschule.' },
    { sub: 'noun-suffixes', en: 'Punctuality is very important at work.', tokens: ['Die', 'Pünktlichkeit', 'ist', 'bei', 'der', 'Arbeit', 'sehr', 'wichtig.'], exp: 'die Pünktlichkeit.' },
    { sub: 'es-placeholders', en: 'It is worth learning German well.', tokens: ['Es', 'lohnt', 'sich,', 'gut', 'Deutsch', 'zu', 'lernen.'], exp: 'Es lohnt sich, ... zu lernen.' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const errs = [
    { sub: 'compound-nouns', err: 'Das Schreibtisch steht am Fenster.', wrong: 'Das Schreibtisch', opts: ['Der Schreibtisch', 'Die Schreibtisch', 'Den Schreibtisch'], ans: 0, corr: 'Der Schreibtisch steht am Fenster.', exp: 'der Tisch → der Schreibtisch (last noun decides gender).' },
    { sub: 'noun-suffixes', err: 'Der Freiheit ist ein hohes Gut.', wrong: 'Der Freiheit', opts: ['Die Freiheit', 'Das Freiheit', 'Den Freiheit'], ans: 0, corr: 'Die Freiheit ist ein hohes Gut.', exp: 'All -heit nouns are feminine (die).' },
    { sub: 'noun-suffixes', err: 'Das Universität liegt im Zentrum.', wrong: 'Das Universität', opts: ['Die Universität', 'Der Universität', 'Den Universität'], ans: 0, corr: 'Die Universität liegt im Zentrum.', exp: 'All -tät nouns are feminine (die).' },
    { sub: 'es-placeholders', err: 'Dass du kommst, es freut mich.', wrong: 'es freut mich', opts: ['freut mich.', 'freut es mich.', 'mich freut.'], ans: 0, corr: 'Dass du kommst, freut mich.', exp: 'Drop the placeholder "es" when the dass-clause itself moves to Position 1!' },
    { sub: 'negation-b1', err: 'Ich habe nirgendwo nicht mein Handy gefunden.', wrong: 'nirgendwo nicht', opts: ['nirgendwo', 'nicht nirgendwo', 'kein nirgendwo'], ans: 0, corr: 'Ich habe nirgendwo mein Handy gefunden.', exp: 'nirgendwo is already negative—do not double-negate with nicht.' },
    { sub: 'compound-nouns', err: 'Die Wohnzimmer ist sehr hell.', wrong: 'Die Wohnzimmer', opts: ['Das Wohnzimmer', 'Der Wohnzimmer', 'Dem Wohnzimmer'], ans: 0, corr: 'Das Wohnzimmer ist sehr hell.', exp: 'das Zimmer → das Wohnzimmer.' },
  ];
  errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const trans = [
    ['es-placeholders', 'Dass Sie pünktlich sind, freut mich.', 'Start with placeholder "Es..."', ['Es freut mich, dass Sie pünktlich sind.'], 'Es freut mich, dass...', 'Es freut mich, dass Sie pünktlich sind.'],
    ['es-placeholders', 'Es ist wichtig, Sport zu treiben.', 'Front the infinitive clause (drop Es!)', ['Sport zu treiben, ist wichtig.', 'Sport zu treiben ist wichtig.'], 'Drop placeholder Es', 'Sport zu treiben, ist wichtig.'],
    ['adj-prefixes-suffixes', 'Man kann das Wasser trinken.', 'Rewrite using a -bar adjective: "Das Wasser ist..."', ['Das Wasser ist trinkbar.'], 'trinkbar', 'Das Wasser ist trinkbar.'],
    ['adj-prefixes-suffixes', 'Er hat keine Arbeit.', 'Rewrite using a -los adjective: "Er ist..."', ['Er ist arbeitslos.'], 'arbeitslos', 'Er ist arbeitslos.'],
    ['noun-suffixes', 'Wir entscheiden heute.', 'Nominalize "entscheiden" with -ung: "Wir treffen heute eine..."', ['Wir treffen heute eine Entscheidung.'], 'Entscheidung', 'Wir treffen heute eine Entscheidung.'],
    ['negation-b1', 'Ich habe fast keine Zeit.', 'Rewrite using "kaum"', ['Ich habe kaum Zeit.'], 'kaum Zeit', 'Ich habe kaum Zeit.'],
  ];
  trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform using B1 word formation or discourse rules.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts to exceed 108
  const cList = [
    ['___ Wohnung (die) + ___ Preis (der) = ___ Wohnungspreis', ['der', 'die'], 0, 'compound-nouns', 'Last noun = der Preis → der Wohnungspreis.'],
    ['___ Arbeit (die) + ___ Zimmer (das) = ___ Arbeitszimmer', ['das', 'die'], 0, 'compound-nouns', 'Last noun = das Zimmer → das Arbeitszimmer.'],
    ['___ Kinder (die) + ___ Buch (das) = ___ Kinderbuch', ['das', 'die'], 0, 'compound-nouns', 'Last noun = das Buch → das Kinderbuch.'],
    ['___ Sommer (der) + ___ Reise (die) = ___ Sommerreise', ['die', 'der'], 0, 'compound-nouns', 'Last noun = die Reise → die Sommerreise.'],
    ['___ Qualität (-tät)', ['die', 'das'], 0, 'noun-suffixes', '-tät is always feminine.'],
    ['___ Nation (-tion)', ['die', 'der'], 0, 'noun-suffixes', '-tion is always feminine.'],
    ['___ Mannschaft (-schaft)', ['die', 'das'], 0, 'noun-suffixes', '-schaft is always feminine.'],
    ['___ Freundlichkeit (-keit)', ['die', 'der'], 0, 'noun-suffixes', '-keit is always feminine.'],
    ['___ Freiheit (-heit)', ['die', 'das'], 0, 'noun-suffixes', '-heit is always feminine.'],
    ['___ Lösung (-ung)', ['die', 'der'], 0, 'noun-suffixes', '-ung is always feminine.'],
  ];
  cList.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Select the right article.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  for (let i = 0; i < 62; i++) {
    const mod = i % 6;
    if (mod === 0) {
      const comp = compounds[i % compounds.length];
      const art = comp[2].split(' ')[0];
      const noun = comp[2].split(' ')[1];
      ctx.addContrast({ subtopicId: 'compound-nouns', difficulty: 'basis', prompt: 'Gender of compound noun:', sentence: `${comp[0]} + ${comp[1]} = ___ ${noun}`, pair: [art, art === 'der' ? 'die' : art === 'die' ? 'das' : 'der'], answerIndex: 0, explanation: `Gender comes from the last word (${comp[1]}) → ${comp[2]}.` });
    } else if (mod === 1) {
      const pair = [
        ['Mach ___ kurz das Fenster auf! (casual softening)', 'mal', 'keineswegs'],
        ['Du sprichst ___ super Deutsch! (pleasant surprise)', 'ja', 'nie'],
        ['Das ist ___ kein Problem! (reassuring)', 'doch', 'kaum'],
        ['Wann kommst du ___ an? (curious question)', 'denn', 'halt'],
        ['Das ist ___ manchmal so. (inevitable fact)', 'eben', 'denn'],
      ][i % 5];
      ctx.addContrast({ subtopicId: 'modal-particles', difficulty: 'sicher', prompt: 'Pick the fitting modal particle.', sentence: pair[0], pair: [pair[1], pair[2]], answerIndex: 0, explanation: `Modal particle "${pair[1]}" matches the nuance.` });
    } else if (mod === 2) {
      const wf = adjWordForm[i % adjWordForm.length];
      ctx.addContrast({ subtopicId: 'adj-prefixes-suffixes', difficulty: 'basis', prompt: 'Word formation meaning:', sentence: `Was passt zu „${wf[2]}“?`, pair: [wf[0], wf[0] === 'trinkbar' ? 'trinklos' : 'untrink'], answerIndex: 0, explanation: `${wf[0]} = ${wf[2]} (${wf[1]}).` });
    } else if (mod === 3) {
      const c = CITIES[i % CITIES.length];
      ctx.addContrast({ subtopicId: 'es-placeholders', difficulty: 'sicher', prompt: 'Keep or drop "es"?', sentence: `Dass ${c} schön ist, ___`, pair: ['weiß jeder.', 'es weiß jeder.'], answerIndex: 0, explanation: 'When the dass-clause takes Position 1, drop the placeholder "es"!' });
    } else if (mod === 4) {
      const c = CITIES[i % CITIES.length];
      ctx.addContrast({ subtopicId: 'negation-b1', difficulty: 'basis', prompt: 'Pick the right B1 negation.', sentence: `In ${c} habe ich ___ Probleme gehabt. ("hardly any")`, pair: ['kaum', 'nirgendwo'], answerIndex: 0, explanation: 'hardly any = kaum.' });
    } else {
      const suf = suffixes[i % suffixes.length];
      const bare = suf[0].replace('die ', '');
      ctx.addContrast({ subtopicId: 'noun-suffixes', difficulty: 'basis', prompt: 'Pick the article for this suffix.', sentence: `___ ${bare} (${suf[1]})`, pair: ['die', 'das'], answerIndex: 0, explanation: `Nouns ending in ${suf[1]} are always feminine (die).` });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Polish B1 fluency with German word formation & discourse tools: feminine noun suffixes (-ung, -heit, -keit, -schaft, -tion, -tät), adjective affixes (un-, -bar, -los, -voll), compound noun gender rules, modal particles (doch, ja, mal, halt, denn, eigentlich), placeholder es, and nuanced negation.',
    keyRules: [
      { title: 'Compound Noun Gender Rule', formula: '[Modifier(s)] + [Base Noun] → Gender & Plural come ALWAYS from the LAST noun!', explanation: 'der Arbeit-s-platz (der Platz), die Sprach-schule (die Schule), das Stadt-zentrum (das Zentrum). Watch linking -s- after -ung, -heit, -keit, -schaft, -tion!' },
      { title: '100% Feminine Noun Suffixes', formula: 'die: -ung, -heit, -keit, -schaft, -tion, -tät, -ie, -in', explanation: 'If a noun ends in any of these suffixes, its article is ALWAYS die.' },
      { title: 'Modal Particles & Placeholder „es“', formula: 'doch (reassure) • ja (shared fact) • mal (soften) • denn (in Q) • eben/halt (simply) | Drop „es“ if dass-clause is Pos. 1!', explanation: '"Es freut mich, dass du kommst" → "Dass du kommst, freut mich" (no es!).' },
    ],
    tables: [
      {
        id: 'b1-10-particles',
        caption: 'Common German Modal Particles',
        headers: ['Particle', 'Context', 'Nuance / Meaning', 'Example'],
        rows: [
          ['doch', 'Statements / Imperatives', 'Reminder / friendly urging ("after all")', 'Komm doch rein!'],
          ['ja', 'Statements', 'Surprise / shared obvious fact', 'Das ist ja toll!'],
          ['mal', 'Requests / Questions', 'Makes request casual ("just")', 'Kannst du mal schauen?'],
          ['denn', 'Questions only', 'Warm interest ("then / so")', 'Woher kommst du denn?'],
          ['eben / halt', 'Statements', 'Unchangeable fact ("just / simply")', 'Das ist eben so.'],
          ['eigentlich', 'Questions / Topic shift', '"Actually / by the way"', 'Wie spät ist es eigentlich?'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Dass du kommst, es freut mich.', right: 'Dass du kommst, freut mich.', why: 'Placeholder "es" disappears when the subordinate or infinitive clause moves into Position 1.' },
      { wrong: 'Die Arbeitsplatz / Das Freiheit', right: 'Der Arbeitsplatz / Die Freiheit', why: 'Compounds take the last noun’s gender (der Platz), and -heit/-ung/-keit/-schaft/-tät/-tion are always die.' },
      { wrong: 'Ich war nirgendwo nicht.', right: 'Ich war nirgendwo.', why: 'kaum, nie, niemand, nichts, and nirgendwo already negate the sentence.' },
    ],
    subtopicDetails: {
      'noun-suffixes': { explanation: 'Suffixes that reliably determine feminine gender (die) and nominalize verbs/adjectives.', formula: '-ung, -heit, -keit, -schaft, -tion, -tät → die' },
      'adj-prefixes-suffixes': { explanation: 'Build and decode adjectives with un-, -bar (-able), -los (-less), -voll, -ig, -lich.', formula: 'un- / -bar / -los / -voll' },
      'compound-nouns': { explanation: 'Join nouns using linking -s-/-n-/-er-; final component sets gender & plural.', formula: 'Noun₁ + (s/n) + Noun₂ (takes gender of Noun₂)' },
      'modal-particles': { explanation: 'Unstressed attitude words sitting in the middle field.', formula: 'doch, ja, mal, halt, denn, eigentlich' },
      'es-placeholders': { explanation: 'Placeholder es in Pos. 1 anticipating a dass or zu-infinitive clause.', formula: 'Es ist schön, dass... ↔ Dass..., ist schön.' },
      'negation-b1': { explanation: 'Gradual and total negation: kaum, nie, nirgendwo, keineswegs.', formula: 'kaum / nie / nirgendwo / keineswegs' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}
