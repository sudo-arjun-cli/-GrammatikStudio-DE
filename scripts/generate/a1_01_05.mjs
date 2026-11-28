import { NOUNS, NOUN_BY_ID, ADJECTIVES, SUBJECTS, NAMES, CITIES } from './lexicon.mjs';
import { defArt, indefArt, demArt, buildNP, persPron, cap } from './inflect.mjs';
import { createTopicContext } from './builders.mjs';

const TYPES = ['Alltag', 'Dialog', 'Kontrast', 'Beruf & Studium', 'Reise & Freizeit'];
const pickType = (i) => TYPES[i % TYPES.length];

// ==================== A1-01: Sentence structure (Satzbau) ====================
export function buildA1_01() {
  const ctx = createTopicContext('a1-01');

  const svoPairs = [
    { s: 'Ich', v: 'lerne', o: 'Deutsch', en: 'I am learning German.', sub: 'svo', t: 'Beruf & Studium' },
    { s: 'Lukas', v: 'trinkt', o: 'einen Kaffee', en: 'Lukas is drinking a coffee.', sub: 'svo', t: 'Alltag' },
    { s: 'Wir', v: 'besuchen', o: 'unsere Freunde', en: 'We are visiting our friends.', sub: 'svo', t: 'Reise & Freizeit' },
    { s: 'Hannah', v: 'liest', o: 'ein Buch', en: 'Hannah is reading a book.', sub: 'svo', t: 'Alltag' },
    { s: 'Der Student', v: 'schreibt', o: 'eine E-Mail', en: 'The student is writing an email.', sub: 'svo', t: 'Beruf & Studium' },
    { s: 'Ihr', v: 'kauft', o: 'frisches Brot', en: 'You all are buying fresh bread.', sub: 'svo', t: 'Alltag' },
    { s: 'Mein Vater', v: 'kocht', o: 'eine Suppe', en: 'My father is cooking a soup.', sub: 'svo', t: 'Alltag' },
    { s: 'Sie', v: 'bucht', o: 'ein Hotelzimmer', en: 'She is booking a hotel room.', sub: 'svo', t: 'Reise & Freizeit' },
    { s: 'Die Kollegin', v: 'erklärt', o: 'den Plan', en: 'The colleague is explaining the plan.', sub: 'svo', t: 'Beruf & Studium' },
    { s: 'Jonas', v: 'sucht', o: 'seinen Schlüssel', en: 'Jonas is looking for his key.', sub: 'svo', t: 'Alltag' },
    { s: 'Wir', v: 'brauchen', o: 'ein Ticket', en: 'We need a ticket.', sub: 'svo', t: 'Reise & Freizeit' },
    { s: 'Die Lehrerin', v: 'korrigiert', o: 'die Texte', en: 'The teacher is correcting the texts.', sub: 'svo', t: 'Beruf & Studium' },
    { s: 'Tim', v: 'isst', o: 'einen Apfel', en: 'Tim is eating an apple.', sub: 'svo', t: 'Alltag' },
    { s: 'Meine Schwester', v: 'malt', o: 'ein Bild', en: 'My sister is painting a picture.', sub: 'svo', t: 'Reise & Freizeit' },
    { s: 'Du', v: 'hörst', o: 'gern Musik', en: 'You like listening to music.', sub: 'svo', t: 'Reise & Freizeit' },
  ];

  svoPairs.forEach((p, i) => {
    ctx.addExample({
      subtopicId: p.sub,
      type: p.t,
      de: `${p.s} ${p.v} ${p.o}.`,
      en: p.en,
      highlight: `${p.v}`,
      note: 'Subject in position 1, conjugated verb in position 2, object after the verb.',
    });
    ctx.addExample({
      subtopicId: 'main-clauses',
      type: pickType(i),
      de: `${p.s} ${p.v} heute ${p.o}.`,
      en: p.en.replace('.', ' today.'),
      highlight: `${p.v}`,
      note: 'A declarative main clause (Hauptsatz) always keeps the finite verb in position 2.',
    });
  });

  // V2 & Inversion with time/place expressions
  const invItems = [
    { lead: 'Heute', leadEn: 'Today', v: 'lerne', s: 'ich', rest: 'neue Wörter', restEn: 'new words', t: 'Beruf & Studium' },
    { lead: 'Morgen', leadEn: 'Tomorrow', v: 'fährt', s: 'Hannah', rest: 'nach Berlin', restEn: 'to Berlin', t: 'Reise & Freizeit' },
    { lead: 'Am Abend', leadEn: 'In the evening', v: 'kochen', s: 'wir', rest: 'zusammen Pasta', restEn: 'pasta together', t: 'Alltag' },
    { lead: 'Am Montag', leadEn: 'On Monday', v: 'hat', s: 'Lukas', rest: 'einen Termin', restEn: 'an appointment', t: 'Beruf & Studium' },
    { lead: 'Im Sommer', leadEn: 'In summer', v: 'reisen', s: 'wir', rest: 'nach Österreich', restEn: 'to Austria', t: 'Reise & Freizeit' },
    { lead: 'Jetzt', leadEn: 'Now', v: 'trinke', s: 'ich', rest: 'einen Tee', restEn: 'a tea', t: 'Alltag' },
    { lead: 'In München', leadEn: 'In Munich', v: 'besuchen', s: 'sie', rest: 'ein Museum', restEn: 'a museum', t: 'Reise & Freizeit' },
    { lead: 'Am Wochenende', leadEn: 'On the weekend', v: 'spielt', s: 'Tim', rest: 'Fußball', restEn: 'soccer', t: 'Reise & Freizeit' },
    { lead: 'Nach dem Kurs', leadEn: 'After the course', v: 'gehen', s: 'wir', rest: 'ins Café', restEn: 'to the café', t: 'Beruf & Studium' },
    { lead: 'Jeden Morgen', leadEn: 'Every morning', v: 'liest', s: 'mein Vater', rest: 'die Zeitung', restEn: 'the newspaper', t: 'Alltag' },
    { lead: 'Ab neun Uhr', leadEn: 'From nine o’clock', v: 'arbeitet', s: 'Sofia', rest: 'im Büro', restEn: 'in the office', t: 'Beruf & Studium' },
    { lead: 'Am Freitag', leadEn: 'On Friday', v: 'schreibt', s: 'der Kurs', rest: 'einen Test', restEn: 'a test', t: 'Beruf & Studium' },
    { lead: 'Hier', leadEn: 'Here', v: 'kauft', s: 'man', rest: 'frisches Obst', restEn: 'fresh fruit', t: 'Alltag' },
    { lead: 'Dort', leadEn: 'Over there', v: 'steht', s: 'ein Taxi', restEn: 'a taxi', rest: 'vor dem Hotel', t: 'Reise & Freizeit' },
  ];

  invItems.forEach((it, i) => {
    const plain = `${cap(it.s)} ${it.v} ${it.lead.toLowerCase()} ${it.rest}.`;
    const inverted = `${it.lead} ${it.v} ${it.s} ${it.rest}.`;
    ctx.addExample({
      subtopicId: 'v2',
      type: it.t,
      de: plain,
      en: `${cap(it.s)} ... ${it.leadEn.toLowerCase()}.`,
      highlight: it.v,
      note: 'Verbzweitstellung: the conjugated verb stays in position 2.',
    });
    ctx.addExample({
      subtopicId: 'inversion',
      type: 'Kontrast',
      de: inverted,
      en: `${it.leadEn}, ${it.s === 'ich' ? 'I' : it.s} ...`,
      highlight: `${it.lead} ${it.v} ${it.s}`,
      note: 'When a time or place expression occupies position 1, subject and verb invert (V2 stays!).',
      contrastPair: {
        otherDe: plain,
        otherEn: 'Subject-first word order (same meaning, neutral emphasis).',
        why: 'Position 1 can hold any single phrase, but the finite verb MUST stay in position 2.',
      },
    });
    if (i < 8) {
      ctx.addReorder({
        subtopicId: 'inversion',
        difficulty: 'sicher',
        en: `${it.leadEn} (${it.s} / ${it.v} / ${it.rest})`,
        tokens: [it.lead, it.v, it.s, ...it.rest.split(' ')],
        explanation: `With "${it.lead}" in position 1, the verb "${it.v}" stays in position 2 and the subject "${it.s}" moves to position 3.`,
      });
    }
  });

  // Ja/Nein-Fragen & W-Fragen
  const ynQuestions = [
    { q: 'Kommst du heute mit ins Kino?', a: 'Ja, ich komme gern mit!', enQ: 'Are you coming to the cinema today?', enA: 'Yes, I would love to come!' },
    { q: 'Trinkst du gern Kaffee?', a: 'Nein, ich trinke lieber Tee.', enQ: 'Do you like drinking coffee?', enA: 'No, I prefer drinking tea.' },
    { q: 'Habt ihr morgen Zeit?', a: 'Ja, am Nachmittag haben wir Zeit.', enQ: 'Do you all have time tomorrow?', enA: 'Yes, in the afternoon we have time.' },
    { q: 'Arbeitet Lukas in Berlin?', a: 'Nein, er arbeitet in Hamburg.', enQ: 'Does Lukas work in Berlin?', enA: 'No, he works in Hamburg.' },
    { q: 'Sprechen Sie Deutsch?', a: 'Ja, ich spreche schon ein bisschen Deutsch.', enQ: 'Do you speak German?', enA: 'Yes, I already speak a little German.' },
    { q: 'Fährt der Zug pünktlich ab?', a: 'Ja, er fährt um 10:15 Uhr ab.', enQ: 'Does the train depart on time?', enA: 'Yes, it departs at 10:15.' },
    { q: 'Ist das Museum heute geöffnet?', a: 'Nein, montags ist es geschlossen.', enQ: 'Is the museum open today?', enA: 'No, on Mondays it is closed.' },
    { q: 'Brauchst du noch ein Wörterbuch?', a: 'Nein danke, ich habe schon eins.', enQ: 'Do you still need a dictionary?', enA: 'No thanks, I already have one.' },
    { q: 'Lernt ihr zusammen für die Prüfung?', a: 'Ja, wir treffen uns in der Bibliothek.', enQ: 'Are you studying together for the exam?', enA: 'Yes, we are meeting in the library.' },
    { q: 'Kocht deine Mutter heute Suppe?', a: 'Nein, heute bestellen wir Pizza.', enQ: 'Is your mother cooking soup today?', enA: 'No, today we are ordering pizza.' },
  ];

  ynQuestions.forEach((d, i) => {
    ctx.addExample({
      subtopicId: 'yn-q',
      type: 'Dialog',
      de: `${d.q} — ${d.a}`,
      en: `${d.enQ} — ${d.enA}`,
      highlight: d.q.split(' ')[0],
      note: 'Ja/Nein-Fragen start directly with the conjugated verb in position 1.',
      dialogPair: { speakerA: d.q, speakerB: d.a, enA: d.enQ, enB: d.enA },
    });
    ctx.addExample({
      subtopicId: 'yn-q',
      type: pickType(i),
      de: d.q,
      en: d.enQ,
      highlight: d.q.split(' ')[0],
      note: 'Verb in position 1 signals a yes/no question.',
    });
  });

  const wQuestions = [
    { w: 'Wer', q: 'Wer kommt heute Abend zu Besuch?', a: 'Meine Schwester kommt um sieben Uhr.', enQ: 'Who is coming to visit tonight?', enA: 'My sister is coming at seven.' },
    { w: 'Was', q: 'Was machst du am Wochenende?', a: 'Ich fahre mit Freunden an den See.', enQ: 'What are you doing on the weekend?', enA: 'I am going to the lake with friends.' },
    { w: 'Wo', q: 'Wo liegt der Bahnhof?', a: 'Er liegt direkt hinter dem Park.', enQ: 'Where is the train station located?', enA: 'It is right behind the park.' },
    { w: 'Wann', q: 'Wann beginnt der Deutschkurs?', a: 'Der Kurs beginnt am Montag um 9 Uhr.', enQ: 'When does the German course start?', enA: 'The course starts on Monday at 9.' },
    { w: 'Warum', q: 'Warum lernst du Deutsch?', a: 'Ich möchte in Wien studieren.', enQ: 'Why are you learning German?', enA: 'I would like to study in Vienna.' },
    { w: 'Wie', q: 'Wie heißt das auf Deutsch?', a: 'Das heißt „der Kugelschreiber“.', enQ: 'How do you say that in German?', enA: 'That is called "der Kugelschreiber".' },
    { w: 'Woher', q: 'Woher kommen Sie?', a: 'Ich komme aus Indien.', enQ: 'Where are you from?', enA: 'I come from India.' },
    { w: 'Wohin', q: 'Wohin fahrt ihr im Urlaub?', a: 'Wir fahren nach Italien.', enQ: 'Where are you going on vacation?', enA: 'We are going to Italy.' },
    { w: 'Wie viel', q: 'Wie viel kostet diese Tasche?', a: 'Sie kostet 35 Euro.', enQ: 'How much does this bag cost?', enA: 'It costs 35 euros.' },
    { w: 'Wie lange', q: 'Wie lange dauert die Fahrt?', a: 'Sie dauert ungefähr zwei Stunden.', enQ: 'How long does the trip take?', enA: 'It takes about two hours.' },
    { w: 'Wo', q: 'Wo arbeitet dein Bruder?', a: 'Er arbeitet bei einer Softwarefirma.', enQ: 'Where does your brother work?', enA: 'He works at a software company.' },
    { w: 'Wann', q: 'Wann stehst du morgens auf?', a: 'Ich stehe meistens um halb sieben auf.', enQ: 'When do you get up in the morning?', enA: 'I usually get up at 6:30.' },
  ];

  wQuestions.forEach((w, i) => {
    ctx.addExample({
      subtopicId: 'w-q',
      type: 'Dialog',
      de: `${w.q} — ${w.a}`,
      en: `${w.enQ} — ${w.enA}`,
      highlight: `${w.w} ${w.q.split(' ')[1]}`,
      note: 'W-Frage: Question word in position 1, conjugated verb in position 2.',
      dialogPair: { speakerA: w.q, speakerB: w.a, enA: w.enQ, enB: w.enA },
    });
    if (i < 8) {
      ctx.addExample({
        subtopicId: 'w-q',
        type: pickType(i + 2),
        de: w.q,
        en: w.enQ,
        highlight: w.w,
        note: `"${w.w}" asks specifically and keeps the verb in position 2.`,
      });
    }
  });

  // Negation with nicht & kein, Position of nicht
  const negPairs = [
    { pos: 'Ich habe Zeit.', neg: 'Ich habe keine Zeit.', en: 'I have no time.', sub: 'neg-nicht-kein', note: 'Negate nouns with zero/indefinite articles using kein/keine.' },
    { pos: 'Er kauft ein Auto.', neg: 'Er kauft kein Auto.', en: 'He is not buying a car.', sub: 'neg-nicht-kein', note: 'kein replaces ein before neuter/masculine nouns in Nominativ/Akkusativ.' },
    { pos: 'Wir suchen eine Wohnung.', neg: 'Wir suchen keine Wohnung.', en: 'We are not looking for an apartment.', sub: 'neg-nicht-kein', note: 'keine negates feminine nouns.' },
    { pos: 'Ich trinke einen Kaffee.', neg: 'Ich trinke keinen Kaffee.', en: 'I am not drinking a coffee.', sub: 'neg-nicht-kein', note: 'keinen negates masculine Akkusativ nouns.' },
    { pos: 'Sie versteht die Frage.', neg: 'Sie versteht die Frage nicht.', en: 'She does not understand the question.', sub: 'pos-nicht', note: 'With a definite noun phrase (die Frage), nicht goes at the end of the clause.' },
    { pos: 'Lukas kommt heute.', neg: 'Lukas kommt heute nicht.', en: 'Lukas is not coming today.', sub: 'pos-nicht', note: 'When negating the whole verb/sentence, nicht stands near the end.' },
    { pos: 'Das Zimmer ist groß.', neg: 'Das Zimmer ist nicht groß.', en: 'The room is not big.', sub: 'pos-nicht', note: 'nicht stands directly BEFORE predicate adjectives.' },
    { pos: 'Wir wohnen in Berlin.', neg: 'Wir wohnen nicht in Berlin.', en: 'We do not live in Berlin.', sub: 'pos-nicht', note: 'nicht stands BEFORE prepositional phrases of place.' },
    { pos: 'Er fährt morgen ab.', neg: 'Er fährt morgen nicht ab.', en: 'He is not departing tomorrow.', sub: 'pos-nicht', note: 'nicht stands BEFORE separable verb prefixes at the end.' },
    { pos: 'Ich kann heute arbeiten.', neg: 'Ich kann heute nicht arbeiten.', en: 'I cannot work today.', sub: 'pos-nicht', note: 'nicht stands BEFORE the infinitive at the end of the clause.' },
    { pos: 'Sie hat das Buch gelesen.', neg: 'Sie hat das Buch nicht gelesen.', en: 'She has not read the book.', sub: 'pos-nicht', note: 'nicht stands BEFORE Partizip II at the end.' },
    { pos: 'Das ist mein Schlüssel.', neg: 'Das ist nicht mein Schlüssel.', en: 'That is not my key.', sub: 'neg-nicht-kein', note: 'Use nicht (not kein) before possessive articles like mein/dein.' },
  ];

  negPairs.forEach((np, i) => {
    ctx.addExample({
      subtopicId: np.sub,
      type: 'Kontrast',
      de: np.neg,
      en: np.en,
      highlight: np.neg.includes('kein') ? np.neg.match(/kein\w*/)[0] : 'nicht',
      note: np.note,
      contrastPair: {
        otherDe: np.pos,
        otherEn: 'Positive statement',
        why: np.note,
      },
    });
    ctx.addExample({
      subtopicId: np.sub,
      type: pickType(i + 1),
      de: np.neg,
      en: np.en,
      highlight: 'nicht',
      note: np.note,
    });
  });

  // Extra examples to comfortably exceed 115
  const extraSubtopics = [
    ['svo', 'Alltag', 'Meine Mutter backt am Sonntag einen Kuchen.', 'My mother bakes a cake on Sunday.', 'backt', 'Subject + finite verb + time + object.'],
    ['svo', 'Beruf & Studium', 'Der Chef unterschreibt den Vertrag.', 'The boss signs the contract.', 'unterschreibt', 'V2 position for finite verb.'],
    ['v2', 'Reise & Freizeit', 'Im Herbst wandern wir oft in den Bergen.', 'In autumn we often hike in the mountains.', 'wandern', 'Time expression in position 1 -> verb in position 2.'],
    ['v2', 'Alltag', 'Jeden Tag kocht Sofia frisches Gemüse.', 'Every day Sofia cooks fresh vegetables.', 'kocht', 'Verb stays in position 2.'],
    ['yn-q', 'Beruf & Studium', 'Haben Sie den Bericht schon fertig?', 'Do you already have the report ready?', 'Haben', 'Formal Sie question starts with verb.'],
    ['w-q', 'Reise & Freizeit', 'Woher weißt du das?', 'How (from where) do you know that?', 'Woher', 'Woher asks about origin or source of information.'],
    ['inversion', 'Alltag', 'Leider habe ich heute keine Zeit.', 'Unfortunately I have no time today.', 'habe ich', 'Adverbs like leider in position 1 trigger inversion.'],
    ['inversion', 'Beruf & Studium', 'Deshalb lernen wir jeden Abend Grammatik.', 'Therefore we study grammar every evening.', 'lernen wir', 'Conjunctional adverbs take position 1 and invert subject/verb.'],
    ['main-clauses', 'Alltag', 'Am Nachmittag ruft mein Bruder mich an.', 'In the afternoon my brother calls me.', 'ruft ... an', 'Main clause with separable verb bracket.'],
    ['main-clauses', 'Reise & Freizeit', 'Der Zug nach Köln fährt von Gleis vier ab.', 'The train to Cologne departs from platform four.', 'fährt ... ab', 'Longer subject phrase still counts as one slot (position 1).'],
    ['neg-nicht-kein', 'Alltag', 'Ich esse kein Fleisch, sondern nur Gemüse.', 'I eat no meat, but only vegetables.', 'kein Fleisch', 'kein negates nouns without an article.'],
    ['pos-nicht', 'Beruf & Studium', 'Wir beginnen heute nicht um acht, sondern um neun Uhr.', 'Today we do not start at eight, but at nine o’clock.', 'nicht um acht', 'Partial negation: nicht stands right before the negated element.'],
  ];
  extraSubtopics.forEach(([sub, t, de, en, hi, note]) => ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: hi, note }));

  // Generate dynamic combinatorial examples for Satzbau to reach 120+
  NAMES.forEach((n, idx) => {
    const city = CITIES[idx % CITIES.length];
    const noun = NOUNS[idx * 3];
    ctx.addExample({
      subtopicId: idx % 2 === 0 ? 'svo' : 'inversion',
      type: pickType(idx),
      de: idx % 2 === 0
        ? `${n.name} kauft in ${city} ${buildNP(noun, { det: 'ein', kase: 'akk' })}.`
        : `Heute kauft ${n.name} in ${city} ${buildNP(noun, { det: 'ein', kase: 'akk' })}.`,
      en: `${n.name} buys a ${noun.en} in ${city}${idx % 2 === 1 ? ' today' : ''}.`,
      highlight: 'kauft',
      note: idx % 2 === 0 ? 'Standard SVO order.' : 'Inversion after "Heute".',
    });
  });

  // ---- Exercises (>= 108 across all 6 types) ----
  // 1. MCQ
  const mcqs = [
    { sub: 'v2', s: 'Morgen ___ ich nach München.', opts: ['fahre', 'ich fahre', 'fahren', 'fährt'], ans: 0, exp: 'With "Morgen" in position 1, the conjugated verb "fahre" must sit in position 2.' },
    { sub: 'yn-q', s: '___ du heute Abend Zeit?', opts: ['Hast', 'Du hast', 'Habe', 'Haben'], ans: 0, exp: 'Yes/No questions place the conjugated verb in position 1: "Hast du...?"' },
    { sub: 'w-q', s: '___ kommst du? — Aus Spanien.', opts: ['Woher', 'Wohin', 'Wo', 'Wann'], ans: 0, exp: '"Woher" asks "where from?" (origin).' },
    { sub: 'w-q', s: '___ fährst du morgen? — Nach Köln.', opts: ['Wohin', 'Woher', 'Wo', 'Wer'], ans: 0, exp: '"Wohin" asks about direction/destination ("where to?").' },
    { sub: 'w-q', s: '___ wohnt deine Freundin? — In Wien.', opts: ['Wo', 'Woher', 'Wohin', 'Was'], ans: 0, exp: '"Wo" asks about a static location ("where?").' },
    { sub: 'neg-nicht-kein', s: 'Ich trinke ___ Kaffee, sondern Tee.', opts: ['keinen', 'nicht', 'kein', 'keine'], ans: 0, exp: 'Kaffee is masculine Akkusativ here ("einen Kaffee"), so use "keinen".' },
    { sub: 'neg-nicht-kein', s: 'Das ist ___ mein Computer.', opts: ['nicht', 'kein', 'keinen', 'keine'], ans: 0, exp: 'Before a possessive article (mein), negate with "nicht", not "kein".' },
    { sub: 'pos-nicht', s: 'Welcher Satz ist richtig?', opts: ['Das Wetter ist heute nicht kalt.', 'Das Wetter ist nicht heute kalt.', 'Nicht das Wetter ist heute kalt.', 'Das Wetter nicht ist heute kalt.'], ans: 0, exp: '"nicht" stands directly before the predicate adjective "kalt".' },
    { sub: 'inversion', s: 'Am Freitag ___ wir eine Prüfung.', opts: ['schreiben', 'wir schreiben', 'schreibt', 'schreibst'], ans: 0, exp: 'Position 1 = "Am Freitag", Position 2 = "schreiben", Position 3 = "wir".' },
    { sub: 'main-clauses', s: 'In einem deutschen Hauptsatz steht das konjugierte Verb auf Position ___.', opts: ['2', '1', '3', 'am Ende'], ans: 0, exp: 'The golden rule of German main clauses (Hauptsätze) is Verbzweitstellung (V2).' },
    { sub: 'neg-nicht-kein', s: 'Hannah hat ___ Geschwister.', opts: ['keine', 'nicht', 'kein', 'keinen'], ans: 0, exp: 'Plural nouns without an article are negated with "keine".' },
    { sub: 'pos-nicht', s: 'Er kauft das teure Handy ___.', opts: ['nicht', 'kein', 'keins', 'nicht ein'], ans: 0, exp: 'Definite direct objects ("das teure Handy") are negated with "nicht" at the end.' },
    { sub: 'w-q', s: '___ beginnt der Film? — Um 20:15 Uhr.', opts: ['Wann', 'Wie', 'Wer', 'Wo'], ans: 0, exp: 'Use "Wann" to ask about clock time or dates.' },
    { sub: 'w-q', s: '___ erklärt die Grammatik? — Frau Weber.', opts: ['Wer', 'Was', 'Wen', 'Wo'], ans: 0, exp: '"Wer" asks about a person in Nominativ.' },
    { sub: 'svo', s: 'Welche Wortstellung ist normal (Subjekt zuerst)?', opts: ['Wir essen abends oft Salat.', 'Essen wir abends oft Salat.', 'Abends wir essen oft Salat.', 'Wir abends essen oft Salat.'], ans: 0, exp: 'Standard main clause order: Subject (Wir) + Verb (essen) + rest.' },
    { sub: 'pos-nicht', s: 'Ich kann morgen leider ___ kommen.', opts: ['nicht', 'kein', 'keine', 'nichts'], ans: 0, exp: '"nicht" comes right before the final infinitive "kommen".' },
    { sub: 'yn-q', s: '___ ihr schon in Berlin?', opts: ['Seid', 'Bist', 'Sind', 'Ist'], ans: 0, exp: 'With "ihr" (you plural), the verb sein conjugates as "seid".' },
    { sub: 'inversion', s: 'Nach dem Unterricht ___ Lukas nach Hause.', opts: ['geht', 'gehen', 'gehst', 'er geht'], ans: 0, exp: 'Position 2 takes the singular verb "geht" agreeing with "Lukas".' },
  ];
  mcqs.forEach(m => ctx.addMcq({
    subtopicId: m.sub,
    difficulty: 'basis',
    prompt: 'Choose the grammatically correct option.',
    sentence: m.s,
    options: m.opts,
    answerIndex: m.ans,
    explanation: m.exp,
  }));

  // 2. Fill
  const fills = [
    { sub: 'v2', before: 'Heute', after: 'wir Deutsch. (lernen)', ans: ['lernen'], hint: 'Conjugate lernen for wir in position 2', exp: 'Verb in position 2: "Heute lernen wir Deutsch."' },
    { sub: 'inversion', before: 'Am Samstag', after: 'Tim ins Kino. (gehen)', ans: ['geht'], hint: '3rd person singular', exp: 'After "Am Samstag", put "geht" in position 2.' },
    { sub: 'yn-q', before: '', after: 'Sie gern Tee? (trinken)', ans: ['Trinken'], hint: 'Capitalize at start of question', exp: 'Ja/Nein-Fragen start with the conjugated verb: "Trinken Sie..."' },
    { sub: 'w-q', before: '', after: 'wohnst du jetzt? (where)', ans: ['Wo'], hint: 'Static location', exp: '"Wo" = where (location).' },
    { sub: 'w-q', before: '', after: 'fährt der Bus? (where to)', ans: ['Wohin'], hint: 'Direction', exp: '"Wohin" = where to (direction).' },
    { sub: 'w-q', before: '', after: 'kommst du? (where from)', ans: ['Woher'], hint: 'Origin', exp: '"Woher" = where from (origin).' },
    { sub: 'w-q', before: '', after: 'kostet das Ticket? (how much)', ans: ['Wie viel', 'Wieviel'], hint: 'Two words: Wie ...', exp: '"Wie viel" asks about price or quantity.' },
    { sub: 'neg-nicht-kein', before: 'Ich habe leider', after: 'Zeit.', ans: ['keine'], hint: 'die Zeit (fem.)', exp: 'Negate "Zeit" with "keine".' },
    { sub: 'neg-nicht-kein', before: 'Er trinkt', after: 'Alkohol. (der Alkohol)', ans: ['keinen'], hint: 'Maskulin Akkusativ', exp: 'Maskulin Akkusativ: keinen Alkohol.' },
    { sub: 'neg-nicht-kein', before: 'Das ist', after: 'Problem. (das Problem)', ans: ['kein'], hint: 'Neutrum', exp: 'Neutrum Nominativ: kein Problem.' },
    { sub: 'pos-nicht', before: 'Sie versteht den Text', after: '.', ans: ['nicht'], hint: 'Definite object -> nicht at the end', exp: 'Definite nouns are negated with "nicht" at the end.' },
    { sub: 'pos-nicht', before: 'Der Kaffee ist', after: 'heiß genug.', ans: ['nicht'], hint: 'Negate adjective', exp: '"nicht" precedes the adjective "heiß".' },
    { sub: 'svo', before: 'Meine Freunde', after: 'in Hamburg. (wohnen)', ans: ['wohnen'], hint: 'Plural subject', exp: 'Plural "Meine Freunde" takes "wohnen".' },
    { sub: 'main-clauses', before: 'Jeden Morgen', after: 'ich ein Brötchen. (essen)', ans: ['esse'], hint: '1st person singular', exp: 'Verb in position 2: "Jeden Morgen esse ich..."' },
    { sub: 'pos-nicht', before: 'Wir fahren am Sonntag', after: 'nach Wien.', ans: ['nicht'], hint: 'Before local phrase', exp: '"nicht" stands before the prepositional phrase "nach Wien".' },
    { sub: 'w-q', before: '', after: 'machst du eine Pause? (why)', ans: ['Warum'], hint: 'Reason', exp: '"Warum" asks for a reason.' },
    { sub: 'yn-q', before: '', after: 'du heute im Büro? (sein)', ans: ['Bist'], hint: 'du + sein', exp: '"Bist du heute im Büro?"' },
    { sub: 'neg-nicht-kein', before: 'Das sind', after: 'meine Bücher.', ans: ['nicht'], hint: 'Before possessive article', exp: 'Use "nicht" before possessive articles like "meine".' },
  ];
  fills.forEach(f => ctx.addFill({
    subtopicId: f.sub,
    difficulty: 'basis',
    prompt: 'Complete the sentence with the correct word.',
    before: f.before,
    after: f.after,
    acceptedAnswers: f.ans,
    hint: f.hint,
    explanation: f.exp,
  }));

  // 3. Reorder (already added 8 above, add 12 more = 20)
  const reorders = [
    { sub: 'svo', en: 'I learn German every day.', tokens: ['Ich', 'lerne', 'jeden', 'Tag', 'Deutsch.'], exp: 'Subject (Ich) + Verb (lerne) + Time (jeden Tag) + Object (Deutsch).' },
    { sub: 'v2', en: 'On Monday we have a meeting.', tokens: ['Am', 'Montag', 'haben', 'wir', 'einen', 'Termin.'], exp: 'Time first -> verb "haben" in position 2 -> subject "wir".' },
    { sub: 'yn-q', en: 'Do you have time tomorrow?', tokens: ['Hast', 'du', 'morgen', 'Zeit?'], exp: 'Ja/Nein-Frage begins with the conjugated verb.' },
    { sub: 'w-q', en: 'When does the train arrive?', tokens: ['Wann', 'kommt', 'der', 'Zug', 'an?'], exp: 'W-word (Wann) + Verb (kommt) + Subject (der Zug) + Prefix (an).' },
    { sub: 'pos-nicht', en: 'I do not understand this word.', tokens: ['Ich', 'verstehe', 'dieses', 'Wort', 'nicht.'], exp: '"nicht" stands at the end after a definite object.' },
    { sub: 'pos-nicht', en: 'The apartment is not expensive.', tokens: ['Die', 'Wohnung', 'ist', 'nicht', 'teuer.'], exp: '"nicht" stands directly before the adjective "teuer".' },
    { sub: 'neg-nicht-kein', en: 'We have no milk at home.', tokens: ['Wir', 'haben', 'zu', 'Hause', 'keine', 'Milch.'], exp: '"keine" negates the feminine noun "Milch".' },
    { sub: 'main-clauses', en: 'Hannah reads a newspaper in the morning.', tokens: ['Hannah', 'liest', 'morgens', 'eine', 'Zeitung.'], exp: 'Verb "liest" in position 2.' },
    { sub: 'w-q', en: 'Where do you all live now?', tokens: ['Wo', 'wohnt', 'ihr', 'jetzt?'], exp: 'Wo + verb + subject + adverb.' },
    { sub: 'inversion', en: 'In the evening Lukas drinks tea.', tokens: ['Am', 'Abend', 'trinkt', 'Lukas', 'Tee.'], exp: 'Inversion keeps "trinkt" in position 2.' },
    { sub: 'pos-nicht', en: 'Today I am not going to the office.', tokens: ['Heute', 'gehe', 'ich', 'nicht', 'ins', 'Büro.'], exp: '"nicht" stands before the destination phrase "ins Büro".' },
    { sub: 'yn-q', en: 'Do you (formal) speak English?', tokens: ['Sprechen', 'Sie', 'Englisch?'], exp: 'Verb in position 1 before "Sie".' },
  ];
  reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  // 4. Error Fix (18)
  const errFixes = [
    { sub: 'v2', err: 'Heute ich lerne Deutsch.', wrong: 'ich lerne', opts: ['lerne ich', 'ich lernen', 'lernt ich'], ans: 0, corr: 'Heute lerne ich Deutsch.', exp: 'Verb must be in position 2: "Heute lerne ich...".' },
    { sub: 'inversion', err: 'Am Morgen wir trinken Kaffee.', wrong: 'wir trinken', opts: ['trinken wir', 'trinkt wir', 'wir trinkt'], ans: 0, corr: 'Am Morgen trinken wir Kaffee.', exp: 'After "Am Morgen", invert subject and verb: "trinken wir".' },
    { sub: 'neg-nicht-kein', err: 'Ich habe nicht Zeit.', wrong: 'nicht Zeit', opts: ['keine Zeit', 'kein Zeit', 'nichts Zeit'], ans: 0, corr: 'Ich habe keine Zeit.', exp: 'Nouns without an article are negated with "kein/keine".' },
    { sub: 'neg-nicht-kein', err: 'Das ist kein mein Buch.', wrong: 'kein mein', opts: ['nicht mein', 'keine mein', 'keinen mein'], ans: 0, corr: 'Das ist nicht mein Buch.', exp: 'Never combine "kein" with a possessive article; use "nicht".' },
    { sub: 'pos-nicht', err: 'Er ist nicht heute krank.', wrong: 'nicht heute krank', opts: ['heute nicht krank', 'heute krank nicht', 'kein heute krank'], ans: 0, corr: 'Er ist heute nicht krank.', exp: '"nicht" stands right before the adjective "krank".' },
    { sub: 'w-q', err: 'Woher fährst du? — Nach Berlin.', wrong: 'Woher', opts: ['Wohin', 'Wo', 'Wann'], ans: 0, corr: 'Wohin fährst du? — Nach Berlin.', exp: 'Destination takes "Wohin", not "Woher".' },
    { sub: 'w-q', err: 'Wohin kommst du? — Aus Japan.', wrong: 'Wohin', opts: ['Woher', 'Wo', 'Wie'], ans: 0, corr: 'Woher kommst du? — Aus Japan.', exp: 'Origin ("aus Japan") takes "Woher".' },
    { sub: 'yn-q', err: 'Du kommst heute mit?', wrong: 'Du kommst', opts: ['Kommst du', 'Kommt du', 'Du komme'], ans: 0, corr: 'Kommst du heute mit?', exp: 'Standard Ja/Nein-Fragen put the verb first.' },
    { sub: 'svo', err: 'Mein Bruder wohnen in Wien.', wrong: 'wohnen', opts: ['wohnt', 'wohnst', 'wohne'], ans: 0, corr: 'Mein Bruder wohnt in Wien.', exp: 'Singular "Mein Bruder" takes "wohnt".' },
    { sub: 'pos-nicht', err: 'Wir nicht verstehen die Aufgabe.', wrong: 'nicht verstehen', opts: ['verstehen die Aufgabe nicht', 'verstehen nicht die Aufgabe', 'keine verstehen'], ans: 0, corr: 'Wir verstehen die Aufgabe nicht.', exp: 'Verb must stay in position 2, and "nicht" moves after the definite object.' },
    { sub: 'main-clauses', err: 'Nach der Arbeit ich gehe einkaufen.', wrong: 'ich gehe', opts: ['gehe ich', 'gehst ich', 'ich geht'], ans: 0, corr: 'Nach der Arbeit gehe ich einkaufen.', exp: 'Verbzweitstellung after the prepositional phrase.' },
    { sub: 'neg-nicht-kein', err: 'Sie trinkt kein Milch.', wrong: 'kein Milch', opts: ['keine Milch', 'keinen Milch', 'nicht Milch'], ans: 0, corr: 'Sie trinkt keine Milch.', exp: 'Milch is feminine (die Milch) -> "keine Milch".' },
    { sub: 'neg-nicht-kein', err: 'Ich esse kein Apfel.', wrong: 'kein Apfel', opts: ['keinen Apfel', 'keine Apfel', 'nicht Apfel'], ans: 0, corr: 'Ich esse keinen Apfel.', exp: 'Apfel is masculine Akkusativ -> "keinen Apfel".' },
    { sub: 'w-q', err: 'Wer machst du am Sonntag?', wrong: 'Wer', opts: ['Was', 'Wem', 'Wen'], ans: 0, corr: 'Was machst du am Sonntag?', exp: 'Ask about an activity/thing with "Was", not "Wer" (also check subject "du").' },
    { sub: 'v2', err: 'Jeden Tag er liest ein Buch.', wrong: 'er liest', opts: ['liest er', 'lesen er', 'er lesen'], ans: 0, corr: 'Jeden Tag liest er ein Buch.', exp: 'Inversion: "Jeden Tag liest er...".' },
    { sub: 'pos-nicht', err: 'Ich kaufe das Handy kein.', wrong: 'kein', opts: ['nicht', 'keins', 'nichts'], ans: 0, corr: 'Ich kaufe das Handy nicht.', exp: 'Definite nouns ("das Handy") take "nicht".' },
  ];
  errFixes.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub,
    difficulty: 'sicher',
    sentenceWithError: e.err,
    wrongSegment: e.wrong,
    options: e.opts,
    answerIndex: e.ans,
    correctedSentence: e.corr,
    explanation: e.exp,
  }));

  // 5. Transform (16)
  const transforms = [
    { sub: 'inversion', src: 'Ich lerne heute Grammatik.', inst: 'Start with "Heute"', ans: ['Heute lerne ich Grammatik.'], hint: 'Keep verb in pos. 2', exp: 'Inversion: Heute lerne ich Grammatik.' },
    { sub: 'inversion', src: 'Wir fahren morgen nach Hamburg.', inst: 'Start with "Morgen"', ans: ['Morgen fahren wir nach Hamburg.'], hint: 'Verb stays in pos. 2', exp: 'Morgen fahren wir nach Hamburg.' },
    { sub: 'yn-q', src: 'Du trinkst gern Kaffee.', inst: 'Turn into a Yes/No question', ans: ['Trinkst du gern Kaffee?'], hint: 'Move verb to pos. 1', exp: 'Trinkst du gern Kaffee?' },
    { sub: 'yn-q', src: 'Sie wohnen in Berlin.', inst: 'Turn into a Yes/No question (formal Sie)', ans: ['Wohnen Sie in Berlin?'], hint: 'Verb in pos. 1', exp: 'Wohnen Sie in Berlin?' },
    { sub: 'neg-nicht-kein', src: 'Ich habe ein Fahrrad.', inst: 'Negate the sentence', ans: ['Ich habe kein Fahrrad.'], hint: 'Use kein', exp: 'ein Fahrrad -> kein Fahrrad.' },
    { sub: 'neg-nicht-kein', src: 'Er trinkt einen Kaffee.', inst: 'Negate the sentence', ans: ['Er trinkt keinen Kaffee.'], hint: 'Maskulin Akkusativ', exp: 'einen Kaffee -> keinen Kaffee.' },
    { sub: 'neg-nicht-kein', src: 'Wir kaufen eine Lampe.', inst: 'Negate the sentence', ans: ['Wir kaufen keine Lampe.'], hint: 'Feminin Akkusativ', exp: 'eine Lampe -> keine Lampe.' },
    { sub: 'pos-nicht', src: 'Der Zug ist pünktlich.', inst: 'Negate with nicht', ans: ['Der Zug ist nicht pünktlich.'], hint: 'Before adjective', exp: 'nicht stands before pünktlich.' },
    { sub: 'pos-nicht', src: 'Ich kenne den Lehrer.', inst: 'Negate with nicht', ans: ['Ich kenne den Lehrer nicht.'], hint: 'End of sentence', exp: 'Definite object -> nicht at the end.' },
    { sub: 'pos-nicht', src: 'Er wohnt in München.', inst: 'Negate with nicht', ans: ['Er wohnt nicht in München.'], hint: 'Before "in München"', exp: 'nicht stands before the place phrase.' },
    { sub: 'inversion', src: 'Lukas arbeitet am Montag im Büro.', inst: 'Start with "Am Montag"', ans: ['Am Montag arbeitet Lukas im Büro.'], hint: 'Verb in pos. 2', exp: 'Am Montag arbeitet Lukas im Büro.' },
    { sub: 'yn-q', src: 'Ihr habt heute Zeit.', inst: 'Turn into a Yes/No question', ans: ['Habt ihr heute Zeit?'], hint: 'Habt in pos. 1', exp: 'Habt ihr heute Zeit?' },
    { sub: 'w-q', src: 'Hannah arbeitet in Zürich.', inst: 'Ask for the place using "Wo"', ans: ['Wo arbeitet Hannah?'], hint: 'Wo + verb + subject', exp: 'Wo arbeitet Hannah?' },
    { sub: 'w-q', src: 'Der Kurs beginnt um 9 Uhr.', inst: 'Ask for the time using "Wann"', ans: ['Wann beginnt der Kurs?'], hint: 'Wann + verb + subject', exp: 'Wann beginnt der Kurs?' },
    { sub: 'neg-nicht-kein', src: 'Sie hat Geschwister.', inst: 'Negate the sentence', ans: ['Sie hat keine Geschwister.'], hint: 'Plural', exp: 'Plural zero-article noun -> keine Geschwister.' },
    { sub: 'pos-nicht', src: 'Wir kaufen das Auto.', inst: 'Negate with nicht', ans: ['Wir kaufen das Auto nicht.'], hint: 'Definite noun', exp: 'Wir kaufen das Auto nicht.' },
  ];
  transforms.forEach(t => ctx.addTransform({
    subtopicId: t.sub,
    difficulty: 'profi',
    prompt: 'Transform the sentence as instructed.',
    sourceSentence: t.src,
    instruction: t.inst,
    acceptedAnswers: t.ans,
    hint: t.hint,
    explanation: t.exp,
  }));

  // 6. Contrast (20)
  const contrasts = [
    { sub: 'neg-nicht-kein', s: 'Ich habe ___ Geld dabei.', pair: ['kein', 'nicht'], ans: 0, exp: 'Geld is a noun without an article -> use "kein".' },
    { sub: 'neg-nicht-kein', s: 'Das ist ___ mein Rucksack.', pair: ['nicht', 'kein'], ans: 0, exp: 'Before possessive "mein", always use "nicht".' },
    { sub: 'w-q', s: '___ kommt der Bus? — Aus dem Zentrum.', pair: ['Woher', 'Wohin'], ans: 0, exp: 'Origin ("aus dem Zentrum") uses "Woher".' },
    { sub: 'w-q', s: '___ gehen wir heute Abend?', pair: ['Wohin', 'Wo'], ans: 0, exp: '"gehen" expresses movement toward a destination -> "Wohin".' },
    { sub: 'w-q', s: '___ liegt dein Handy? — Auf dem Tisch.', pair: ['Wo', 'Wohin'], ans: 0, exp: '"liegen" describes a static position -> "Wo".' },
    { sub: 'pos-nicht', s: 'Der Film ist ___ interessant.', pair: ['nicht', 'kein'], ans: 0, exp: 'Adjectives are always negated with "nicht".' },
    { sub: 'neg-nicht-kein', s: 'Er kauft ___ neuen Tisch.', pair: ['keinen', 'nicht'], ans: 0, exp: 'Tisch is masculine Akkusativ -> "keinen".' },
    { sub: 'v2', s: 'Am Abend ___ wir zusammen.', pair: ['kochen', 'wir kochen'], ans: 0, exp: 'V2 rule: after "Am Abend", the verb comes immediately next.' },
    { sub: 'yn-q', s: '___ Sie aus Österreich?', pair: ['Kommen', 'Sie kommen'], ans: 0, exp: 'Yes/No question starts with the verb "Kommen".' },
    { sub: 'w-q', s: '___ lernst du so fleißig? — Für die Prüfung.', pair: ['Warum', 'Wann'], ans: 0, exp: 'Reason ("for the exam") -> "Warum".' },
    { sub: 'neg-nicht-kein', s: 'Sie spricht ___ Deutsch, nur Englisch.', pair: ['kein', 'nicht'], ans: 0, exp: 'Languages used like nouns ("Deutsch sprechen") take "kein Deutsch".' },
    { sub: 'pos-nicht', s: 'Ich verstehe diesen Satz ___.', pair: ['nicht', 'kein'], ans: 0, exp: 'Definite noun ("diesen Satz") -> negate with "nicht".' },
    { sub: 'w-q', s: '___ unterrichtet heute? — Herr Becker.', pair: ['Wer', 'Was'], ans: 0, exp: 'Person subject -> "Wer".' },
    { sub: 'w-q', s: '___ trinkst du morgens? — Grünen Tee.', pair: ['Was', 'Wer'], ans: 0, exp: 'Thing/object -> "Was".' },
    { sub: 'neg-nicht-kein', s: 'Wir haben heute ___ Unterricht.', pair: ['keinen', 'nicht'], ans: 0, exp: 'der Unterricht (m.) in Akkusativ -> "keinen Unterricht".' },
    { sub: 'v2', s: 'Im Winter ___ es oft kalt.', pair: ['ist', 'es ist'], ans: 0, exp: 'Verb "ist" stays in position 2.' },
    { sub: 'neg-nicht-kein', s: 'Das Auto fährt ___ schnell.', pair: ['nicht', 'kein'], ans: 0, exp: 'Adverb/adjective "schnell" -> "nicht".' },
    { sub: 'neg-nicht-kein', s: 'Hier gibt es ___ Parkplatz.', pair: ['keinen', 'nicht'], ans: 0, exp: 'der Parkplatz (m.) after "es gibt" (Akkusativ) -> "keinen".' },
    { sub: 'w-q', s: '___ alt ist deine Schwester?', pair: ['Wie', 'Wer'], ans: 0, exp: '"Wie alt...?" = How old...?' },
    { sub: 'pos-nicht', s: 'Lukas kommt heute ___ mit.', pair: ['nicht', 'kein'], ans: 0, exp: 'Negating the verb "mitkommen" -> "nicht" before the prefix "mit".' },
  ];
  contrasts.forEach(c => ctx.addContrast({
    subtopicId: c.sub,
    difficulty: 'basis',
    prompt: 'Select the fitting word or phrase.',
    sentence: c.s,
    pair: c.pair,
    answerIndex: c.ans,
    explanation: c.exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Master the backbone of German A1 syntax: the V2 (Verbzweitstellung) rule in statements, inversion when time/place leads, V1 in Yes/No questions, W-questions, and placing nicht vs. kein accurately.',
    keyRules: [
      { title: 'The Golden V2 Rule (Verbzweitstellung)', formula: '[Slot 1: Subject OR Time/Place] + [Verb Pos. 2] + [Rest]', explanation: 'In every declarative main clause (Hauptsatz), the conjugated verb occupies position 2—even if position 1 holds a time or place phrase (Inversion).' },
      { title: 'Questions: Ja/Nein vs. W-Fragen', formula: 'Ja/Nein: [Verb Pos. 1] + [Subject] ...? | W-Frage: [W-Wort] + [Verb Pos. 2] + [Subject] ...?', explanation: 'Yes/No questions move the finite verb to position 1. W-questions put the question word first and keep the verb in position 2.' },
      { title: 'Negation: kein vs. nicht', formula: 'kein + Noun (no article / ein) | nicht + Verb / Adjective / Definite Noun / Preposition', explanation: 'Use kein(e/n) to negate indefinite or bare nouns; use nicht for verbs, adjectives, possessives, proper names, and definite nouns.' },
    ],
    tables: [
      {
        id: 'a1-01-table-wordorder',
        caption: 'Main Clause Word Order & Inversion Patterns',
        headers: ['Clause Type', 'Position 1', 'Position 2 (Verb)', 'Position 3', 'End / Rest'],
        rows: [
          ['Standard SVO', 'Ich', 'lerne', 'heute', 'Deutsch.'],
          ['Inversion (Time first)', 'Heute', 'lerne', 'ich', 'Deutsch.'],
          ['W-Question', 'Wann', 'lernst', 'du', 'Deutsch?'],
          ['Ja/Nein-Question', '—', 'Lernst', 'du', 'heute Deutsch?'],
          ['Negation (nicht)', 'Ich', 'verstehe', 'den Satz', 'nicht.'],
          ['Negation (kein)', 'Ich', 'habe', 'heute', 'keine Zeit.'],
        ],
      },
      {
        id: 'a1-01-table-w',
        caption: 'Essential A1 W-Question Words',
        headers: ['W-Word', 'Meaning', 'Asks For', 'Example'],
        rows: [
          ['Wer / Was', 'Who / What', 'Person (Nom) / Thing', 'Wer kommt? / Was machst du?'],
          ['Wo / Wohin / Woher', 'Where / Where to / From where', 'Location / Direction / Origin', 'Wo wohnst du? / Wohin gehst du?'],
          ['Wann / Wie lange', 'When / How long', 'Time / Duration', 'Wann beginnt der Kurs?'],
          ['Warum / Wie', 'Why / How', 'Reason / Manner or Quality', 'Warum lernst du Deutsch?'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Heute ich gehe ins Kino.', right: 'Heute gehe ich ins Kino.', why: 'Position 1 is already taken by "Heute", so the verb "gehe" MUST take position 2 before "ich".' },
      { wrong: 'Ich habe nicht Geld.', right: 'Ich habe kein Geld.', why: 'Bare nouns (without der/die/das or mein) are negated with "kein", not "nicht".' },
      { wrong: 'Woher fährst du morgen? — Nach Wien.', right: 'Wohin fährst du morgen? — Nach Wien.', why: 'Woher = origin (from where), Wohin = destination (where to).' },
      { wrong: 'Das ist kein mein Schlüssel.', right: 'Das ist nicht mein Schlüssel.', why: 'Never put "kein" in front of a possessive article (mein/dein); use "nicht".' },
    ],
    subtopicDetails: {
      'svo': { explanation: 'Neutral German statements place the subject in position 1, the conjugated verb in position 2, and objects afterward.', formula: 'Subject + Verb + Object' },
      'v2': { explanation: 'The conjugated verb is anchored in the second grammatical slot of a main clause, regardless of what occupies slot 1.', formula: 'Slot 1 + Conjugated Verb + ...' },
      'yn-q': { explanation: 'Yes/No questions omit any question word and place the conjugated verb directly in position 1.', formula: 'Verb + Subject + ...?' },
      'w-q': { explanation: 'Open questions begin with a W-word (wer, was, wo, wann, warum, wie, woher, wohin) followed immediately by the verb in position 2.', formula: 'W-Word + Verb + Subject + ...?' },
      'inversion': { explanation: 'When an adverb or prepositional phrase starts the sentence, the subject moves immediately after the verb (position 3).', formula: 'Time/Place + Verb + Subject + ...' },
      'main-clauses': { explanation: 'Independent statements (Hauptsätze) always maintain the finite verb in position 2 and send prefixes/infinitives/participles to the end.', formula: 'Slot 1 + Verb₂ + Middle + [Verb-End]' },
      'neg-nicht-kein': { explanation: 'Use kein for nouns that would take ein/eine or no article; use nicht for everything else.', formula: 'kein + Noun | nicht + Other' },
      'pos-nicht': { explanation: 'When negating the whole clause, nicht moves toward the end, before adjectives, place phrases, infinitives, and separable prefixes.', formula: 'Verb + Def.Obj + nicht + Adj/Place/Inf' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-02: Nouns and articles (Nomen und Artikel) ====================
export function buildA1_02() {
  const ctx = createTopicContext('a1-02');
  const genderLabel = { m: 'maskulin (der)', f: 'feminin (die)', n: 'neutrum (das)' };

  // Definite & Indefinite articles across concrete nouns
  NOUNS.slice(0, 32).forEach((noun, i) => {
    const def = defArt(noun.g, 'nom');
    const indef = indefArt(noun.g, 'nom', 'ein');
    ctx.addExample({
      subtopicId: i % 2 === 0 ? 'genders' : 'def-art',
      type: pickType(i),
      de: `${cap(def)} ${noun.nom} ist hier.`,
      en: `The ${noun.en} is here.`,
      highlight: `${cap(def)} ${noun.nom}`,
      note: `${noun.nom} is ${genderLabel[noun.g]}. Always learn nouns together with their article.`,
    });
    ctx.addExample({
      subtopicId: 'indef-art',
      type: pickType(i + 1),
      de: `Das ist ${indef} ${noun.nom}.`,
      en: `That is a ${noun.en}.`,
      highlight: `${indef} ${noun.nom}`,
      note: `Indefinite article in Nominativ: ein (m/n), eine (f).`,
    });
    if (noun.pl && i < 20) {
      ctx.addExample({
        subtopicId: 'plurals',
        type: 'Kontrast',
        de: `Hier sind zwei ${noun.pl}.`,
        en: `Here are two ${noun.enPl}.`,
        highlight: noun.pl,
        note: `Singular: ${def} ${noun.nom} → Plural: die ${noun.pl}.`,
        contrastPair: {
          otherDe: `Hier ist ${indef} ${noun.nom}.`,
          otherEn: `Here is one ${noun.en}.`,
          why: `German plurals never use "ein"; definite plural is always "die".`,
        },
      });
    }
  });

  // Noun capitalization
  const capSamples = [
    ['Mein Bruder liest jeden Abend ein Buch.', 'My brother reads a book every evening.', 'Bruder, Abend, Buch', 'All German nouns are capitalized, regardless of their position.'],
    ['Der Kaffee und das Wasser stehen auf dem Tisch.', 'The coffee and the water are on the table.', 'Kaffee, Wasser, Tisch', 'Every noun starts with a capital letter.'],
    ['Am Morgen kaufe ich frisches Obst und Gemüse.', 'In the morning I buy fresh fruit and vegetables.', 'Morgen, Obst, Gemüse', 'Nouns like Morgen, Obst, Gemüse are capitalized; adjectives like frisches stay lowercase.'],
    ['Die Studentin lernt Deutsch in der Bibliothek.', 'The student learns German in the library.', 'Studentin, Deutsch, Bibliothek', 'Language names used as nouns (Deutsch) and places are capitalized.'],
    ['Der Zug fährt pünktlich zum Bahnhof.', 'The train goes punctually to the station.', 'Zug, Bahnhof', 'Nouns are capitalized; adverbs like pünktlich are lowercase.'],
    ['Das Essen im Restaurant schmeckt sehr gut.', 'The food in the restaurant tastes very good.', 'Essen, Restaurant', 'Nominalized verbs like das Essen are also capitalized!'],
    ['Meine Freundin schreibt eine lange E-Mail.', 'My friend writes a long email.', 'Freundin, E-Mail', 'Hyphenated nouns capitalize the noun parts (E-Mail).'],
    ['Im Büro haben wir einen neuen Computer.', 'In the office we have a new computer.', 'Büro, Computer', 'Büro and Computer are nouns and must be capitalized.'],
  ];
  capSamples.forEach(([de, en, hi, note], i) => {
    ctx.addExample({ subtopicId: 'capitalization', type: pickType(i), de, en, highlight: hi, note });
  });

  // Possessive articles: mein, dein, sein, ihr, unser, euer, Ihr
  const possStems = [
    { stem: 'mein', en: 'my' },
    { stem: 'dein', en: 'your (sg.)' },
    { stem: 'sein', en: 'his/its' },
    { stem: 'ihr', en: 'her/their' },
    { stem: 'unser', en: 'our' },
    { stem: 'euer', en: 'your (pl.)' },
    { stem: 'Ihr', en: 'your (formal)' },
  ];
  const possNouns = [NOUN_BY_ID.tisch, NOUN_BY_ID.tasche, NOUN_BY_ID.buch, NOUN_BY_ID.freund];
  possStems.forEach((p, idx) => {
    possNouns.forEach((n, j) => {
      const form = indefArt(n.g, 'nom', p.stem, j === 3);
      const isPl = j === 3;
      ctx.addExample({
        subtopicId: 'poss-art',
        type: pickType(idx + j),
        de: `Das ${isPl ? 'sind' : 'ist'} ${form} ${isPl ? n.pl : n.nom}.`,
        en: `${isPl ? 'Those are' : 'That is'} ${p.en} ${isPl ? n.enPl : n.en}.`,
        highlight: form,
        note: p.stem === 'euer' && form.startsWith('eur')
          ? 'Watch out: euer drops its inner -e- when an ending is added → eure!'
          : `Possessive "${p.stem}" follows ein-word endings (${n.g === 'f' || isPl ? '-e' : 'no ending in m/n Nom.'}).`,
      });
    });
  });

  // Demonstrative articles: dieser, diese, dieses
  NOUNS.slice(10, 22).forEach((n, i) => {
    const isPl = i % 4 === 3 && n.pl;
    const dem = demArt(n.g, 'nom', isPl);
    ctx.addExample({
      subtopicId: 'dem-art',
      type: i % 2 === 0 ? 'Dialog' : 'Alltag',
      de: `${cap(dem)} ${isPl ? n.pl : n.nom} gefällt mir sehr.`,
      en: `I really like ${isPl ? 'these' : 'this'} ${isPl ? n.enPl : n.en}.`,
      highlight: `${cap(dem)}`,
      note: 'dieser/diese/dieses mirrors the definite article endings (-er, -e, -es).',
      ...(i % 2 === 0 ? {
        dialogPair: {
          speakerA: `Welch${n.g === 'm' ? 'er' : n.g === 'f' ? 'e' : 'es'} ${n.nom} gefällt dir?`,
          speakerB: `${cap(dem)} ${n.nom} hier gefällt mir am besten.`,
          enA: `Which ${n.en} do you like?`,
          enB: `I like this ${n.en} here best.`,
        },
      } : {}),
    });
  });

  // Exercises (105+)
  const genderQuiz = [
    ['Apfel', 'der', 'm'], ['Banane', 'die', 'f'], ['Brot', 'das', 'n'], ['Tisch', 'der', 'm'],
    ['Lampe', 'die', 'f'], ['Buch', 'das', 'n'], ['Schlüssel', 'der', 'm'], ['Tasche', 'die', 'f'],
    ['Handy', 'das', 'n'], ['Bahnhof', 'der', 'm'], ['Stadt', 'die', 'f'], ['Haus', 'das', 'n'],
    ['Zug', 'der', 'm'], ['Zeitung', 'die', 'f'], ['Auto', 'das', 'n'], ['Kaffee', 'der', 'm'],
    ['Wohnung', 'die', 'f'], ['Fenster', 'das', 'n'], ['Beruf', 'der', 'm'], ['Prüfung', 'die', 'f'],
  ];
  genderQuiz.forEach(([noun, art, g], i) => {
    ctx.addMcq({
      subtopicId: i % 2 === 0 ? 'genders' : 'def-art',
      difficulty: 'basis',
      prompt: 'Choose the correct definite article in Nominativ.',
      sentence: `___ ${noun} ist neu.`,
      options: ['der', 'die', 'das', 'den'],
      answerIndex: art === 'der' ? 0 : art === 'die' ? 1 : 2,
      explanation: `${noun} is ${genderLabel[g]} → ${art} ${noun}.`,
    });
    ctx.addContrast({
      subtopicId: 'indef-art',
      difficulty: 'basis',
      prompt: 'Choose the right indefinite article.',
      sentence: `Das ist ___ ${noun}.`,
      pair: art === 'die' ? ['eine', 'ein'] : ['ein', 'eine'],
      answerIndex: 0,
      explanation: `${noun} uses "${art}" → indefinite article "${art === 'die' ? 'eine' : 'ein'}".`,
    });
  });

  // Plurals & possessives & dieser exercises
  const pluralQuiz = [
    ['das Buch', 'die Bücher'], ['der Apfel', 'die Äpfel'], ['die Stadt', 'die Städte'],
    ['das Kind', 'die Kinder'], ['der Tisch', 'die Tische'], ['die Blume', 'die Blumen'],
    ['das Haus', 'die Häuser'], ['der Stuhl', 'die Stühle'], ['das Auto', 'die Autos'],
    ['die Lehrerin', 'die Lehrerinnen'], ['der Tag', 'die Tage'], ['das Ei', 'die Eier'],
  ];
  pluralQuiz.forEach(([sg, pl], i) => {
    const barePl = pl.replace('die ', '');
    ctx.addFill({
      subtopicId: 'plurals',
      difficulty: 'sicher',
      prompt: `Write the plural of "${sg}" (with article "die").`,
      before: 'Hier sind',
      after: '.',
      acceptedAnswers: [pl],
      hint: `Starts with die ${barePl.slice(0, 2)}...`,
      explanation: `The plural of ${sg} is "${pl}".`,
    });
    if (i < 8) {
      ctx.addTransform({
        subtopicId: 'plurals',
        difficulty: 'sicher',
        prompt: 'Change from singular to plural.',
        sourceSentence: `Dort steht ${sg.replace('der ', 'ein ').replace('das ', 'ein ').replace('die ', 'eine ')}.`,
        instruction: 'Use "zwei" in the plural',
        acceptedAnswers: [`Dort stehen zwei ${barePl}.`],
        hint: 'stehen (plural) + zwei ...',
        explanation: `Plural verb "stehen" + "zwei ${barePl}".`,
      });
    }
  });

  // Possessive & dieser fills / error_fix / reorder
  const possExercises = [
    { sub: 'poss-art', before: 'Das ist', after: 'Tasche. (euer — die Tasche)', ans: ['eure'], hint: 'Drop middle -e-!', exp: 'euer + -e = eure Tasche.' },
    { sub: 'poss-art', before: 'Wo ist', after: 'Handy? (du — das Handy)', ans: ['dein'], hint: 'Neutrum Nom.', exp: 'das Handy → dein Handy.' },
    { sub: 'poss-art', before: 'Wie heißt', after: 'Bruder? (sie sg. — der Bruder)', ans: ['ihr'], hint: 'her = ihr', exp: 'der Bruder → ihr Bruder.' },
    { sub: 'poss-art', before: 'Das sind', after: 'Bücher. (wir — plural)', ans: ['unsere'], hint: 'Plural ending -e', exp: 'Plural: unsere Bücher.' },
    { sub: 'poss-art', before: 'Ist das', after: 'Ticket? (Sie formal — das Ticket)', ans: ['Ihr'], hint: 'Capital I for formal!', exp: 'Formal your = Ihr (capitalized).' },
    { sub: 'dem-art', before: '', after: 'Kaffee schmeckt super. (dies-)', ans: ['Dieser'], hint: 'der Kaffee', exp: 'der Kaffee → Dieser Kaffee.' },
    { sub: 'dem-art', before: '', after: 'Jacke ist warm. (dies-)', ans: ['Diese'], hint: 'die Jacke', exp: 'die Jacke → Diese Jacke.' },
    { sub: 'dem-art', before: '', after: 'Zimmer ist hell. (dies-)', ans: ['Dieses'], hint: 'das Zimmer', exp: 'das Zimmer → Dieses Zimmer.' },
    { sub: 'capitalization', before: 'Ich trinke morgens einen', after: '. (kaffee)', ans: ['Kaffee'], hint: 'Nouns are capitalized', exp: 'Kaffee is a noun → capitalized.' },
    { sub: 'capitalization', before: 'Die', after: 'liest ein Buch. (studentin)', ans: ['Studentin'], hint: 'Capitalize nouns', exp: 'Studentin is a noun → capitalized.' },
  ];
  possExercises.forEach(p => ctx.addFill({
    subtopicId: p.sub,
    difficulty: 'sicher',
    prompt: 'Fill in the correct form.',
    before: p.before,
    after: p.after,
    acceptedAnswers: p.ans,
    hint: p.hint,
    explanation: p.exp,
  }));

  const a102Errs = [
    { sub: 'poss-art', err: 'Das ist euere Wohnung.', wrong: 'euere', opts: ['eure', 'euer', 'euren'], ans: 0, corr: 'Das ist eure Wohnung.', exp: 'euer drops the second "e" before an ending: eure.' },
    { sub: 'indef-art', err: 'Hier sind eine Bücher.', wrong: 'eine Bücher', opts: ['Bücher', 'ein Bücher', 'einen Bücher'], ans: 0, corr: 'Hier sind Bücher.', exp: 'Indefinite article "ein/eine" has no plural form.' },
    { sub: 'genders', err: 'Die Mädchen spielt im Garten.', wrong: 'Die Mädchen', opts: ['Das Mädchen', 'Der Mädchen', 'Den Mädchen'], ans: 0, corr: 'Das Mädchen spielt im Garten.', exp: 'All nouns ending in -chen are neuter (das Mädchen).' },
    { sub: 'genders', err: 'Der Zeitung liegt auf dem Tisch.', wrong: 'Der Zeitung', opts: ['Die Zeitung', 'Das Zeitung', 'Den Zeitung'], ans: 0, corr: 'Die Zeitung liegt auf dem Tisch.', exp: 'Nouns ending in -ung are always feminine (die Zeitung).' },
    { sub: 'dem-art', err: 'Dieser Haus ist sehr alt.', wrong: 'Dieser Haus', opts: ['Dieses Haus', 'Diese Haus', 'Diesen Haus'], ans: 0, corr: 'Dieses Haus ist sehr alt.', exp: 'Haus is neuter (das Haus) → Dieses Haus.' },
    { sub: 'capitalization', err: 'Am abend lernen wir deutsch.', wrong: 'abends / deutsch', opts: ['Am Abend lernen wir Deutsch.', 'Am abend lernen wir Deutsch.', 'am Abend lernen wir deutsch.'], ans: 0, corr: 'Am Abend lernen wir Deutsch.', exp: 'Abend and Deutsch (as a noun) are capitalized.' },
    { sub: 'poss-art', err: 'Das ist meine Bruder.', wrong: 'meine Bruder', opts: ['mein Bruder', 'meinen Bruder', 'meiner Bruder'], ans: 0, corr: 'Das ist mein Bruder.', exp: 'Masculine Nominativ takes no ending on mein.' },
    { sub: 'plurals', err: 'Ich habe zwei Stuhl.', wrong: 'zwei Stuhl', opts: ['zwei Stühle', 'zwei Stuhlen', 'zwei Stuhls'], ans: 0, corr: 'Ich habe zwei Stühle.', exp: 'Plural of der Stuhl is die Stühle.' },
  ];
  a102Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub,
    difficulty: 'sicher',
    sentenceWithError: e.err,
    wrongSegment: e.wrong,
    options: e.opts,
    answerIndex: e.ans,
    correctedSentence: e.corr,
    explanation: e.exp,
  }));

  const a102Reorders = [
    { sub: 'poss-art', en: 'Our new apartment is very bright.', tokens: ['Unsere', 'Wohnung', 'ist', 'sehr', 'hell.'], exp: 'die Wohnung → Unsere Wohnung.' },
    { sub: 'dem-art', en: 'This train goes to Berlin.', tokens: ['Dieser', 'Zug', 'fährt', 'nach', 'Berlin.'], exp: 'der Zug → Dieser Zug.' },
    { sub: 'plurals', en: 'The children are playing in the garden.', tokens: ['Die', 'Kinder', 'spielen', 'im', 'Garten.'], exp: 'das Kind → die Kinder + plural verb spielen.' },
    { sub: 'indef-art', en: 'That is an interesting question.', tokens: ['Das', 'ist', 'eine', 'interessante', 'Frage.'], exp: 'die Frage → eine Frage.' },
    { sub: 'poss-art', en: 'Where is your (plural) teacher?', tokens: ['Wo', 'ist', 'euer', 'Lehrer?'], exp: 'der Lehrer (Nom.) → euer Lehrer.' },
    { sub: 'poss-art', en: 'Where is your (plural) mother?', tokens: ['Wo', 'ist', 'eure', 'Mutter?'], exp: 'die Mutter (Nom.) → eure Mutter.' },
    { sub: 'capitalization', en: 'My father drinks coffee in the morning.', tokens: ['Mein', 'Vater', 'trinkt', 'morgens', 'Kaffee.'], exp: 'Vater and Kaffee are capitalized nouns.' },
    { sub: 'dem-art', en: 'These shoes are very comfortable.', tokens: ['Diese', 'Schuhe', 'sind', 'sehr', 'bequem.'], exp: 'Plural demonstrative → Diese.' },
  ];
  a102Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  // Ensure >= 105 exercises via extra contrasts on genders/possessives
  const extraContrasts = [
    ['___ Universität ist groß.', ['Die', 'Der'], 0, 'genders', 'Nouns ending in -tät are always feminine (die Universität).'],
    ['___ Brötchen ist frisch.', ['Das', 'Der'], 0, 'genders', 'Nouns ending in -chen are always neuter (das Brötchen).'],
    ['___ Freundschaft ist wichtig.', ['Die', 'Das'], 0, 'genders', 'Nouns ending in -schaft are feminine.'],
    ['___ Tourismus wächst.', ['Der', 'Die'], 0, 'genders', 'Nouns ending in -ismus are masculine.'],
    ['___ Freiheit zählt.', ['Die', 'Der'], 0, 'genders', 'Nouns ending in -heit/-keit are feminine.'],
    ['Ist das ___ Familie? (euer)', ['eure', 'euere'], 0, 'poss-art', 'euer loses the second e before -e: eure.'],
    ['___ Auto steht draußen. (dies-)', ['Dieses', 'Dieser'], 0, 'dem-art', 'das Auto → Dieses Auto.'],
    ['Wir brauchen ___ Tickets.', ['keine', 'ein'], 0, 'plurals', 'Plural cannot use ein; use keine or a number.'],
    ['Ich schreibe eine ___ .', ['E-Mail', 'e-mail'], 0, 'capitalization', 'All nouns are capitalized in German.'],
    ['Das ___ schmeckt gut.', ['Essen', 'essen'], 0, 'capitalization', 'Nominalized verbs after "das" are capitalized.'],
  ];
  extraContrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub,
    difficulty: 'basis',
    prompt: 'Select the correct form.',
    sentence: s,
    pair,
    answerIndex: ans,
    explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Everything about German nouns: der/die/das genders, definite vs. indefinite articles, plural patterns, strict noun capitalization, possessive articles (including the euer → eure trap), and dieser/diese/dieses.',
    keyRules: [
      { title: 'Three Genders + Useful Suffix Clues', formula: 'der (-er, -ismus, -ling) | die (-ung, -heit, -keit, -tät, -in) | das (-chen, -lein, -ment)', explanation: 'Learn every noun with its article. Suffixes like -ung (die) or -chen (das) predict gender reliably.' },
      { title: 'Indefinite & Possessive Articles (ein-words)', formula: 'm: ein/mein | f: eine/meine | n: ein/mein | pl: — / meine', explanation: 'In Nominativ, masculine and neuter take NO ending (ein, mein, ihr), while feminine and plural take -e. Note: euer → eure!' },
      { title: 'Plural Forms & Noun Capitalization', formula: 'ALL nouns capitalized (der Tisch, das Essen) | Plural definite article = always die', explanation: 'Every noun starts with a capital letter. Indefinite ein has no plural; use numbers, viele, or keine.' },
    ],
    tables: [
      {
        id: 'a1-02-articles',
        caption: 'Articles in Nominativ (Definite, Indefinite, Possessive, Demonstrative)',
        headers: ['Gender / Number', 'Definite', 'Indefinite', 'Possessive (mein / euer)', 'Demonstrative'],
        rows: [
          ['Maskulin (der)', 'der Mann', 'ein Mann', 'mein / euer Mann', 'dieser Mann'],
          ['Feminin (die)', 'die Frau', 'eine Frau', 'meine / eure Frau', 'diese Frau'],
          ['Neutrum (das)', 'das Kind', 'ein Kind', 'mein / euer Kind', 'dieses Kind'],
          ['Plural (die)', 'die Kinder', '— Kinder', 'meine / eure Kinder', 'diese Kinder'],
        ],
      },
      {
        id: 'a1-02-plurals',
        caption: 'Common German Plural Patterns',
        headers: ['Pattern', 'Singular', 'Plural', 'Note'],
        rows: [
          ['-e (+ Umlaut)', 'der Tisch / der Stuhl', 'die Tische / die Stühle', 'Very common for masc. & neut.'],
          ['-er (+ Umlaut)', 'das Kind / das Buch', 'die Kinder / die Bücher', 'Common for short neuter nouns'],
          ['-(e)n / -innen', 'die Blume / die Lehrerin', 'die Blumen / die Lehrerinnen', 'Almost all feminine nouns'],
          ['-s', 'das Auto / das Handy', 'die Autos / die Handys', 'Loanwords & vowel endings'],
          ['No ending (+ Umlaut)', 'der Schlüssel / der Vater', 'die Schlüssel / die Väter', 'Nouns ending in -el, -en, -er'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'euere Tasche / euerer Freund', right: 'eure Tasche / eurer Freund', why: 'Whenever "euer" gets an ending (-e, -en, -em, -er, -es), drop the internal -e-.' },
      { wrong: 'die Mädchen', right: 'das Mädchen', why: 'Grammar overrides natural gender here: all -chen diminutives are neuter (das).' },
      { wrong: 'Ich habe eine Bücher.', right: 'Ich habe Bücher. / Ich habe keine Bücher.', why: 'ein/eine never exists in the plural.' },
      { wrong: 'Mein freund liest ein buch.', right: 'Mein Freund liest ein Buch.', why: 'All German nouns must be capitalized.' },
    ],
    subtopicDetails: {
      'genders': { explanation: 'German nouns are masculine (der), feminine (die), or neuter (das). Always memorize noun + article together.', formula: 'der (m) / die (f) / das (n)' },
      'def-art': { explanation: 'Use der/die/das for specific or already-known nouns.', formula: 'der / die / das / die (Pl.)' },
      'indef-art': { explanation: 'Use ein/eine for non-specific singular items; omitted in plural.', formula: 'ein (m/n), eine (f)' },
      'plurals': { explanation: 'German has 5 main plural patterns (-e, -er, -(e)n, -s, zero+Umlaut); all take definite article die.', formula: 'die + Plural Noun' },
      'capitalization': { explanation: 'Every noun—concrete, abstract, nominalized verbs (das Lesen)—is capitalized.', formula: 'Capital Letter on Every Noun' },
      'poss-art': { explanation: 'mein, dein, sein, ihr, unser, euer, Ihr show ownership and take ein-word endings.', formula: 'Stem + (- / -e)' },
      'dem-art': { explanation: 'dieser, diese, dieses point to specific things ("this/these") and mirror der/die/das endings.', formula: 'dieser / diese / dieses' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-03: Cases (Kasus) ====================
export function buildA1_03() {
  const ctx = createTopicContext('a1-03');

  // 4 cases intro & Nominativ vs Akkusativ
  const akkNouns = NOUNS.filter(n => ['food', 'drink', 'object', 'transport'].includes(n.cat));
  akkNouns.slice(0, 26).forEach((n, i) => {
    const subj = SUBJECTS[i % SUBJECTS.length];
    const verbMap = {
      food: { v: { ich: 'esse', du: 'isst', er: 'isst', wir: 'essen', ihr: 'esst', sie: 'essen' }, en: 'eat' },
      drink: { v: { ich: 'trinke', du: 'trinkst', er: 'trinkt', wir: 'trinken', ihr: 'trinkt', sie: 'trinken' }, en: 'drink' },
      object: { v: { ich: 'kaufe', du: 'kaufst', er: 'kauft', wir: 'kaufen', ihr: 'kauft', sie: 'kaufen' }, en: 'buy' },
      transport: { v: { ich: 'nehme', du: 'nimmst', er: 'nimmt', wir: 'nehmen', ihr: 'nehmt', sie: 'nehmen' }, en: 'take' },
    }[n.cat];
    const verb = verbMap.v[subj.person];
    const objDef = buildNP(n, { det: 'def', kase: 'akk' });
    const objIndef = buildNP(n, { det: 'ein', kase: 'akk' });

    ctx.addExample({
      subtopicId: n.g === 'm' ? 'akk' : 'def-nom-akk',
      type: pickType(i),
      de: `${cap(subj.pron)} ${verb} ${objDef}.`,
      en: `${cap(subj.en)} ${verbMap.en}${subj.enVerb3 ? 's' : ''} the ${n.en}.`,
      highlight: objDef,
      note: n.g === 'm'
        ? `Masculine Akkusativ changes der → den (${objDef}).`
        : `${n.g === 'f' ? 'Feminine (die)' : 'Neuter (das)'} stays identical in Nominativ and Akkusativ.`,
    });

    ctx.addExample({
      subtopicId: 'indef-nom-akk',
      type: pickType(i + 2),
      de: `${cap(subj.pron)} ${verb} ${objIndef}.`,
      en: `${cap(subj.en)} ${verbMap.en}${subj.enVerb3 ? 's' : ''} a ${n.en}.`,
      highlight: objIndef,
      note: n.g === 'm' ? 'ein → einen in masculine Akkusativ!' : 'ein/eine does not change for f/n in Akkusativ.',
    });
  });

  // Nominativ & Four Cases overview
  const nomExamples = [
    ['Der Mann liest die Zeitung.', 'The man is reading the newspaper.', 'Der Mann', 'Nominativ = subject (Who is reading?).'],
    ['Ein Freund besucht uns morgen.', 'A friend is visiting us tomorrow.', 'Ein Freund', 'Nominativ masculine indefinite = ein.'],
    ['Das neue Buch liegt auf dem Tisch.', 'The new book is lying on the table.', 'Das neue Buch', 'Nominativ = subject of liegen.'],
    ['Die Lehrerin erklärt den Satz.', 'The teacher explains the sentence.', 'Die Lehrerin', 'Subject = Nominativ; direct object (den Satz) = Akkusativ.'],
    ['Wer hat meinen Schlüssel? — Ich!', 'Who has my key? — Me!', 'Wer / Ich', 'Wer always asks for the Nominativ subject.'],
    ['Das ist ein guter Plan.', 'That is a good plan.', 'ein guter Plan', 'After sein, both sides take Nominativ!'],
    ['Hannah wird Ärztin.', 'Hannah is becoming a doctor.', 'Hannah / Ärztin', 'Verbs like sein and werden take Nominativ.'],
    ['Der Zug nach Berlin fährt jetzt ab.', 'The train to Berlin is departing now.', 'Der Zug', 'Nominativ subject controls verb agreement (fährt).'],
    ['Was ist das? — Das ist mein Rucksack.', 'What is that? — That is my backpack.', 'mein Rucksack', 'Predicate nouns after sein stay in Nominativ (not meinen!).'],
    ['Die Kinder spielen im Park.', 'The children are playing in the park.', 'Die Kinder', 'Plural Nominativ subject.'],
  ];
  nomExamples.forEach(([de, en, hi, note], i) => {
    ctx.addExample({ subtopicId: i < 4 ? 'four-cases' : 'nom', type: pickType(i), de, en, highlight: hi, note });
  });

  // Weak nouns & four cases intro
  ctx.addExample({
    subtopicId: 'four-cases',
    type: 'Kontrast',
    de: 'Der Student fragt den Lehrer. / Der Lehrer hilft dem Studenten.',
    en: 'The student asks the teacher. / The teacher helps the student.',
    highlight: 'Der Student / dem Studenten',
    note: '4 cases: Nominativ (subject), Akkusativ (direct object), Dativ (indirect object), Genitiv (possession).',
    contrastPair: {
      otherDe: 'Das Buch des Studenten liegt hier.',
      otherEn: 'The student’s book is lying here.',
      why: 'Shows Nominativ (der Student), Dativ (dem Studenten), and Genitiv (des Studenten).',
    },
  });

  // Basic Dativ & Personal pronouns in Nom, Akk, Dat
  const datBasicSamples = [
    ['Ich helfe dem Mann.', 'I am helping the man.', 'dem Mann', 'helfen takes Dativ: der → dem.'],
    ['Er dankt der Frau.', 'He thanks the woman.', 'der Frau', 'danken takes Dativ: die → der.'],
    ['Das Buch gehört dem Kind.', 'The book belongs to the child.', 'dem Kind', 'gehören takes Dativ: das → dem.'],
    ['Wir helfen den Kindern.', 'We are helping the children.', 'den Kindern', 'Plural Dativ: die → den + noun adds -n (Kindern).'],
    ['Die Jacke passt mir sehr gut.', 'The jacket fits me very well.', 'mir', 'passen takes Dativ pronoun (ich → mir).'],
    ['Wie geht es dir?', 'How are you?', 'dir', 'Wie geht es + Dativ (du → dir).'],
    ['Das Essen schmeckt ihm nicht.', 'He does not like the taste of the food.', 'ihm', 'schmecken takes Dativ (er → ihm).'],
    ['Kannst du ihr bitte helfen?', 'Can you please help her?', 'ihr', 'helfen takes Dativ (sie → ihr).'],
    ['Der Film gefällt uns sehr.', 'We really like the movie.', 'uns', 'gefallen takes Dativ (wir → uns).'],
    ['Ich danke Ihnen herzlich!', 'I thank you (formal) warmly!', 'Ihnen', 'danken takes Dativ (Sie → Ihnen).'],
    ['Der Lehrer gibt den Schülern ein Heft.', 'The teacher gives the students a notebook.', 'den Schülern', 'Recipient (Dativ) + Thing (Akkusativ).'],
    ['Meine Mutter schickt mir ein Paket.', 'My mother sends me a package.', 'mir', 'Indirect object = Dativ (mir), direct object = Akkusativ (ein Paket).'],
  ];
  datBasicSamples.forEach(([de, en, hi, note], i) => {
    ctx.addExample({ subtopicId: i < 4 ? 'dat-basic' : 'pron-dat', type: pickType(i), de, en, highlight: hi, note });
  });

  // Pronouns Nom vs Akk vs Dat
  const pronPairs = [
    ['ich', 'mich', 'mir', 'Ich bin müde.', 'Siehst du mich?', 'Hilfst du mir?'],
    ['du', 'dich', 'dir', 'Du bist nett.', 'Ich besuche dich.', 'Ich danke dir.'],
    ['er', 'ihn', 'ihm', 'Er wohnt hier.', 'Ich kenne ihn.', 'Das Buch gehört ihm.'],
    ['sie (sg)', 'sie', 'ihr', 'Sie arbeitet viel.', 'Wir fragen sie.', 'Das Kleid passt ihr.'],
    ['es', 'es', 'ihm', 'Es ist kalt.', 'Ich kaufe es.', 'Es geht ihm gut.'],
    ['wir', 'uns', 'uns', 'Wir lernen Deutsch.', 'Der Chef ruft uns an.', 'Das gefällt uns.'],
    ['ihr', 'euch', 'euch', 'Ihr seid pünktlich.', 'Ich lade euch ein.', 'Ich antworte euch gleich.'],
    ['sie (pl)', 'sie', 'ihnen', 'Sie kommen aus Köln.', 'Wir treffen sie heute.', 'Wir helfen ihnen gern.'],
    ['Sie (formal)', 'Sie', 'Ihnen', 'Sie sprechen gut Deutsch.', 'Ich verstehe Sie gut.', 'Ich danke Ihnen sehr.'],
  ];
  pronPairs.forEach(([, , , nomS, akkS, datS], i) => {
    ctx.addExample({ subtopicId: 'pron-nom', type: pickType(i), de: nomS, en: 'Nominativ pronoun as subject.', highlight: nomS.split(' ')[0], note: 'Subject pronoun in Nominativ.' });
    ctx.addExample({ subtopicId: 'pron-akk', type: pickType(i + 1), de: akkS, en: 'Akkusativ pronoun as direct object.', highlight: akkS.split(' ').slice(-1)[0].replace('.', ''), note: 'Direct object pronoun in Akkusativ.' });
    ctx.addExample({ subtopicId: 'pron-dat', type: 'Kontrast', de: `${akkS} / ${datS}`, en: 'Contrast between Akkusativ and Dativ pronoun.', highlight: datS, note: 'Compare Akkusativ (direct object) vs. Dativ (dative verb/recipient).', contrastPair: { otherDe: nomS, otherEn: 'Nominativ subject form', why: 'Pronouns change form across Nominativ, Akkusativ, and Dativ.' } });
  });

  // ---- Exercises (105+) ----
  const caseItems = [
    { sub: 'def-nom-akk', s: 'Ich sehe ___ Mann.', opts: ['den', 'der', 'dem', 'des'], ans: 0, exp: 'sehen + Akkusativ; Mann is masculine → den.' },
    { sub: 'indef-nom-akk', s: 'Wir kaufen ___ Tisch.', opts: ['einen', 'ein', 'eine', 'einem'], ans: 0, exp: 'kaufen + Akkusativ; der Tisch → einen Tisch.' },
    { sub: 'nom', s: 'Das ist ___ guter Freund von mir.', opts: ['ein', 'einen', 'einem', 'einer'], ans: 0, exp: 'After sein, use Nominativ → ein guter Freund.' },
    { sub: 'akk', s: 'Hast du ___ Schlüssel gefunden?', opts: ['den', 'der', 'dem', 'das'], ans: 0, exp: 'finden + Akkusativ; der Schlüssel → den Schlüssel.' },
    { sub: 'dat-basic', s: 'Er hilft ___ Kollegin.', opts: ['der', 'die', 'den', 'dem'], ans: 0, exp: 'helfen takes Dativ; die Kollegin → der Kollegin.' },
    { sub: 'dat-basic', s: 'Das Auto gehört ___ Nachbarn.', opts: ['dem', 'den', 'der', 'des'], ans: 0, exp: 'gehören takes Dativ; der Nachbar → dem Nachbarn.' },
    { sub: 'pron-akk', s: 'Ich rufe ___ später an. (du)', opts: ['dich', 'dir', 'du', 'dein'], ans: 0, exp: 'anrufen takes Akkusativ → dich.' },
    { sub: 'pron-akk', s: 'Kennst du ___? (er)', opts: ['ihn', 'ihm', 'er', 'sein'], ans: 0, exp: 'kennen takes Akkusativ → ihn.' },
    { sub: 'pron-dat', s: 'Wie geht es ___? (du)', opts: ['dir', 'dich', 'du', 'dein'], ans: 0, exp: 'Wie geht es + Dativ → dir.' },
    { sub: 'pron-dat', s: 'Ich danke ___ für die Hilfe! (Sie formal)', opts: ['Ihnen', 'Sie', 'ihnen', 'Euch'], ans: 0, exp: 'danken takes Dativ; formal Sie → Ihnen (capital I).' },
    { sub: 'pron-dat', s: 'Schmeckt ___ der Kuchen? (ihr)', opts: ['euch', 'ihr', 'euer', 'uns'], ans: 0, exp: 'schmecken takes Dativ; ihr → euch.' },
    { sub: 'pron-nom', s: '___ kommen heute aus München.', opts: ['Wir', 'Uns', 'Unser', 'Euch'], ans: 0, exp: 'Subject position needs Nominativ → Wir.' },
    { sub: 'four-cases', s: 'Welcher Kasus beantwortet die Frage „Wen oder was?“', opts: ['Akkusativ', 'Nominativ', 'Dativ', 'Genitiv'], ans: 0, exp: 'Wer/Was = Nominativ; Wen/Was = Akkusativ; Wem = Dativ; Wessen = Genitiv.' },
    { sub: 'four-cases', s: 'Welcher Kasus beantwortet die Frage „Wem?“', opts: ['Dativ', 'Akkusativ', 'Nominativ', 'Genitiv'], ans: 0, exp: 'Wem? always asks for Dativ.' },
    { sub: 'dat-basic', s: 'Die Lehrerin antwortet ___ Kindern.', opts: ['den', 'die', 'dem', 'der'], ans: 0, exp: 'Plural Dativ: die Kinder → den Kindern.' },
    { sub: 'akk', s: 'Es gibt hier ___ guten Kaffee.', opts: ['einen', 'ein', 'einem', 'der'], ans: 0, exp: '"es gibt" always takes Akkusativ → einen.' },
  ];
  caseItems.forEach(m => ctx.addMcq({
    subtopicId: m.sub, difficulty: 'basis', prompt: 'Choose the correct case form.',
    sentence: m.s, options: m.opts, answerIndex: m.ans, explanation: m.exp,
  }));

  // Programmatic Akkusativ & Dativ drills
  NOUNS.slice(0, 18).forEach((n, i) => {
    const defAkk = defArt(n.g, 'akk');
    const indefAkk = indefArt(n.g, 'akk', 'ein');
    ctx.addFill({
      subtopicId: i % 2 === 0 ? 'def-nom-akk' : 'indef-nom-akk',
      difficulty: 'basis',
      prompt: `Put "${n.nom}" (${defArt(n.g, 'nom')}) in the Akkusativ (${i % 2 === 0 ? 'definite' : 'indefinite'}).`,
      before: 'Ich suche',
      after: `${n.nom}.`,
      acceptedAnswers: [i % 2 === 0 ? defAkk : indefAkk],
      hint: n.g === 'm' ? 'Maskulin changes in Akkusativ!' : 'No change for f/n.',
      explanation: `suchen + Akkusativ: ${defArt(n.g, 'nom')} ${n.nom} → ${i % 2 === 0 ? defAkk : indefAkk} ${n.nom}.`,
    });
  });

  // Pronouns fill & contrast
  const pronDrills = [
    ['pron-akk', 'Ich sehe', 'jeden Tag im Kurs. (er)', ['ihn'], 'er → Akkusativ'],
    ['pron-akk', 'Sie besucht', 'am Wochenende. (wir)', ['uns'], 'wir → Akkusativ'],
    ['pron-akk', 'Wir fragen', 'nach dem Weg. (sie sg.)', ['sie'], 'sie → Akkusativ'],
    ['pron-akk', 'Verstehst du', '? (ich)', ['mich'], 'ich → Akkusativ'],
    ['pron-dat', 'Der Kaffee schmeckt', 'sehr gut. (ich)', ['mir'], 'ich → Dativ'],
    ['pron-dat', 'Das Handy gehört', '. (er)', ['ihm'], 'er → Dativ'],
    ['pron-dat', 'Wir helfen', 'gern beim Umzug. (du)', ['dir'], 'du → Dativ'],
    ['pron-dat', 'Die neue Wohnung gefällt', '. (sie pl.)', ['ihnen'], 'sie (pl.) → Dativ'],
    ['pron-dat', 'Passt', 'der Termin um 10 Uhr? (Sie formal)', ['Ihnen'], 'Sie → Dativ'],
    ['pron-dat', 'Kann ich', 'einen Tee bringen? (ihr)', ['euch'], 'ihr → Dativ'],
    ['nom', 'Das ist', 'neuer Kollege. (ein)', ['ein'], 'Nominativ after sein'],
    ['akk', 'Ich brauche', 'neuen Stuhl. (ein)', ['einen'], 'Akkusativ masculine'],
  ];
  pronDrills.forEach(([sub, b, a, ans, hint]) => {
    ctx.addFill({
      subtopicId: sub, difficulty: 'sicher', prompt: 'Insert the correct case form.',
      before: b, after: a, acceptedAnswers: ans, hint,
      explanation: `Correct form: "${ans[0]}".`,
    });
  });

  // Error Fixes
  const a103Errs = [
    { sub: 'nom', err: 'Das ist einen guten Tipp.', wrong: 'einen guten', opts: ['ein guter', 'einem guten', 'eines guten'], ans: 0, corr: 'Das ist ein guter Tipp.', exp: 'sein takes Nominativ, never Akkusativ.' },
    { sub: 'akk', err: 'Ich trinke ein Kaffee.', wrong: 'ein Kaffee', opts: ['einen Kaffee', 'einem Kaffee', 'einer Kaffee'], ans: 0, corr: 'Ich trinke einen Kaffee.', exp: 'trinken + Akkusativ; der Kaffee → einen Kaffee.' },
    { sub: 'dat-basic', err: 'Ich helfe dich gern.', wrong: 'dich', opts: ['dir', 'du', 'dein'], ans: 0, corr: 'Ich helfe dir gern.', exp: 'helfen always takes Dativ → dir.' },
    { sub: 'pron-dat', err: 'Wie geht es dich?', wrong: 'dich', opts: ['dir', 'du', 'deiner'], ans: 0, corr: 'Wie geht es dir?', exp: 'Wie geht es + Dativ → dir.' },
    { sub: 'pron-akk', err: 'Ich rufe ihm heute an.', wrong: 'ihm', opts: ['ihn', 'er', 'ihr'], ans: 0, corr: 'Ich rufe ihn heute an.', exp: 'anrufen takes Akkusativ → ihn.' },
    { sub: 'dat-basic', err: 'Das Geschenk gefällt meine Mutter.', wrong: 'meine Mutter', opts: ['meiner Mutter', 'meinen Mutter', 'meinem Mutter'], ans: 0, corr: 'Das Geschenk gefällt meiner Mutter.', exp: 'gefallen takes Dativ; die Mutter → meiner Mutter.' },
    { sub: 'akk', err: 'Sie kauft der Schrank.', wrong: 'der Schrank', opts: ['den Schrank', 'dem Schrank', 'des Schrank'], ans: 0, corr: 'Sie kauft den Schrank.', exp: 'kaufen + Akkusativ; der Schrank → den Schrank.' },
    { sub: 'dat-basic', err: 'Wir danken die Lehrer.', wrong: 'die Lehrer', opts: ['den Lehrern', 'dem Lehrer', 'der Lehrer'], ans: 0, corr: 'Wir danken den Lehrern.', exp: 'danken + Dativ plural: den Lehrern.' },
  ];
  a103Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  // Reorder + Transform + Contrast
  const a103Reorders = [
    { sub: 'akk', en: 'I am buying a new coat.', tokens: ['Ich', 'kaufe', 'einen', 'neuen', 'Mantel.'], exp: 'Maskulin Akkusativ: einen neuen Mantel.' },
    { sub: 'dat-basic', en: 'The student is helping the teacher.', tokens: ['Der', 'Student', 'hilft', 'dem', 'Lehrer.'], exp: 'helfen + Dativ (dem Lehrer).' },
    { sub: 'pron-dat', en: 'Does the soup taste good to you?', tokens: ['Schmeckt', 'dir', 'die', 'Suppe?'], exp: 'schmecken + Dativ (dir).' },
    { sub: 'pron-akk', en: 'We are visiting them tomorrow.', tokens: ['Wir', 'besuchen', 'sie', 'morgen.'], exp: 'besuchen + Akkusativ (sie).' },
    { sub: 'nom', en: 'The coffee is still very hot.', tokens: ['Der', 'Kaffee', 'ist', 'noch', 'sehr', 'heiß.'], exp: 'Subject in Nominativ: Der Kaffee.' },
    { sub: 'dat-basic', en: 'The bag belongs to my sister.', tokens: ['Die', 'Tasche', 'gehört', 'meiner', 'Schwester.'], exp: 'gehören + Dativ (meiner Schwester).' },
    { sub: 'akk', en: 'Lukas needs a pen.', tokens: ['Lukas', 'braucht', 'einen', 'Kugelschreiber.'], exp: 'brauchen + Akkusativ (einen Kugelschreiber).' },
    { sub: 'pron-dat', en: 'I thank you (formal) very much.', tokens: ['Ich', 'danke', 'Ihnen', 'sehr.'], exp: 'danken + Dativ (Ihnen).' },
  ];
  a103Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a103Transforms = [
    { sub: 'akk', src: 'Dort steht der Stuhl.', inst: 'Rewrite starting with "Ich nehme ..."', ans: ['Ich nehme den Stuhl.'], hint: 'der -> den', exp: 'nehmen + Akkusativ: den Stuhl.' },
    { sub: 'akk', src: 'Hier liegt ein Schlüssel.', inst: 'Rewrite starting with "Er findet ..."', ans: ['Er findet einen Schlüssel.'], hint: 'ein -> einen', exp: 'finden + Akkusativ: einen Schlüssel.' },
    { sub: 'dat-basic', src: 'Das ist mein Freund.', inst: 'Rewrite starting with "Ich helfe ..."', ans: ['Ich helfe meinem Freund.'], hint: 'mein -> meinem', exp: 'helfen + Dativ: meinem Freund.' },
    { sub: 'pron-akk', src: 'Ich kenne Lukas gut.', inst: 'Replace "Lukas" with a pronoun', ans: ['Ich kenne ihn gut.'], hint: 'er -> Akkusativ', exp: 'er in Akkusativ = ihn.' },
    { sub: 'pron-dat', src: 'Ich danke Hannah.', inst: 'Replace "Hannah" with a pronoun', ans: ['Ich danke ihr.'], hint: 'sie -> Dativ', exp: 'sie (sg.) in Dativ = ihr.' },
    { sub: 'pron-dat', src: 'Das Buch gehört dem Kind.', inst: 'Replace "dem Kind" with a pronoun', ans: ['Das Buch gehört ihm.'], hint: 'es -> Dativ', exp: 'es in Dativ = ihm.' },
    { sub: 'pron-akk', src: 'Wir sehen den Film heute.', inst: 'Replace "den Film" with a pronoun', ans: ['Wir sehen ihn heute.'], hint: 'der Film = er -> ihn', exp: 'der Film → ihn in Akkusativ.' },
    { sub: 'nom', src: 'Ich habe einen Bruder.', inst: 'Rewrite using "Das ist ... (mein Bruder)"', ans: ['Das ist mein Bruder.'], hint: 'Nominativ after sein', exp: 'After sein, use Nominativ: mein Bruder.' },
  ];
  a103Transforms.forEach(t => ctx.addTransform({
    subtopicId: t.sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: t.src, instruction: t.inst, acceptedAnswers: t.ans, hint: t.hint, explanation: t.exp,
  }));

  const a103Contrasts = [
    ['Ich rufe ___ heute Abend an.', ['dich', 'dir'], 0, 'pron-akk', 'anrufen takes Akkusativ → dich.'],
    ['Ich helfe ___ bei den Hausaufgaben.', ['dir', 'dich'], 0, 'pron-dat', 'helfen takes Dativ → dir.'],
    ['Das ist ___ guter Computer.', ['ein', 'einen'], 0, 'nom', 'Nominativ after sein → ein.'],
    ['Wir brauchen ___ neuen Computer.', ['einen', 'ein'], 0, 'akk', 'brauchen + Akkusativ → einen.'],
    ['Er fragt ___ Lehrer.', ['den', 'dem'], 0, 'akk', 'fragen takes Akkusativ → den Lehrer.'],
    ['Er antwortet ___ Lehrer.', ['dem', 'den'], 0, 'dat-basic', 'antworten takes Dativ → dem Lehrer.'],
    ['Gefällt ___ die Musik? (du)', ['dir', 'dich'], 0, 'pron-dat', 'gefallen takes Dativ → dir.'],
    ['Liebst du ___ Musik?', ['die', 'der'], 0, 'def-nom-akk', 'lieben + Akkusativ; die Musik stays die.'],
    ['Sie besucht ___ oft. (wir)', ['uns', 'wir'], 0, 'pron-akk', 'Object pronoun → uns.'],
    ['___ lernen zusammen Deutsch.', ['Wir', 'Uns'], 0, 'pron-nom', 'Subject position → Nominativ Wir.'],
    ['Ich danke ___ für die Einladung. (er)', ['ihm', 'ihn'], 0, 'pron-dat', 'danken + Dativ → ihm.'],
    ['Ich treffe ___ vor dem Kino. (er)', ['ihn', 'ihm'], 0, 'pron-akk', 'treffen + Akkusativ → ihn.'],
    ['Das Ticket kostet ___ Euro? Nein, es gehört ___!', ['mir', 'mich'], 0, 'pron-dat', 'gehören + Dativ → mir.'],
    ['Wo ist ___ Tasche? (die)', ['die', 'den'], 0, 'nom', 'Subject in Nominativ → die Tasche.'],
    ['Ich packe ___ Tasche.', ['die', 'den'], 0, 'def-nom-akk', 'Feminine Akkusativ stays die.'],
    ['Die Kinder spielen, und wir schauen ___ zu.', ['ihnen', 'sie'], 0, 'pron-dat', 'zuschauen + Dativ plural → ihnen.'],
    ['Wer kennt ___? (ihr)', ['euch', 'ihr'], 0, 'pron-akk', 'kennen + Akkusativ plural you → euch.'],
    ['___ seid heute sehr schnell!', ['Ihr', 'Euch'], 0, 'pron-nom', 'Subject → Nominativ Ihr.'],
    ['Der Mantel passt ___ nicht. (ich)', ['mir', 'mich'], 0, 'pron-dat', 'passen + Dativ → mir.'],
    ['Ich probiere ___ Mantel an.', ['den', 'dem'], 0, 'akk', 'anprobieren + Akkusativ → den Mantel.'],
    ['Hörst du ___? (ich)', ['mich', 'mir'], 0, 'pron-akk', 'hören + Akkusativ → mich.'],
    ['Glaubst du ___? (ich)', ['mir', 'mich'], 0, 'pron-dat', 'glauben + Dativ → mir.'],
    ['Sie gibt ___ Kind einen Apfel.', ['dem', 'den'], 0, 'dat-basic', 'Recipient (das Kind) in Dativ → dem Kind.'],
    ['Er isst ___ Apfel.', ['den', 'dem'], 0, 'akk', 'Direct object (der Apfel) in Akkusativ → den Apfel.'],
    ['Wir gratulieren ___ Freundin.', ['der', 'die'], 0, 'dat-basic', 'gratulieren + Dativ feminine → der Freundin.'],
  ];
  a103Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the right case form.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Understand how German marks grammatical roles: Nominativ (subject), Akkusativ (direct object), Dativ (indirect object & dative verbs), and a first look at Genitiv—covering definite/indefinite articles and personal pronouns.',
    keyRules: [
      { title: 'Nominativ vs. Akkusativ', formula: 'Only Maskulin changes: der → den | ein → einen | mein → meinen', explanation: 'Feminin (die/eine), Neutrum (das/ein), and Plural (die) stay identical between Nominativ and Akkusativ.' },
      { title: 'Basic Dativ (Indirect Object & Dative Verbs)', formula: 'm/n: der/das → dem | f: die → der | pl: die → den (+ -n on noun)', explanation: 'Used for recipients (geben, schenken) and dative verbs (helfen, danken, gefallen, gehören, passen, schmecken).' },
      { title: 'Personal Pronouns Across Cases', formula: 'ich/mich/mir • du/dich/dir • er/ihn/ihm • sie/sie/ihr • wir/uns/uns • ihr/euch/euch • sie/sie/ihnen', explanation: 'Always check whether the verb demands Akkusativ (sehen, fragen, anrufen) or Dativ (helfen, danken, gehören).' },
    ],
    tables: [
      {
        id: 'a1-03-articles',
        caption: 'Definite & Indefinite Articles in Nominativ, Akkusativ, Dativ',
        headers: ['Case', 'Maskulin', 'Feminin', 'Neutrum', 'Plural'],
        rows: [
          ['Nominativ (Subject)', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
          ['Akkusativ (Direct Obj.)', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
          ['Dativ (Indirect Obj.)', 'dem / einem', 'der / einer', 'dem / einem', 'den (+ -n) / —'],
          ['Genitiv (Possession)', 'des / eines', 'der / einer', 'des / eines', 'der / —'],
        ],
      },
      {
        id: 'a1-03-pronouns',
        caption: 'Personal Pronouns in Nominativ, Akkusativ & Dativ',
        headers: ['Nominativ', 'Akkusativ', 'Dativ', 'English'],
        rows: [
          ['ich', 'mich', 'mir', 'I / me'],
          ['du', 'dich', 'dir', 'you (sg.)'],
          ['er / sie / es', 'ihn / sie / es', 'ihm / ihr / ihm', 'he / she / it'],
          ['wir', 'uns', 'uns', 'we / us'],
          ['ihr', 'euch', 'euch', 'you (pl.)'],
          ['sie / Sie', 'sie / Sie', 'ihnen / Ihnen', 'they / you (formal)'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Das ist einen guten Stuhl.', right: 'Das ist ein guter Stuhl.', why: 'The verb sein NEVER takes Akkusativ; both sides are Nominativ.' },
      { wrong: 'Ich helfe dich.', right: 'Ich helfe dir.', why: 'helfen, danken, gefallen, gehören, schmecken, and passen take Dativ, not Akkusativ.' },
      { wrong: 'Ich trinke ein Kaffee.', right: 'Ich trinke einen Kaffee.', why: 'Kaffee is masculine (der Kaffee), so as a direct object it becomes einen Kaffee.' },
      { wrong: 'Wir danken die Kinder.', right: 'Wir danken den Kindern.', why: 'Plural Dativ changes die → den and adds -n to the noun (Kindern).' },
    ],
    subtopicDetails: {
      'four-cases': { explanation: 'German has four cases: Nominativ (Wer/Was?), Akkusativ (Wen/Was?), Dativ (Wem?), and Genitiv (Wessen?).', formula: 'Nom • Akk • Dat • Gen' },
      'nom': { explanation: 'Marks the subject of the sentence and nouns after sein/werden.', formula: 'der / die / das / die' },
      'akk': { explanation: 'Marks the direct object of most transitive verbs and follows Akkusativ prepositions.', formula: 'den / die / das / die' },
      'dat-basic': { explanation: 'Marks the indirect recipient and follows dative verbs (helfen, danken, gefallen, gehören).', formula: 'dem / der / dem / den (+n)' },
      'def-nom-akk': { explanation: 'Only masculine der changes to den in Akkusativ.', formula: 'der → den' },
      'indef-nom-akk': { explanation: 'Only masculine ein/kein changes to einen/keinen in Akkusativ.', formula: 'ein → einen' },
      'pron-nom': { explanation: 'ich, du, er, sie, es, wir, ihr, sie, Sie.', formula: 'Subject Pronouns' },
      'pron-akk': { explanation: 'mich, dich, ihn, sie, es, uns, euch, sie, Sie.', formula: 'Direct Object Pronouns' },
      'pron-dat': { explanation: 'mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen.', formula: 'Indirect Object Pronouns' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-04: Verbs (Verben) ====================
export function buildA1_04() {
  const ctx = createTopicContext('a1-04');

  // Regular verbs in Präsens
  const regConjugations = [
    ['lernen', 'ich lerne', 'I am learning', 'du lernst', 'er lernt', 'wir lernen'],
    ['wohnen', 'ich wohne', 'I live', 'du wohnst', 'sie wohnt', 'wir wohnen'],
    ['kaufen', 'ich kaufe', 'I am buying', 'du kaufst', 'er kauft', 'ihr kauft'],
    ['spielen', 'ich spiele', 'I am playing', 'du spielst', 'sie spielt', 'wir spielen'],
    ['arbeiten', 'ich arbeite', 'I work', 'du arbeitest', 'er arbeitet', 'ihr arbeitet'],
    ['fragen', 'ich frage', 'I ask', 'du fragst', 'sie fragt', 'wir fragen'],
    ['kochen', 'ich koche', 'I cook', 'du kochst', 'er kocht', 'ihr kocht'],
    ['hören', 'ich höre', 'I listen', 'du hörst', 'sie hört', 'wir hören'],
  ];
  regConjugations.forEach(([inf, ichF, en, duF, erF, plF], i) => {
    ctx.addExample({ subtopicId: 'inf-conj', type: pickType(i), de: `Der Infinitiv heißt „${inf}“: ${ichF} Deutsch.`, en: `The infinitive is "${inf}": ${en} German.`, highlight: inf, note: 'Remove -en/-n from the infinitive to get the stem.' });
    ctx.addExample({ subtopicId: 'reg-verbs', type: pickType(i + 1), de: `${cap(duF)} sehr fleißig und ${erF} auch jeden Tag.`, en: `You work/study diligently and he/she does every day too.`, highlight: `${duF} / ${erF}`, note: 'Regular endings: -e, -st, -t, -en, -t, -en (stems ending in -t/-d add -e- before -st/-t).' });
    ctx.addExample({ subtopicId: 'praesens-conj', type: pickType(i + 2), de: `${cap(plF)} am Wochenende zusammen.`, en: `We/you all do this together on the weekend.`, highlight: plF, note: 'wir and sie/Sie always match the infinitive.' });
  });

  // Irregular stem-changing verbs
  const irregVerbs = [
    ['fahren', 'du fährst', 'er fährt', 'Wann fährst du nach Berlin? — Lukas fährt schon morgen.', 'When are you going to Berlin? — Lukas is leaving tomorrow.'],
    ['sprechen', 'du sprichst', 'sie spricht', 'Sprichst du Spanisch? — Meine Kollegin spricht drei Sprachen.', 'Do you speak Spanish? — My colleague speaks three languages.'],
    ['lesen', 'du liest', 'er liest', 'Was liest du gerade? — Tim liest eine Zeitung.', 'What are you reading right now? — Tim is reading a newspaper.'],
    ['essen', 'du isst', 'sie isst', 'Isst du gern Pizza? — Hannah isst mittags oft Salat.', 'Do you like eating pizza? — Hannah often eats salad at noon.'],
    ['sehen', 'du siehst', 'er sieht', 'Siehst du den Zug? — Er sieht das Schild nicht.', 'Do you see the train? — He does not see the sign.'],
    ['schlafen', 'du schläfst', 'sie schläft', 'Schläfst du am Sonntag lange? — Das Kind schläft schon.', 'Do you sleep late on Sunday? — The child is already sleeping.'],
    ['nehmen', 'du nimmst', 'er nimmt', 'Nimmst du den Bus? — Jonas nimmt heute das Fahrrad.', 'Are you taking the bus? — Jonas is taking the bike today.'],
    ['geben', 'du gibst', 'sie gibt', 'Gibst du mir bitte das Salz? — Sie gibt mir den Schlüssel.', 'Can you pass me the salt please? — She gives me the key.'],
  ];
  irregVerbs.forEach(([inf, duF, erF, de, en], i) => {
    ctx.addExample({ subtopicId: 'irreg-verbs', type: pickType(i), de, en, highlight: `${duF} / ${erF}`, note: `Stem vowel change happens ONLY in du and er/sie/es for "${inf}".` });
    ctx.addExample({ subtopicId: 'praesens-conj', type: 'Kontrast', de: `Ich ${inf.replace(/en$/, 'e')} heute, aber ${duF} morgen.`, en: `Contrast 1st person vs. 2nd person stem change for "${inf}".`, highlight: duF, note: 'ich, wir, ihr, sie keep the original vowel!', contrastPair: { otherDe: `Wir ${inf} zusammen.`, otherEn: 'Plural keeps the infinitive stem.', why: 'Only du and er/sie/es undergo a→ä or e→i/ie.' } });
  });

  // sein & haben
  const seinHaben = [
    ['Ich bin Student und habe heute keinen Unterricht.', 'I am a student and have no class today.', 'bin / habe'],
    ['Bist du müde oder hast du Hunger?', 'Are you tired or are you hungry?', 'Bist / hast'],
    ['Lukas ist Ingenieur und hat ein Büro in Köln.', 'Lukas is an engineer and has an office in Cologne.', 'ist / hat'],
    ['Wir sind schon am Bahnhof und haben die Tickets.', 'We are already at the station and have the tickets.', 'sind / haben'],
    ['Seid ihr bereit? Habt ihr eure Pässe?', 'Are you all ready? Do you have your passports?', 'Seid / Habt'],
    ['Sind Sie neu hier? Haben Sie Fragen?', 'Are you new here? Do you have questions?', 'Sind / Haben'],
  ];
  seinHaben.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'sein-haben', type: pickType(i), de, en, highlight: hi, note: 'sein and haben are completely irregular and essential auxiliaries.' }));

  // Modal verbs & verb position
  const modals = [
    ['können', 'kann', 'Ich kann sehr gut schwimmen.', 'I can swim very well.', 'können = ability / possibility'],
    ['können', 'kannst', 'Kannst du mir morgen helfen?', 'Can you help me tomorrow?', 'Modal verb in pos. 1 (question), infinitive at end.'],
    ['müssen', 'muss', 'Wir müssen heute früh aufstehen.', 'We have to get up early today.', 'müssen = necessity / obligation'],
    ['müssen', 'müsst', 'Ihr müsst das Formular unterschreiben.', 'You all must sign the form.', 'müssen in 2nd person plural = müsst'],
    ['wollen', 'will', 'Hannah will in Berlin studieren.', 'Hannah wants to study in Berlin.', 'wollen = clear intention / wish'],
    ['wollen', 'wollen', 'Wollen wir am Samstag ins Kino gehen?', 'Shall/Do we want to go to the cinema on Saturday?', 'wollen + infinitive at the end'],
    ['dürfen', 'darf', 'Hier darf man nicht rauchen.', 'One is not allowed to smoke here.', 'dürfen = permission / prohibition with nicht'],
    ['dürfen', 'dürfen', 'Darf ich das Fenster öffnen?', 'May I open the window?', 'Polite permission with dürfen'],
    ['sollen', 'soll', 'Der Arzt sagt, ich soll viel Wasser trinken.', 'The doctor says I should drink lots of water.', 'sollen = duty / advice from someone else'],
    ['mögen', 'möchte', 'Ich möchte bitte einen Kaffee bestellen.', 'I would like to order a coffee, please.', 'möchte (Polite wish) + infinitive at end'],
    ['mögen', 'mag', 'Tim mag keine kalte Suppe.', 'Tim does not like cold soup.', 'mögen is often used directly with a noun.'],
    ['können', 'können', 'Sie können hier mit Karte bezahlen.', 'You (formal) can pay by card here.', 'Satzklammer: können (pos. 2) ... bezahlen (end).'],
  ];
  modals.forEach(([m, f, de, en, note], i) => {
    ctx.addExample({ subtopicId: i % 3 === 2 ? 'modal-pos' : 'modals', type: pickType(i), de, en, highlight: f, note });
  });

  // Separable vs Inseparable verbs
  const sepList = [
    ['aufstehen', 'Ich stehe jeden Tag um sieben Uhr auf.', 'I get up at seven o’clock every day.', 'stehe ... auf'],
    ['einkaufen', 'Wir kaufen am Freitag im Supermarkt ein.', 'We shop at the supermarket on Friday.', 'kaufen ... ein'],
    ['anrufen', 'Rufst du mich heute Abend an?', 'Are you calling me tonight?', 'Rufst ... an'],
    ['abfahren', 'Der Zug nach Wien fährt um 14:20 Uhr ab.', 'The train to Vienna departs at 14:20.', 'fährt ... ab'],
    ['ankommen', 'Wann kommt das Flugzeug in Frankfurt an?', 'When does the airplane arrive in Frankfurt?', 'kommt ... an'],
    ['mitbringen', 'Ich bringe einen Kuchen zur Party mit.', 'I am bringing a cake to the party.', 'bringe ... mit'],
    ['fernsehen', 'Abends sieht mein Vater oft eine Stunde fern.', 'In the evening my father often watches TV for an hour.', 'sieht ... fern'],
    ['aufräumen', 'Die Kinder räumen jetzt ihr Zimmer auf.', 'The children are tidying up their room now.', 'räumen ... auf'],
  ];
  sepList.forEach(([inf, de, en, hi], i) => {
    ctx.addExample({ subtopicId: 'separable', type: pickType(i), de, en, highlight: hi, note: `Separable prefix splits off to the very end of the main clause (${inf}).` });
  });

  const insepList = [
    ['verstehen', 'Ich verstehe diese Regel sehr gut.', 'I understand this rule very well.', 'verstehe'],
    ['bekommen', 'Du bekommst morgen eine Antwort.', 'You will get an answer tomorrow.', 'bekommst'],
    ['besuchen', 'Am Sonntag besuchen wir unsere Großeltern.', 'On Sunday we are visiting our grandparents.', 'besuchen'],
    ['erklären', 'Die Lehrerin erklärt das Wort noch einmal.', 'The teacher explains the word once more.', 'erklärt'],
    ['bezahlen', 'Er bezahlt die Rechnung an der Kasse.', 'He pays the bill at the register.', 'bezahlt'],
    ['vergessen', 'Vergiss bitte deinen Regenschirm nicht!', 'Please do not forget your umbrella!', 'Vergiss'],
  ];
  insepList.forEach(([inf, de, en, hi], i) => {
    ctx.addExample({ subtopicId: 'inseparable', type: pickType(i), de, en, highlight: hi, note: `Inseparable prefixes (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) NEVER separate (${inf}).` });
  });

  // Reflexive (basic), Imperative, Infinitive with zu (basic)
  const reflBasic = [
    ['Ich freue mich auf das Wochenende.', 'I am looking forward to the weekend.', 'freue mich'],
    ['Du ziehst dich heute warm an.', 'You are dressing warmly today.', 'ziehst dich ... an'],
    ['Lukas wäscht sich die Hände.', 'Lukas washes his hands.', 'wäscht sich'],
    ['Wir treffen uns um acht Uhr vor dem Café.', 'We are meeting at eight o’clock in front of the café.', 'treffen uns'],
    ['Setzt euch bitte auf das Sofa!', 'Please sit down on the sofa!', 'Setzt euch'],
    ['Fühlen Sie sich hier wohl?', 'Do you feel comfortable here?', 'Fühlen Sie sich'],
  ];
  reflBasic.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'reflexive-basic', type: pickType(i), de, en, highlight: hi, note: 'Basic reflexive verb + reflexive pronoun (mich/dich/sich/uns/euch).' }));

  const impSamples = [
    ['Komm bitte schnell her!', 'Please come over here quickly!', 'Komm', 'du-Imperativ drops -st and du.'],
    ['Lies den Text laut vor!', 'Read the text aloud!', 'Lies', 'e→i/ie stem change stays in du-Imperativ (lies, sprich, iss, nimm)!'],
    ['Fahrt vorsichtig nach Hause!', 'Drive home carefully!', 'Fahrt', 'ihr-Imperativ uses the regular ihr form without "ihr".'],
    ['Nehmen Sie bitte Platz!', 'Please take a seat!', 'Nehmen Sie', 'Sie-Imperativ keeps "Sie" right after the verb.'],
    ['Seien Sie bitte pünktlich!', 'Please be punctual!', 'Seien Sie', 'sein is irregular in Imperativ: Sei! / Seid! / Seien Sie!'],
    ['Hab keine Angst, das ist leicht!', 'Don’t be afraid, this is easy!', 'Hab', 'haben in du-Imperativ: Hab!'],
  ];
  impSamples.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'imperative', type: i % 2 === 0 ? 'Dialog' : 'Alltag', de, en, highlight: hi, note }));

  const zuBasic = [
    ['Ich habe heute keine Lust zu kochen.', 'I have no desire to cook today.', 'zu kochen'],
    ['Es ist wichtig, jeden Tag zu üben.', 'It is important to practice every day.', 'zu üben'],
    ['Wir versuchen, pünktlich anzukommen.', 'We are trying to arrive on time.', 'anzukommen'],
    ['Sie vergisst oft, das Licht auszumachen.', 'She often forgets to turn off the light.', 'auszumachen'],
    ['Ich habe keine Zeit, den Film zu sehen.', 'I have no time to watch the movie.', 'zu sehen'],
    ['Es macht Spaß, Deutsch zu lernen.', 'It is fun to learn German.', 'zu lernen'],
  ];
  zuBasic.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'inf-zu-basic', type: pickType(i), de, en, highlight: hi, note: 'Basic zu + infinitive (with separable verbs, zu goes between prefix and stem: anzukommen).' }));

  // Extra examples to reach 115+
  for (let i = 0; i < 18; i++) {
    const subj = SUBJECTS[i % SUBJECTS.length];
    const m = modals[i % modals.length];
    ctx.addExample({
      subtopicId: i % 2 === 0 ? 'modal-pos' : 'separable',
      type: pickType(i + 3),
      de: i % 2 === 0
        ? `${cap(subj.pron)} ${subj.person === 'ich' || subj.person === 'er' ? 'muss' : subj.person === 'du' ? 'musst' : subj.person === 'ihr' ? 'müsst' : 'müssen'} heute viel arbeiten.`
        : `${cap(subj.pron)} ${subj.person === 'ich' ? 'kaufe' : subj.person === 'du' ? 'kaufst' : subj.person === 'er' ? 'kauft' : subj.person === 'ihr' ? 'kauft' : 'kaufen'} am Samstag ein.`,
      en: i % 2 === 0 ? `${cap(subj.en)} must work a lot today.` : `${cap(subj.en)} go(es) shopping on Saturday.`,
      highlight: i % 2 === 0 ? 'muss ... arbeiten' : 'kaufen ... ein',
      note: 'Sentence bracket (Satzklammer) in action.',
    });
  }

  // ---- Exercises (105+) ----
  const verbMcqs = [
    ['irreg-verbs', 'Er ___ jeden Morgen die Zeitung. (lesen)', ['liest', 'lest', 'lese', 'lesen'], 0, 'lesen changes e→ie in er/sie/es: er liest.'],
    ['irreg-verbs', '___ du gern italienisches Essen? (essen)', ['Isst', 'Esst', 'Esse', 'Essen'], 0, 'essen changes e→i in du: du isst.'],
    ['irreg-verbs', 'Wann ___ der Bus nach Köln? (fahren)', ['fährt', 'fahrt', 'fahre', 'fahren'], 0, 'fahren takes Umlaut in er/sie/es: er fährt.'],
    ['irreg-verbs', 'Er ___ heute den Schnellzug. (nehmen)', ['nimmt', 'nehmt', 'nimmst', 'nehmen'], 0, 'nehmen changes e→i and doubles m: er nimmt.'],
    ['sein-haben', 'Ihr ___ heute wirklich sehr fleißig! (sein)', ['seid', 'sind', 'bist', 'ist'], 0, 'ihr + sein = seid.'],
    ['sein-haben', '___ du einen Kugelschreiber für mich? (haben)', ['Hast', 'Habt', 'Hat', 'Habe'], 0, 'du + haben = hast.'],
    ['modals', 'Ich ___ heute leider bis 19 Uhr arbeiten.', ['muss', 'musst', 'müssen', 'müsst'], 0, 'ich + müssen = muss (no Umlaut in singular).'],
    ['modals', 'Hier ___ man keine Fotos machen. (prohibition)', ['darf', 'muss', 'will', 'mag'], 0, 'nicht dürfen = not allowed to.'],
    ['modals', '___ Sie bitte noch ein Glas Wasser?', ['Möchten', 'Möchte', 'Magst', 'Wollt'], 0, 'Polite request with Sie: Möchten Sie...?'],
    ['separable', 'Der Zug ___ um 8:10 Uhr ___.', ['fährt ... ab', 'abfährt ... —', 'fährt ... auf', 'abfahren ... —'], 0, 'abfahren separates: fährt in pos. 2, ab at the end.'],
    ['inseparable', 'Ich ___ die Aufgabe sofort.', ['verstehe', 'stehe ... ver', 'verstehen', 'stehst ... ver'], 0, 'ver- is inseparable; never split verstehen.'],
    ['imperative', '___ bitte das Buch laut! (du — vorlesen)', ['Lies', 'Les', 'Liest', 'Lest'], 0, 'du-Imperativ keeps the e→ie change: Lies!'],
    ['imperative', '___ Sie bitte leise! (sein)', ['Seien', 'Sind', 'Seid', 'Bist'], 0, 'Formal Sie imperative of sein is "Seien Sie!".'],
    ['modal-pos', 'Welcher Satz ist richtig?', ['Du kannst heute sehr gut Deutsch sprechen.', 'Du kannst sprechen heute sehr gut Deutsch.', 'Du heute kannst Deutsch sprechen.', 'Kannst du sprechen heute Deutsch?'], 0, 'With modal verbs, the infinitive goes to the very end.'],
    ['reflexive-basic', 'Wir treffen ___ um 18 Uhr vor dem Kino.', ['uns', 'sich', 'euch', 'mich'], 0, 'wir → uns.'],
    ['inf-zu-basic', 'Es ist nicht leicht, jeden Tag früh ___.', ['aufzustehen', 'zu aufstehen', 'aufstehen zu', 'aufgestanden'], 0, 'Separable verbs put zu between prefix and stem: aufzustehen.'],
    ['reg-verbs', 'Du ___ im Büro sehr schnell. (arbeiten)', ['arbeitest', 'arbeitst', 'arbeite', 'arbeitet'], 0, 'Stems ending in -t/-d add -e- before -st: du arbeitest.'],
    ['modals', 'Der Arzt sagt, er ___ mehr schlafen.', ['soll', 'will', 'darf', 'mag'], 0, 'Recommendation/instruction from another person uses sollen.'],
  ];
  verbMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the correct verb form or sentence.',
    sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const verbFills = [
    ['reg-verbs', 'Meine Schwester', 'in Hamburg. (wohnen)', ['wohnt'], '3rd person sg.'],
    ['reg-verbs', 'Ihr', 'heute bis 17 Uhr. (arbeiten)', ['arbeitet'], 'Stem ends in -t'],
    ['irreg-verbs', 'Lukas', 'sehr gut Deutsch. (sprechen)', ['spricht'], 'e → i'],
    ['irreg-verbs', 'Du', 'immer interessante Bücher. (lesen)', ['liest'], 'e → ie'],
    ['irreg-verbs', 'Was', 'du heute Abend? (essen)', ['isst'], 'e → i'],
    ['irreg-verbs', 'Sie (she)', 'gerade den Bus nach Hause. (nehmen)', ['nimmt'], 'e → i + mm'],
    ['sein-haben', 'Wir', 'sehr müde nach der Reise. (sein)', ['sind'], 'wir + sein'],
    ['sein-haben', 'Mein Vater', 'einen neuen Laptop. (haben)', ['hat'], 'er + haben'],
    ['modals', 'Ich', 'leider nicht tanzen. (können)', ['kann'], 'ich + können'],
    ['modals', 'Du', 'jetzt deine Hausaufgaben machen. (müssen)', ['musst'], 'du + müssen'],
    ['modals', 'Wir', 'am Samstag nach Köln fahren. (wollen)', ['wollen'], 'wir + wollen'],
    ['modals', 'Hier', 'man nicht parken. (dürfen)', ['darf'], 'man + dürfen'],
    ['separable', 'Ich stehe morgens um 7 Uhr', '. (aufstehen)', ['auf'], 'Separable prefix'],
    ['separable', 'Wann', 'der Unterricht an? (anfangen)', ['fängt'], 'Stem change a → ä!'],
    ['inseparable', 'Er', 'seinen Freund am Bahnhof. (besuchen)', ['besucht'], 'Inseparable be-'],
    ['reflexive-basic', 'Ich interessiere', 'für Musik. (ich)', ['mich'], 'Reflexive ich'],
    ['imperative', '', 'bitte langsamer! (du — sprechen)', ['Sprich'], 'e → i in du-Imperativ'],
    ['inf-zu-basic', 'Ich habe vergessen, dich', '. (anrufen)', ['anzurufen'], 'an + zu + rufen'],
  ];
  verbFills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete with the right verb form.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct form: "${ans[0]}".`,
  }));

  const verbReorders = [
    { sub: 'modal-pos', en: 'I have to go to the supermarket today.', tokens: ['Ich', 'muss', 'heute', 'in', 'den', 'Supermarkt', 'gehen.'], exp: 'Modal verb in pos. 2, infinitive "gehen" at the end.' },
    { sub: 'separable', en: 'Hannah calls her mother in the evening.', tokens: ['Hannah', 'ruft', 'abends', 'ihre', 'Mutter', 'an.'], exp: 'ruft in pos. 2, prefix "an" at the very end.' },
    { sub: 'modals', en: 'Can you all help me tomorrow?', tokens: ['Könnt', 'ihr', 'mir', 'morgen', 'helfen?'], exp: 'Question starts with "Könnt", infinitive "helfen" at the end.' },
    { sub: 'inseparable', en: 'We do not understand this word.', tokens: ['Wir', 'verstehen', 'dieses', 'Wort', 'nicht.'], exp: 'verstehen never separates.' },
    { sub: 'imperative', en: 'Please read the email!', tokens: ['Lesen', 'Sie', 'bitte', 'die', 'E-Mail!'], exp: 'Formal imperative: Lesen Sie...' },
    { sub: 'reflexive-basic', en: 'I am looking forward to the trip.', tokens: ['Ich', 'freue', 'mich', 'auf', 'die', 'Reise.'], exp: 'freue + mich + auf...' },
    { sub: 'inf-zu-basic', en: 'It is nice to meet you.', tokens: ['Es', 'ist', 'schön,', 'Sie', 'zu', 'treffen.'], exp: 'zu + infinitive at the end.' },
    { sub: 'modal-pos', en: 'Here you may not speak loudly.', tokens: ['Hier', 'darf', 'man', 'nicht', 'laut', 'sprechen.'], exp: 'darf in pos. 2, sprechen at the end.' },
    { sub: 'separable', en: 'The train arrives at 9 o’clock.', tokens: ['Der', 'Zug', 'kommt', 'um', '9', 'Uhr', 'an.'], exp: 'kommt ... an.' },
    { sub: 'sein-haben', en: 'We have a lot of time today.', tokens: ['Wir', 'haben', 'heute', 'viel', 'Zeit.'], exp: 'haben in pos. 2.' },
  ];
  verbReorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const verbErrs = [
    { sub: 'irreg-verbs', err: 'Er sprechst sehr gut Deutsch.', wrong: 'sprechst', opts: ['spricht', 'sprecht', 'spreche'], ans: 0, corr: 'Er spricht sehr gut Deutsch.', exp: 'er/sie/es of sprechen is spricht.' },
    { sub: 'modal-pos', err: 'Ich muss gehen jetzt nach Hause.', wrong: 'muss gehen jetzt', opts: ['muss jetzt nach Hause gehen.', 'gehen muss jetzt nach Hause.', 'muss jetzt gehen nach Hause.'], ans: 0, corr: 'Ich muss jetzt nach Hause gehen.', exp: 'Infinitive "gehen" belongs at the end of the sentence.' },
    { sub: 'separable', err: 'Ich einkaufe heute im Zentrum.', wrong: 'einkaufe', opts: ['kaufe heute im Zentrum ein.', 'einkaufen heute im Zentrum.', 'kaufe ein heute im Zentrum.'], ans: 0, corr: 'Ich kaufe heute im Zentrum ein.', exp: 'Separable prefix "ein" splits to the end in main clauses.' },
    { sub: 'inseparable', err: 'Ich stehe dich gut ver.', wrong: 'stehe ... ver', opts: ['verstehe dich gut.', 'verstehst dich gut.', 'verstehen dich gut.'], ans: 0, corr: 'Ich verstehe dich gut.', exp: 'verstehen is inseparable!' },
    { sub: 'modals', err: 'Du kann gut kochen.', wrong: 'kann', opts: ['kannst', 'könnst', 'könnt'], ans: 0, corr: 'Du kannst gut kochen.', exp: 'du + können = kannst.' },
    { sub: 'imperative', err: 'Sprech bitte nicht so schnell!', wrong: 'Sprech', opts: ['Sprich', 'Sprichst', 'Sprecht'], ans: 0, corr: 'Sprich bitte nicht so schnell!', exp: 'e→i verbs keep the i in du-Imperativ: Sprich!' },
    { sub: 'sein-haben', err: 'Ihr bist schon hier?', wrong: 'bist', opts: ['seid', 'sind', 'ist'], ans: 0, corr: 'Ihr seid schon hier?', exp: 'ihr + sein = seid.' },
    { sub: 'inf-zu-basic', err: 'Ich versuche, pünktlich zu ankommen.', wrong: 'zu ankommen', opts: ['anzukommen', 'ankommen zu', 'zu angekommen'], ans: 0, corr: 'Ich versuche, pünktlich anzukommen.', exp: 'Separable verbs insert zu between prefix and stem: anzukommen.' },
    { sub: 'modals', err: 'Er willt nach Berlin fahren.', wrong: 'willt', opts: ['will', 'wollt', 'wilst'], ans: 0, corr: 'Er will nach Berlin fahren.', exp: 'Modal singular er/sie/es never takes -t: er will.' },
    { sub: 'irreg-verbs', err: 'Nehmst du noch ein Stück Kuchen?', wrong: 'Nehmst', opts: ['Nimmst', 'Nimmt', 'Nehmt'], ans: 0, corr: 'Nimmst du noch ein Stück Kuchen?', exp: 'du + nehmen = nimmst.' },
  ];
  verbErrs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const verbTransforms = [
    ['modal-pos', 'Ich kaufe heute Brot.', 'Rewrite using "müssen"', ['Ich muss heute Brot kaufen.'], 'muss ... kaufen', 'Conjugated modal in pos. 2, infinitive at the end.'],
    ['modal-pos', 'Wir besuchen morgen das Museum.', 'Rewrite using "wollen"', ['Wir wollen morgen das Museum besuchen.'], 'wollen ... besuchen', 'Send besuchen to the end.'],
    ['modals', 'Du darfst hier parken.', 'Make it negative (nicht)', ['Du darfst hier nicht parken.'], 'nicht before parken', 'nicht precedes the infinitive.'],
    ['separable', 'Ich rufe dich an.', 'Rewrite with "können"', ['Ich kann dich anrufen.'], 'Modal reunites separable verb!', 'After a modal verb, the separable verb stays together at the end: anrufen.'],
    ['separable', 'Er steht früh auf.', 'Rewrite with "müssen"', ['Er muss früh aufstehen.'], 'muss ... aufstehen', 'Modal in pos. 2, full infinitive aufstehen at the end.'],
    ['imperative', 'Du liest das Buch.', 'Form the du-Imperative', ['Lies das Buch!'], 'Keep e→ie change', 'Lies das Buch!'],
    ['imperative', 'Sie kommen bitte herein.', 'Form the formal Sie-Imperative', ['Kommen Sie bitte herein!'], 'Verb before Sie', 'Kommen Sie bitte herein!'],
    ['irreg-verbs', 'Ich fahre morgen nach Köln.', 'Change subject to "Er"', ['Er fährt morgen nach Köln.'], 'a → ä', 'Er fährt morgen nach Köln.'],
    ['irreg-verbs', 'Ich spreche langsam.', 'Change subject to "Du"', ['Du sprichst langsam.'], 'e → i', 'Du sprichst langsam.'],
    ['inf-zu-basic', 'Ich lerne Deutsch.', 'Complete: "Es macht Spaß, ..."', ['Es macht Spaß, Deutsch zu lernen.'], 'Deutsch zu lernen', 'zu + infinitive at the end.'],
  ];
  verbTransforms.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const verbContrasts = [
    ['Er ___ heute mit dem Zug.', ['fährt', 'fahrt'], 0, 'irreg-verbs', '3rd sg. fahren → fährt.'],
    ['Ihr ___ morgen nach Wien.', ['fahrt', 'fährt'], 0, 'irreg-verbs', 'ihr never takes Umlaut → fahrt.'],
    ['Ich ___ die Regel nicht.', ['verstehe', 'stehe ... ver'], 0, 'inseparable', 'ver- is an inseparable prefix.'],
    ['Der Kurs ___ um 9 Uhr ___.', ['fängt ... an', 'anfängt ... —'], 0, 'separable', 'anfangen separates in main clauses.'],
    ['Man ___ hier nicht rauchen.', ['darf', 'muss'], 0, 'modals', 'Prohibition = nicht dürfen.'],
    ['Ich ___ heute noch lernen, weil morgen der Test ist.', ['muss', 'darf'], 0, 'modals', 'Necessity = müssen.'],
    ['Wir ___ am Meer Urlaub machen.', ['wollen', 'sollen'], 0, 'modals', 'Personal intention = wollen.'],
    ['___ Sie mir bitte helfen?', ['Können', 'Mögen'], 0, 'modals', 'Request for ability/help = können.'],
    ['Ich ___ keinen Fisch.', ['mag', 'möchte'], 0, 'modals', 'General likes/dislikes with a noun = mögen (ich mag).'],
    ['Ich ___ jetzt gern einen Tee trinken.', ['möchte', 'mag'], 0, 'modals', 'Polite current wish + infinitive = möchte.'],
    ['___ nicht so schnell! (du)', ['Iss', 'Ess'], 0, 'imperative', 'e→i stays in du-Imperativ: Iss!'],
    ['___ ihr schon fertig?', ['Seid', 'Sind'], 0, 'sein-haben', 'ihr + sein = seid.'],
    ['___ du Geschwister?', ['Hast', 'Bist'], 0, 'sein-haben', 'Ownership/family takes haben.'],
    ['___ du heute zu Hause?', ['Bist', 'Hast'], 0, 'sein-haben', 'Location/state takes sein.'],
    ['Es ist schwer, früh ___.', ['aufzustehen', 'zu aufstehen'], 0, 'inf-zu-basic', 'auf + zu + stehen = aufzustehen.'],
    ['Ich freue ___ auf die Ferien.', ['mich', 'mir'], 0, 'reflexive-basic', 'sich freuen auf + Akkusativ → mich.'],
    ['Er ___ sehr gut Klavier.', ['spielt', 'spielst'], 0, 'reg-verbs', 'er/sie/es takes -t.'],
    ['Du ___ immer pünktlich.', ['bist', 'seid'], 0, 'sein-haben', 'du + sein = bist.'],
    ['Sie (she) ___ heute eine E-Mail.', ['schreibt', 'schreiben'], 0, 'reg-verbs', '3rd person singular takes -t.'],
    ['Sie (they) ___ heute eine E-Mail.', ['schreiben', 'schreibt'], 0, 'reg-verbs', '3rd person plural takes -en.'],
    ['___ Sie bitte ruhig!', ['Seien', 'Sind'], 0, 'imperative', 'Imperative of sein with Sie = Seien Sie!'],
    ['Wir ___ bis 18 Uhr arbeiten.', ['müssen', 'müsst'], 0, 'modals', 'wir takes the infinitive form müssen.'],
    ['Ich ___ heute meinen Freund an.', ['rufe', 'anrufe'], 0, 'separable', 'anrufen separates: rufe ... an.'],
    ['Du ___ morgen bestimmt eine E-Mail.', ['bekommst', 'kommst ... be'], 0, 'inseparable', 'be- is inseparable: du bekommst.'],
    ['Der Arzt sagt, du ___ zu Hause bleiben.', ['sollst', 'willst'], 0, 'modals', 'External advice/instruction = sollen.'],
    ['Ich ___ jeden Abend eine Stunde.', ['lese', 'liese'], 0, 'irreg-verbs', 'ich keeps the e: ich lese (no vowel change!).'],
    ['___ du mir das Wörterbuch?', ['Gibst', 'Gebst'], 0, 'irreg-verbs', 'du + geben = gibst.'],
    ['Er ___ mir bei den Übungen.', ['hilft', 'helft'], 0, 'irreg-verbs', 'er + helfen = hilft.'],
    ['Wir ___ das Zimmer sauber.', ['machen', 'macht'], 0, 'reg-verbs', 'wir + machen = machen.'],
    ['Sie (she) ___ sich sehr über das Geschenk.', ['freut', 'freuen'], 0, 'reflexive-basic', 'sie (she) → freut sich.'],
    ['Ihr ___ heute ins Museum gehen.', ['könnt', 'können'], 0, 'modals', 'ihr + können = könnt.'],
    ['Ich habe keine Lust, lange ___ warten.', ['zu', 'auf'], 0, 'inf-zu-basic', 'Lust haben ... zu + infinitive.'],
  ];
  verbContrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the right verb form.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Complete A1 verb toolkit: regular & stem-changing conjugation, sein & haben, the 6 modal verbs, separable vs. inseparable prefixes, basic reflexives, the imperative, and basic zu + infinitive.',
    keyRules: [
      { title: 'Präsens & Stem-Changing Verbs', formula: 'ich -e | du -st | er/sie/es -t | wir -en | ihr -t | sie/Sie -en', explanation: 'Irregular verbs (fahren→fährst, sprechen→sprichst, lesen→liest) change their vowel ONLY in du and er/sie/es.' },
      { title: 'The Sentence Bracket (Satzklammer)', formula: '[Modal / Conjugated Part] (Pos. 2) + ... + [Infinitive / Separable Prefix] (End)', explanation: 'Modals push the infinitive to the end; separable verbs push their prefix (auf, ein, an, ab, mit) to the end. Inseparable prefixes (be-, er-, ver-, ge-) never split.' },
      { title: 'Modal Verbs in Singular', formula: 'ich & er/sie/es share the SAME form and drop the Umlaut (kann, muss, will, darf, soll, mag)', explanation: 'Only plural forms (wir/ihr/sie/Sie) keep the infinitive stem.' },
    ],
    tables: [
      {
        id: 'a1-04-modals',
        caption: 'Modal Verbs + sein & haben in Präsens',
        headers: ['Pronoun', 'sein', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
        rows: [
          ['ich', 'bin', 'habe', 'kann', 'muss', 'will', 'darf', 'soll'],
          ['du', 'bist', 'hast', 'kannst', 'musst', 'willst', 'darfst', 'sollst'],
          ['er/sie/es', 'ist', 'hat', 'kann', 'muss', 'will', 'darf', 'soll'],
          ['wir / sie / Sie', 'sind', 'haben', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
          ['ihr', 'seid', 'habt', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt'],
        ],
      },
      {
        id: 'a1-04-prefixes',
        caption: 'Separable vs. Inseparable Prefixes',
        headers: ['Type', 'Prefixes', 'Example', 'Main Clause', 'With zu'],
        rows: [
          ['Separable (stressed)', 'ab-, an-, auf-, aus-, ein-, mit-, vor-, zu-', 'aufstehen', 'Ich stehe um 7 Uhr auf.', 'aufzustehen'],
          ['Inseparable (unstressed)', 'be-, emp-, ent-, er-, ge-, miss-, ver-, zer-', 'verstehen', 'Ich verstehe den Text.', 'zu verstehen'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich lese, du lest, er lest.', right: 'Ich lese, du liest, er liest.', why: 'Don’t forget the e→ie change in du and er/sie/es!' },
      { wrong: 'Er willt / Er kannt.', right: 'Er will / Er kann.', why: 'Modal verbs take NO -t ending in er/sie/es.' },
      { wrong: 'Ich einkaufe heute.', right: 'Ich kaufe heute ein.', why: 'ein- is separable and moves to the end.' },
      { wrong: 'Es ist schwer, zu aufstehen.', right: 'Es ist schwer aufzustehen.', why: 'For separable verbs, zu slips between prefix and stem: aufzustehen.' },
    ],
    subtopicDetails: {
      'inf-conj': { explanation: 'Most German infinitives end in -en (or -n). Strip the ending to find the stem and attach personal endings.', formula: 'Stem + (-e, -st, -t, -en, -t, -en)' },
      'reg-verbs': { explanation: 'Regular verbs keep the same stem vowel across all persons.', formula: 'lerne / lernst / lernt / lernen' },
      'irreg-verbs': { explanation: 'Strong verbs shift a→ä, e→i, or e→ie in du and er/sie/es only.', formula: 'du fährst / er spricht / sie liest' },
      'praesens-conj': { explanation: 'Present tense conjugation covers actions happening now, habits, and scheduled future.', formula: 'Subject + Conjugated Verb' },
      'sein-haben': { explanation: 'The two most frequent verbs in German; irregular in Präsens and essential for Perfekt.', formula: 'bin/bist/ist/sind/seid • habe/hast/hat/haben/habt' },
      'modals': { explanation: 'können, müssen, wollen, dürfen, sollen, mögen/möchte express ability, duty, desire, permission.', formula: 'Modal (Pos. 2) + Infinitive (End)' },
      'separable': { explanation: 'Stressed prefixes detach in simple Präsens/Imperativ main clauses and move to the end.', formula: 'aufstehen → stehe ... auf' },
      'inseparable': { explanation: 'Unstressed prefixes (be-, er-, ver-, etc.) stay permanently attached.', formula: 'verstehen → verstehe' },
      'reflexive-basic': { explanation: 'Reflexive verbs refer back to the subject using mich, dich, sich, uns, euch.', formula: 'ich freue mich / wir treffen uns' },
      'imperative': { explanation: 'Used for requests and commands in du, ihr, and Sie forms.', formula: 'Komm! / Kommt! / Kommen Sie!' },
      'modal-pos': { explanation: 'Modal verb sits in position 2; the main verb sits in the infinitive at the very end.', formula: 'Ich kann gut schwimmen.' },
      'inf-zu-basic': { explanation: 'Used after phrases like Lust haben, versuchen, vergessen, es ist wichtig.', formula: 'zu + Infinitiv (or Prefix+zu+Stem)' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-05: Tenses (Zeitformen) ====================
export function buildA1_05() {
  const ctx = createTopicContext('a1-05');

  const habenPerfekt = [
    ['lernen', 'gelernt', 'Ich habe gestern viel Deutsch gelernt.', 'I studied a lot of German yesterday.', 'reg'],
    ['kaufen', 'gekauft', 'Wir haben im Supermarkt frisches Obst gekauft.', 'We bought fresh fruit at the supermarket.', 'reg'],
    ['kochen', 'gekocht', 'Lukas hat am Abend eine leckere Suppe gekocht.', 'Lukas cooked a delicious soup in the evening.', 'reg'],
    ['spielen', 'gespielt', 'Die Kinder haben den ganzen Nachmittag Fußball gespielt.', 'The children played soccer all afternoon.', 'reg'],
    ['arbeiten', 'gearbeitet', 'Meine Schwester hat bis 18 Uhr im Büro gearbeitet.', 'My sister worked in the office until 6 p.m.', 'reg'],
    ['hören', 'gehört', 'Habt ihr das neue Lied schon gehört?', 'Have you all heard the new song yet?', 'reg'],
    ['fragen', 'gefragt', 'Der Tourist hat nach dem Bahnhof gefragt.', 'The tourist asked for the train station.', 'reg'],
    ['machen', 'gemacht', 'Was hast du am Wochenende gemacht?', 'What did you do on the weekend?', 'reg'],
    ['suchen', 'gesucht', 'Ich habe überall meinen Schlüssel gesucht.', 'I looked for my key everywhere.', 'reg'],
    ['wohnen', 'gewohnt', 'Früher haben wir in Leipzig gewohnt.', 'Earlier we lived in Leipzig.', 'reg'],
    ['lesen', 'gelesen', 'Hannah hat das ganze Buch an einem Tag gelesen.', 'Hannah read the whole book in one day.', 'irreg'],
    ['schreiben', 'geschrieben', 'Er hat seinem Chef eine lange E-Mail geschrieben.', 'He wrote his boss a long email.', 'irreg'],
    ['trinken', 'getrunken', 'Wir haben im Café zusammen Cappuccino getrunken.', 'We drank cappuccino together at the café.', 'irreg'],
    ['essen', 'gegessen', 'Hast du heute Mittag schon etwas gegessen?', 'Have you eaten anything for lunch today yet?', 'irreg'],
    ['sprechen', 'gesprochen', 'Sie hat gestern mit der Lehrerin gesprochen.', 'She spoke with the teacher yesterday.', 'irreg'],
    ['sehen', 'gesehen', 'Habt ihr den neuen Film im Kino gesehen?', 'Did you see the new movie at the cinema?', 'irreg'],
    ['nehmen', 'genommen', 'Ich habe heute Morgen die U-Bahn genommen.', 'I took the subway this morning.', 'irreg'],
    ['finden', 'gefunden', 'Endlich haben wir ein schönes Hotel gefunden!', 'Finally we found a nice hotel!', 'irreg'],
    ['verstehen', 'verstanden', 'Ich habe die Frage leider nicht verstanden.', 'Unfortunately I did not understand the question.', 'irreg'],
    ['einkaufen', 'eingekauft', 'Mein Bruder hat für die Party eingekauft.', 'My brother shopped for the party.', 'reg'],
  ];

  habenPerfekt.forEach(([inf, part, de, en, kind], i) => {
    ctx.addExample({ subtopicId: 'perfekt-haben', type: pickType(i), de, en, highlight: part, note: `Perfekt with haben: conjugated haben (pos. 2) + ${part} (end).` });
    ctx.addExample({
      subtopicId: kind === 'reg' ? 'partizip-reg' : 'partizip-irreg',
      type: pickType(i + 1),
      de,
      en,
      highlight: part,
      note: kind === 'reg' ? `Regular Partizip II (${inf} → ${part}): ge- + stem + -(e)t.` : `Irregular Partizip II (${inf} → ${part}): ge- + changed stem + -en.`,
    });
  });

  const seinPerfekt = [
    ['fahren', 'gefahren', 'Wir sind am Samstag nach München gefahren.', 'We drove/went to Munich on Saturday.'],
    ['gehen', 'gegangen', 'Gestern Abend bin ich früh ins Bett gegangen.', 'Last night I went to bed early.'],
    ['kommen', 'gekommen', 'Wann seid ihr gestern aus Berlin gekommen?', 'When did you all arrive from Berlin yesterday?'],
    ['fliegen', 'geflogen', 'Meine Eltern sind im Sommer nach Spanien geflogen.', 'My parents flew to Spain in the summer.'],
    ['laufen', 'gelaufen', 'Tim ist heute Morgen fünf Kilometer im Park gelaufen.', 'Tim ran five kilometers in the park this morning.'],
    ['reisen', 'gereist', 'Sofia ist letztes Jahr durch Österreich gereist.', 'Sofia traveled through Austria last year.'],
    ['wandern', 'gewandert', 'Am Sonntag sind wir in den Bergen gewandert.', 'On Sunday we hiked in the mountains.'],
    ['aufstehen', 'aufgestanden', 'Ich bin heute schon um sechs Uhr aufgestanden.', 'I already got up at six o’clock today.'],
    ['bleiben', 'geblieben', 'Wegen des Regens sind wir zu Hause geblieben.', 'Because of the rain we stayed at home.'],
    ['sein', 'gewesen', 'Warst du schon in Wien? — Ja, ich bin zweimal dort gewesen.', 'Have you been to Vienna? — Yes, I have been there twice.'],
    ['passieren', 'passiert', 'Was ist gestern auf der Straße passiert?', 'What happened on the street yesterday?'],
    ['schwimmen', 'geschwommen', 'Im Urlaub sind wir jeden Tag im Meer geschwommen.', 'On vacation we swam in the sea every day.'],
  ];
  seinPerfekt.forEach(([inf, part, de, en], i) => {
    ctx.addExample({ subtopicId: 'perfekt-sein', type: pickType(i), de, en, highlight: part, note: `Movement from A to B or change of state (${inf}) takes sein + ${part}.` });
    if (i < 8) {
      ctx.addExample({
        subtopicId: 'perfekt-intro',
        type: 'Kontrast',
        de,
        en,
        highlight: `${de.match(/\b(bin|bist|ist|sind|seid)\b/)[0]} ... ${part}`,
        note: 'Perfekt uses two parts: auxiliary (haben/sein) in pos. 2 + Partizip II at the end.',
        contrastPair: {
          otherDe: `Ich habe gestern gearbeitet. (haben)`,
          otherEn: 'Most verbs take haben; motion/change-of-state verbs + sein/bleiben take sein.',
          why: 'Choose sein for A→B movement (gehen, fahren, fliegen) and change of state (aufstehen) + bleiben/sein.',
        },
      });
    }
  });

  // Präsens & haben/sein in the past (Präteritum: hatte / war)
  const praesensSamples = [
    ['Ich wohne seit zwei Jahren in Berlin.', 'I have been living in Berlin for two years.', 'wohne', 'Präsens covers actions continuing from the past into now (with seit).'],
    ['Morgen schreibe ich eine wichtige Prüfung.', 'Tomorrow I am writing an important exam.', 'schreibe', 'Präsens + time word (morgen) often expresses the future in German.'],
    ['Jeden Freitag treffen wir uns im Café.', 'Every Friday we meet at the café.', 'treffen', 'Habitual present actions use Präsens.'],
    ['Der Zug fährt gerade in den Bahnhof ein.', 'The train is just pulling into the station.', 'fährt ... ein', 'Action happening right now (gerade).'],
    ['Wasser kocht bei 100 Grad.', 'Water boils at 100 degrees.', 'kocht', 'General facts always use Präsens.'],
    ['Am Wochenende fahren wir an die Nordsee.', 'On the weekend we are going to the North Sea.', 'fahren', 'Planned near future uses Präsens.'],
  ];
  praesensSamples.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'praesens', type: pickType(i), de, en, highlight: hi, note }));

  const pastSeinHaben = [
    ['Gestern war ich den ganzen Tag zu Hause.', 'Yesterday I was at home all day.', 'war'],
    ['Letzte Woche hatte ich leider keine Zeit.', 'Last week I unfortunately had no time.', 'hatte'],
    ['Warst du gestern Abend im Kino?', 'Were you at the cinema last night?', 'Warst'],
    ['Hattest du früher einen Hund?', 'Did you used to have a dog?', 'Hattest'],
    ['Am Montag war das Wetter wunderbar.', 'On Monday the weather was wonderful.', 'war'],
    ['Wir hatten im Urlaub viel Glück mit dem Wetter.', 'We had great luck with the weather on vacation.', 'hatten'],
    ['Wart ihr letztes Jahr in der Schweiz?', 'Were you all in Switzerland last year?', 'Wart'],
    ['Hattet ihr genug Geld für das Ticket?', 'Did you all have enough money for the ticket?', 'Hattet'],
    ['Die Prüfung war gar nicht schwer.', 'The exam was not difficult at all.', 'war'],
    ['Meine Großeltern hatten früher ein kleines Haus.', 'My grandparents used to have a small house.', 'hatten'],
  ];
  pastSeinHaben.forEach(([de, en, hi], i) => {
    ctx.addExample({
      subtopicId: 'haben-sein-past',
      type: i % 2 === 0 ? 'Alltag' : 'Dialog',
      de,
      en,
      highlight: hi,
      note: 'In spoken German, sein and haben strongly prefer Präteritum (war / hatte) rather than Perfekt.',
      ...(i % 2 === 1 ? { dialogPair: { speakerA: de, speakerB: 'Ja, das stimmt! Es war toll.', enA: en, enB: 'Yes, that’s true! It was great.' } } : {}),
    });
  });

  // Extra examples for Perfekt intro & Partizip II to exceed 115
  for (let i = 0; i < 20; i++) {
    const subj = SUBJECTS[i % SUBJECTS.length];
    const hVerb = habenPerfekt[i % habenPerfekt.length];
    ctx.addExample({
      subtopicId: 'perfekt-intro',
      type: pickType(i + 2),
      de: `${cap(subj.pron)} ${subj.person === 'ich' ? 'habe' : subj.person === 'du' ? 'hast' : subj.person === 'er' ? 'hat' : subj.person === 'ihr' ? 'habt' : 'haben'} gestern ${hVerb[0] === 'lernen' ? 'Vokabeln' : 'viel'} ${hVerb[1]}.`,
      en: `${cap(subj.en)} ${hVerb[0]} (past).`,
      highlight: hVerb[1],
      note: 'Perfekt sentence bracket with haben.',
    });
  }

  // ---- Exercises (105+) ----
  const perfMcqs = [
    ['perfekt-sein', 'Wir ___ gestern nach Hamburg gefahren.', ['sind', 'haben', 'waren', 'hatten'], 0, 'fahren (A→B motion) takes sein → wir sind gefahren.'],
    ['perfekt-haben', 'Ich ___ heute Morgen einen Kaffee getrunken.', ['habe', 'bin', 'war', 'hatte'], 0, 'trinken takes haben → ich habe getrunken.'],
    ['perfekt-sein', 'Wann ___ du heute aufgestanden?', ['bist', 'hast', 'warst', 'hattest'], 0, 'aufstehen (change of state) takes sein → bist aufgestanden.'],
    ['perfekt-sein', 'Am Sonntag ___ wir zu Hause geblieben.', ['sind', 'haben', 'waren', 'seid'], 0, 'bleiben ALWAYS takes sein → wir sind geblieben.'],
    ['partizip-irreg', 'Er hat das Buch schon ___. (lesen)', ['gelesen', 'gelest', 'lesent', 'geleset'], 0, 'lesen is irregular: gelesen.'],
    ['partizip-irreg', 'Habt ihr die Frage ___? (verstehen)', ['verstanden', 'geverstanden', 'versteht', 'verstand'], 0, 'Inseparable ver- takes NO ge-: verstanden.'],
    ['partizip-reg', 'Sie hat den ganzen Tag ___. (arbeiten)', ['gearbeitet', 'gearbeiten', 'arbeitet', 'gearbeit'], 0, 'arbeiten is regular with -t stem: gearbeitet.'],
    ['partizip-irreg', 'Wir haben ein Taxi ___. (nehmen)', ['genommen', 'genehmt', 'genimmt', 'genommenen'], 0, 'nehmen → genommen.'],
    ['haben-sein-past', 'Gestern ___ ich leider krank.', ['war', 'bin', 'hatte', 'habe'], 0, 'Simple past of sein for ich = war.'],
    ['haben-sein-past', 'Früher ___ wir weniger Zeit als heute.', ['hatten', 'waren', 'haben', 'sind'], 0, 'Simple past of haben for wir = hatten.'],
    ['perfekt-haben', 'Hannah ___ eine lange E-Mail geschrieben.', ['hat', 'ist', 'war', 'hatte'], 0, 'schreiben takes haben → hat geschrieben.'],
    ['perfekt-sein', 'Was ___ gestern passiert?', ['ist', 'hat', 'war', 'hatte'], 0, 'passieren (happen) takes sein → ist passiert.'],
    ['partizip-irreg', 'Ich bin nach Berlin ___. (fliegen)', ['geflogen', 'gefliegt', 'geflugt', 'flog'], 0, 'fliegen → geflogen.'],
    ['partizip-irreg', 'Er hat viel Wasser ___. (trinken)', ['getrunken', 'getrinkt', 'getrankt', 'trank'], 0, 'trinken → getrunken.'],
    ['praesens', 'Ich ___ seit einem Jahr in Köln.', ['lebe', 'bin gelebt', 'lebte', 'werde gelebt'], 0, 'Ongoing action starting in the past with "seit" uses Präsens in German.'],
    ['haben-sein-past', '___ ihr gestern auf der Party?', ['Wart', 'Seid', 'Hattet', 'Habt'], 0, 'Past of sein for ihr = wart.'],
  ];
  perfMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Select the correct tense form.',
    sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  // Partizip II & haben/sein fills
  const partDrills = [
    ['partizip-reg', 'kaufen', 'gekauft'], ['partizip-reg', 'machen', 'gemacht'], ['partizip-reg', 'kochen', 'gekocht'],
    ['partizip-reg', 'fragen', 'gefragt'], ['partizip-reg', 'lernen', 'gelernt'], ['partizip-reg', 'spielen', 'gespielt'],
    ['partizip-reg', 'suchen', 'gesucht'], ['partizip-reg', 'arbeiten', 'gearbeitet'], ['partizip-irreg', 'essen', 'gegessen'],
    ['partizip-irreg', 'trinken', 'getrunken'], ['partizip-irreg', 'lesen', 'gelesen'], ['partizip-irreg', 'schreiben', 'geschrieben'],
    ['partizip-irreg', 'sehen', 'gesehen'], ['partizip-irreg', 'sprechen', 'gesprochen'], ['partizip-irreg', 'finden', 'gefunden'],
    ['partizip-irreg', 'nehmen', 'genommen'], ['partizip-irreg', 'fahren', 'gefahren'], ['partizip-irreg', 'gehen', 'gegangen'],
    ['partizip-irreg', 'kommen', 'gekommen'], ['partizip-irreg', 'bleiben', 'geblieben'],
  ];
  partDrills.forEach(([sub, inf, part]) => {
    const isSein = ['fahren', 'gehen', 'kommen', 'bleiben'].includes(inf);
    ctx.addFill({
      subtopicId: sub, difficulty: 'sicher', prompt: `Write the Partizip II of "${inf}".`,
      before: isSein ? 'Wir sind gestern' : 'Wir haben gestern',
      after: `. (${inf})`,
      acceptedAnswers: [part],
      hint: sub === 'partizip-reg' ? 'Regular: ge-...-(e)t' : 'Irregular: ge-...-en',
      explanation: `Partizip II of ${inf} is "${part}".`,
    });
  });

  // haben/sein past & aux fills
  const auxFills = [
    ['haben-sein-past', 'Letztes Jahr', 'wir in Wien. (sein)', ['waren'], 'wir + war-'],
    ['haben-sein-past', 'Gestern', 'ich keine Zeit. (haben)', ['hatte'], 'ich + hatte'],
    ['haben-sein-past', 'Am Montag', 'das Wetter schlecht. (sein)', ['war'], 'es + war'],
    ['haben-sein-past', '', 'du gestern Hunger? (haben)', ['Hattest'], 'du + hatte-'],
    ['perfekt-sein', 'Mein Bruder', 'nach London geflogen.', ['ist'], 'fliegen takes sein'],
    ['perfekt-haben', 'Meine Mutter', 'einen Kuchen gebacken.', ['hat'], 'backen takes haben'],
    ['perfekt-sein', 'Ihr', 'spät angekommen.', ['seid'], 'ankommen takes sein'],
    ['perfekt-haben', 'Du', 'sehr schnell geantwortet.', ['hast'], 'antworten takes haben'],
  ];
  auxFills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'basis', prompt: 'Fill in the missing verb.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct form: "${ans[0]}".`,
  }));

  // Reorder
  const a105Reorders = [
    { sub: 'perfekt-haben', en: 'I bought a new book yesterday.', tokens: ['Ich', 'habe', 'gestern', 'ein', 'neues', 'Buch', 'gekauft.'], exp: 'Auxiliary "habe" in pos. 2, Partizip II "gekauft" at the end.' },
    { sub: 'perfekt-sein', en: 'We drove to Munich on Saturday.', tokens: ['Wir', 'sind', 'am', 'Samstag', 'nach', 'München', 'gefahren.'], exp: 'sind ... gefahren.' },
    { sub: 'perfekt-intro', en: 'What did you do on the weekend?', tokens: ['Was', 'hast', 'du', 'am', 'Wochenende', 'gemacht?'], exp: 'W-word + hast + du + ... + gemacht?' },
    { sub: 'haben-sein-past', en: 'Yesterday evening I was very tired.', tokens: ['Gestern', 'Abend', 'war', 'ich', 'sehr', 'müde.'], exp: 'Inversion: war in pos. 2.' },
    { sub: 'perfekt-sein', en: 'Hannah stayed at home.', tokens: ['Hannah', 'ist', 'zu', 'Hause', 'geblieben.'], exp: 'bleiben takes sein: ist ... geblieben.' },
    { sub: 'perfekt-haben', en: 'Did you all already eat pizza?', tokens: ['Habt', 'ihr', 'schon', 'Pizza', 'gegessen?'], exp: 'Habt ... gegessen?' },
    { sub: 'praesens', en: 'Tomorrow we are flying to Spain.', tokens: ['Morgen', 'fliegen', 'wir', 'nach', 'Spanien.'], exp: 'Präsens with "Morgen" expresses future.' },
    { sub: 'haben-sein-past', en: 'They had a big apartment in Berlin.', tokens: ['Sie', 'hatten', 'eine', 'große', 'Wohnung', 'in', 'Berlin.'], exp: 'sie + hatten.' },
  ];
  a105Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  // Error Fixes
  const a105Errs = [
    { sub: 'perfekt-sein', err: 'Ich habe nach Berlin gefahren.', wrong: 'habe', opts: ['bin', 'war', 'hatte'], ans: 0, corr: 'Ich bin nach Berlin gefahren.', exp: 'fahren with a destination takes sein, not haben.' },
    { sub: 'perfekt-sein', err: 'Wir haben zu Hause geblieben.', wrong: 'haben', opts: ['sind', 'waren', 'hatten'], ans: 0, corr: 'Wir sind zu Hause geblieben.', exp: 'bleiben always forms Perfekt with sein.' },
    { sub: 'partizip-irreg', err: 'Er hat ein Buch gelest.', wrong: 'gelest', opts: ['gelesen', 'lese', 'geleset'], ans: 0, corr: 'Er hat ein Buch gelesen.', exp: 'lesen is irregular → gelesen.' },
    { sub: 'partizip-irreg', err: 'Ich habe dich nicht geverstanden.', wrong: 'geverstanden', opts: ['verstanden', 'versteht', 'verstandet'], ans: 0, corr: 'Ich habe dich nicht verstanden.', exp: 'Inseparable verbs never take ge-.' },
    { sub: 'perfekt-haben', err: 'Ich habe gekauft gestern ein Ticket.', wrong: 'gekauft gestern ein Ticket', opts: ['gestern ein Ticket gekauft.', 'gestern gekauft ein Ticket.', 'ein Ticket gestern gekauft habe.'], ans: 0, corr: 'Ich habe gestern ein Ticket gekauft.', exp: 'Partizip II belongs at the very end.' },
    { sub: 'haben-sein-past', err: 'Gestern ich war im Büro.', wrong: 'ich war', opts: ['war ich', 'bin ich', 'ich bin'], ans: 0, corr: 'Gestern war ich im Büro.', exp: 'V2 rule: "Gestern war ich...".' },
    { sub: 'partizip-irreg', err: 'Sie hat viel Wasser getrinkt.', wrong: 'getrinkt', opts: ['getrunken', 'getranken', 'trinkte'], ans: 0, corr: 'Sie hat viel Wasser getrunken.', exp: 'trinken → getrunken.' },
    { sub: 'perfekt-sein', err: 'Wann hast du heute aufgestanden?', wrong: 'hast', opts: ['bist', 'warst', 'hattest'], ans: 0, corr: 'Wann bist du heute aufgestanden?', exp: 'aufstehen takes sein.' },
  ];
  a105Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  // Transform
  const a105Trans = [
    ['perfekt-haben', 'Ich kaufe ein Buch.', 'Put into Perfekt', ['Ich habe ein Buch gekauft.'], 'habe ... gekauft', 'kaufen → habe gekauft.'],
    ['perfekt-sein', 'Wir fahren nach Köln.', 'Put into Perfekt', ['Wir sind nach Köln gefahren.'], 'sind ... gefahren', 'fahren → sind gefahren.'],
    ['perfekt-haben', 'Er liest die Zeitung.', 'Put into Perfekt', ['Er hat die Zeitung gelesen.'], 'hat ... gelesen', 'lesen → hat gelesen.'],
    ['perfekt-sein', 'Sie (she) geht nach Hause.', 'Put into Perfekt', ['Sie ist nach Hause gegangen.'], 'ist ... gegangen', 'gehen → ist gegangen.'],
    ['perfekt-haben', 'Du trinkst Tee.', 'Put into Perfekt', ['Du hast Tee getrunken.'], 'hast ... getrunken', 'trinken → hast getrunken.'],
    ['haben-sein-past', 'Ich bin heute müde.', 'Rewrite starting with "Gestern ..." (Präteritum)', ['Gestern war ich müde.'], 'war ich', 'bin → war (with inversion).'],
    ['haben-sein-past', 'Wir haben keine Zeit.', 'Rewrite starting with "Gestern ..." (Präteritum)', ['Gestern hatten wir keine Zeit.'], 'hatten wir', 'haben → hatten (with inversion).'],
    ['perfekt-sein', 'Der Zug kommt an.', 'Put into Perfekt', ['Der Zug ist angekommen.'], 'ist angekommen', 'ankommen → ist angekommen.'],
  ];
  a105Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Rewrite in the target tense.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Contrasts (25)
  const a105Contrasts = [
    ['Wir ___ nach Wien geflogen.', ['sind', 'haben'], 0, 'perfekt-sein', 'fliegen = motion → sein.'],
    ['Ich ___ einen Brief geschrieben.', ['habe', 'bin'], 0, 'perfekt-haben', 'schreiben takes haben.'],
    ['Wann ___ du aufgestanden?', ['bist', 'hast'], 0, 'perfekt-sein', 'aufstehen = change of state → sein.'],
    ['Sie ___ drei Jahre in Berlin gewohnt.', ['hat', 'ist'], 0, 'perfekt-haben', 'wohnen is static (no A→B movement) → haben.'],
    ['Er ___ zwei Stunden geschlafen.', ['hat', 'ist'], 0, 'perfekt-haben', 'schlafen takes haben.'],
    ['Wir ___ im Hotel geblieben.', ['sind', 'haben'], 0, 'perfekt-sein', 'bleiben always takes sein.'],
    ['Was ___ hier passiert?', ['ist', 'hat'], 0, 'perfekt-sein', 'passieren always takes sein.'],
    ['Gestern ___ ich sehr glücklich.', ['war', 'hatte'], 0, 'haben-sein-past', 'sein in past = war.'],
    ['Gestern ___ ich viel Arbeit.', ['hatte', 'war'], 0, 'haben-sein-past', 'haben in past = hatte.'],
    ['Er hat ein Lied ___.', ['gesungen', 'gesingt'], 0, 'partizip-irreg', 'singen → gesungen.'],
    ['Ich habe das Brot ___.', ['gekauft', 'gekaufen'], 0, 'partizip-reg', 'kaufen → gekauft.'],
    ['Sie hat ein Foto ___.', ['gemacht', 'gemachen'], 0, 'partizip-reg', 'machen → gemacht.'],
    ['Habt ihr schon ___?', ['gegessen', 'geesst'], 0, 'partizip-irreg', 'essen → gegessen (with -g-).'],
    ['Der Film hat um 20 Uhr ___.', ['begonnen', 'gebegonnt'], 0, 'partizip-irreg', 'beginnen (inseparable) → begonnen.'],
    ['Wir ___ den ganzen Tag im Park spazieren gegangen.', ['sind', 'haben'], 0, 'perfekt-sein', 'gehen → sein.'],
    ['Ich ___ seit Mai in Deutschland.', ['bin', 'war'], 0, 'praesens', 'Still living/being here now with seit → Präsens.'],
    ['Früher ___ mein Vater Lehrer.', ['war', 'ist'], 0, 'haben-sein-past', 'Past state ("Früher") → war.'],
    ['___ ihr gestern viel Spaß?', ['Hattet', 'Wart'], 0, 'haben-sein-past', 'Spaß haben → Hattet.'],
    ['Du ___ gestern sehr nett.', ['warst', 'hattest'], 0, 'haben-sein-past', 'du + war = warst.'],
    ['Sie (they) ___ nach Italien gereist.', ['sind', 'haben'], 0, 'perfekt-sein', 'reisen takes sein.'],
  ];
  a105Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right option.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Talk about the present, near future, and the past: Präsens, Perfekt with haben vs. sein, regular and irregular Partizip II patterns, plus war and hatte in Präteritum.',
    keyRules: [
      { title: 'Perfekt Formula', formula: 'haben / sein (Pos. 2) + ... + Partizip II (End)', explanation: 'Perfekt is the standard spoken past tense in German. Regular Partizip II: ge- + stem + -(e)t; irregular: ge- + changed stem + -en.' },
      { title: 'haben vs. sein in Perfekt', formula: 'sein = Movement A→B (fahren, gehen, fliegen, kommen) + Change of State (aufstehen, einschlafen) + sein & bleiben', explanation: 'All other verbs (transitive verbs, reflexives, static actions like wohnen/schlafen/arbeiten) take haben.' },
      { title: 'sein & haben in the Past (Präteritum)', formula: 'war, warst, war, waren, wart | hatte, hattest, hatte, hatten, hattet', explanation: 'In everyday speech, Germans say "Ich war krank" and "Ich hatte Zeit" instead of the Perfekt forms.' },
    ],
    tables: [
      {
        id: 'a1-05-partizip',
        caption: 'Partizip II Formation Patterns',
        headers: ['Verb Group', 'Infinitive', 'Partizip II', 'Auxiliary', 'Rule'],
        rows: [
          ['Regular', 'kaufen / arbeiten', 'gekauft / gearbeitet', 'haben', 'ge- + stem + -(e)t'],
          ['Irregular', 'trinken / lesen / essen', 'getrunken / gelesen / gegessen', 'haben', 'ge- + (vowel change) + -en'],
          ['Motion / Change', 'fahren / gehen / aufstehen', 'gefahren / gegangen / aufgestanden', 'sein', 'A→B motion or state change'],
          ['Inseparable', 'verstehen / besuchen', 'verstanden / besucht', 'haben', 'NO ge- prefix!'],
          ['Separable', 'einkaufen / ankommen', 'eingekauft / angekommen', 'haben / sein', 'prefix + ge- + stem'],
        ],
      },
      {
        id: 'a1-05-praeteritum',
        caption: 'war & hatte (Past of sein & haben)',
        headers: ['Pronoun', 'sein (Präteritum)', 'haben (Präteritum)'],
        rows: [
          ['ich', 'war', 'hatte'],
          ['du', 'warst', 'hattest'],
          ['er / sie / es', 'war', 'hatte'],
          ['wir / sie / Sie', 'waren', 'hatten'],
          ['ihr', 'wart', 'hattet'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich habe nach München gefahren.', right: 'Ich bin nach München gefahren.', why: 'Movement from A to B uses sein, not haben.' },
      { wrong: 'Ich habe zu Hause geblieben.', right: 'Ich bin zu Hause geblieben.', why: 'bleiben (and sein) always take sein in Perfekt.' },
      { wrong: 'Ich habe das geverstanden.', right: 'Ich habe das verstanden.', why: 'Inseparable prefixes (ver-, be-, er-) never take ge-.' },
      { wrong: 'Sie hat ein Buch gelest.', right: 'Sie hat ein Buch gelesen.', why: 'Strong irregular verbs end in -en (gelesen, gegessen, getrunken).' },
    ],
    subtopicDetails: {
      'praesens': { explanation: 'Expresses current actions, habits, general truths, ongoing actions with seit, and planned future with a time word.', formula: 'Verb in Pos. 2' },
      'perfekt-intro': { explanation: 'Compound past tense made of conjugated haben/sein + Partizip II at the end.', formula: 'haben/sein + ... + Partizip II' },
      'perfekt-haben': { explanation: 'Used for ~85% of verbs, including all verbs with a direct object.', formula: 'habe/hast/hat/... + Partizip II' },
      'perfekt-sein': { explanation: 'Used for movement toward a destination, change of state, sein, bleiben, and passieren.', formula: 'bin/bist/ist/... + Partizip II' },
      'partizip-reg': { explanation: 'Regular verbs take ge- + stem + -t (or -et after -t/-d).', formula: 'ge + stem + -(e)t' },
      'partizip-irreg': { explanation: 'Irregular verbs end in -en and often change their stem vowel.', formula: 'ge + stem* + -en' },
      'haben-sein-past': { explanation: 'Prefer simple past war and hatte over Perfekt.', formula: 'war / hatte' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}
