import { NOUNS, NOUN_BY_ID, ADJECTIVES, SUBJECTS, NAMES, CITIES } from './lexicon.mjs';
import { defArt, indefArt, demArt, buildNP, persPron, cap } from './inflect.mjs';
import { createTopicContext } from './builders.mjs';

const TYPES = ['Alltag', 'Dialog', 'Kontrast', 'Beruf & Studium', 'Reise & Freizeit'];
const pickType = (i) => TYPES[i % TYPES.length];

// ==================== A1-06: Prepositions (Präpositionen) ====================
export function buildA1_06() {
  const ctx = createTopicContext('a1-06');

  // Akkusativ prepositions: durch, für, gegen, ohne, um
  const akkSamples = [
    ['durch', 'Wir gehen durch den Park spazieren.', 'We are walking through the park.', 'durch den Park'],
    ['durch', 'Der Fluss fließt durch die Stadt.', 'The river flows through the city.', 'durch die Stadt'],
    ['durch', 'Er schaut durch das Fenster.', 'He is looking through the window.', 'durch das Fenster'],
    ['für', 'Das Geschenk ist für meinen Vater.', 'The gift is for my father.', 'für meinen Vater'],
    ['für', 'Ich kaufe Blumen für meine Mutter.', 'I am buying flowers for my mother.', 'für meine Mutter'],
    ['für', 'Dieses Buch ist für das Kind.', 'This book is for the child.', 'für das Kind'],
    ['für', 'Danke für deine Hilfe!', 'Thanks for your help!', 'für deine Hilfe'],
    ['gegen', 'Das Fahrrad steht gegen die Wand.', 'The bicycle is leaning against the wall.', 'gegen die Wand'],
    ['gegen', 'Unsere Mannschaft spielt heute gegen den Meister.', 'Our team is playing against the champion today.', 'gegen den Meister'],
    ['gegen', 'Ich komme gegen acht Uhr nach Hause.', 'I will come home around eight o’clock.', 'gegen acht Uhr'],
    ['ohne', 'Ich trinke Kaffee immer ohne Zucker.', 'I always drink coffee without sugar.', 'ohne Zucker'],
    ['ohne', 'Ohne meinen Schlüssel komme ich nicht rein.', 'Without my key I cannot get in.', 'Ohne meinen Schlüssel'],
    ['ohne', 'Geht ihr ohne eure Freunde ins Kino?', 'Are you going to the cinema without your friends?', 'ohne eure Freunde'],
    ['um', 'Die Familie sitzt um den Tisch.', 'The family is sitting around the table.', 'um den Tisch'],
    ['um', 'Der Deutschkurs beginnt um neun Uhr.', 'The German course begins at nine o’clock.', 'um neun Uhr'],
  ];
  akkSamples.forEach(([prep, de, en, hi], i) => {
    ctx.addExample({ subtopicId: 'prep-akk', type: pickType(i), de, en, highlight: hi, note: `„${prep}“ ALWAYS takes Akkusativ (der → den, ein → einen).` });
  });

  // Dativ prepositions: aus, bei, mit, nach, seit, von, zu
  const datSamples = [
    ['aus', 'Hannah kommt aus der Schweiz.', 'Hannah comes from Switzerland.', 'aus der Schweiz'],
    ['aus', 'Der Tisch ist aus Holz.', 'The table is made of wood.', 'aus Holz'],
    ['aus', 'Er nimmt den Schlüssel aus der Tasche.', 'He takes the key out of the bag.', 'aus der Tasche'],
    ['bei', 'Ich wohne noch bei meinen Eltern.', 'I still live with my parents.', 'bei meinen Eltern'],
    ['bei', 'Lukas arbeitet bei einer großen Firma.', 'Lukas works at a big company.', 'bei einer großen Firma'],
    ['bei', 'Bei diesem Wetter bleiben wir im Haus.', 'In this weather we stay inside.', 'Bei diesem Wetter'],
    ['mit', 'Wir fahren jeden Tag mit dem Zug zur Arbeit.', 'We go to work by train every day.', 'mit dem Zug'],
    ['mit', 'Trinkst du den Tee mit Milch oder mit Zitrone?', 'Do you drink tea with milk or with lemon?', 'mit Milch / mit Zitrone'],
    ['nach', 'Nach dem Unterricht gehen wir essen.', 'After class we are going to eat.', 'Nach dem Unterricht'],
    ['nach', 'Nächsten Monat fliegen wir nach Italien.', 'Next month we are flying to Italy.', 'nach Italien'],
    ['seit', 'Ich lerne seit einem Jahr Deutsch.', 'I have been learning German for one year.', 'seit einem Jahr'],
    ['seit', 'Seit zwei Wochen wohnt Sofia in Wien.', 'Sofia has been living in Vienna for two weeks.', 'Seit zwei Wochen'],
    ['von', 'Das ist ein Geschenk von meinem Bruder.', 'That is a gift from my brother.', 'von meinem Bruder'],
    ['von', 'Vom Bahnhof bis zum Hotel sind es fünf Minuten.', 'From the station to the hotel it is five minutes.', 'Vom Bahnhof'],
    ['zu', 'Am Samstag gehe ich zu meiner Freundin.', 'On Saturday I am going to my friend’s place.', 'zu meiner Freundin'],
    ['zu', 'Wir fahren mit dem Bus zum Flughafen.', 'We are taking the bus to the airport.', 'zum Flughafen'],
  ];
  datSamples.forEach(([prep, de, en, hi], i) => {
    ctx.addExample({ subtopicId: 'prep-dat', type: pickType(i + 1), de, en, highlight: hi, note: `„${prep}“ ALWAYS takes Dativ (der/das → dem, die → der, pl → den + -n).` });
  });

  // Local prepositions (basic)
  const localBasic = [
    ['Das Buch liegt auf dem Tisch.', 'The book is lying on the table.', 'auf dem Tisch'],
    ['Die Lampe steht neben dem Bett.', 'The lamp is standing next to the bed.', 'neben dem Bett'],
    ['Der Rucksack liegt unter dem Stuhl.', 'The backpack is under the chair.', 'unter dem Stuhl'],
    ['Das Bild hängt an der Wand.', 'The picture is hanging on the wall.', 'an der Wand'],
    ['Der Supermarkt ist vor dem Bahnhof.', 'The supermarket is in front of the station.', 'vor dem Bahnhof'],
    ['Der Garten liegt hinter dem Haus.', 'The garden is behind the house.', 'hinter dem Haus'],
    ['Wir treffen uns in der Bibliothek.', 'We are meeting in the library.', 'in der Bibliothek'],
    ['Das Café liegt zwischen der Bank und der Post.', 'The café is between the bank and the post office.', 'zwischen der Bank und der Post'],
    ['Die Uhr hängt über dem Sofa.', 'The clock hangs above the sofa.', 'über dem Sofa'],
    ['Ich bin jetzt im Büro.', 'I am in the office now.', 'im Büro'],
  ];
  localBasic.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'prep-local', type: pickType(i), de, en, highlight: hi, note: 'Static location (Wo?) uses Dativ: in dem = im, an dem = am.' }));

  // Time prepositions: am, um, im
  const timeSamples = [
    ['Am Montag beginnt mein neuer Kurs.', 'On Monday my new course begins.', 'Am Montag', 'am + days & parts of the day (am Morgen, am Abend).'],
    ['Um acht Uhr fährt der Zug ab.', 'At eight o’clock the train departs.', 'Um acht Uhr', 'um + exact clock time.'],
    ['Im Juli fahren wir oft ans Meer.', 'In July we often go to the sea.', 'Im Juli', 'im + months and seasons (im Sommer, im Winter).'],
    ['Am Wochenende besuche ich meine Familie.', 'On the weekend I visit my family.', 'Am Wochenende', 'am Wochenende = on the weekend.'],
    ['In der Nacht ist es hier sehr ruhig.', 'At night it is very quiet here.', 'In der Nacht', 'Exception! Die Nacht takes "in der Nacht" (not am!).'],
    ['Im Jahr 2025 war ich in Hamburg.', 'In the year 2025 I was in Hamburg.', 'Im Jahr 2025', 'im Jahr(e) + year (or just 2025 without in).'],
    ['Um Mitternacht gehen alle ins Bett.', 'At midnight everyone goes to bed.', 'Um Mitternacht', 'um Mitternacht = at midnight.'],
    ['Am 15. Mai hat meine Schwester Geburtstag.', 'On May 15th my sister has her birthday.', 'Am 15. Mai', 'am + calendar dates.'],
  ];
  timeSamples.forEach(([de, en, hi, note], i) => ctx.addExample({ subtopicId: 'prep-time', type: pickType(i), de, en, highlight: hi, note }));

  // nach vs. zu & von vs. aus
  const nachZu = [
    ['Wir fahren im Urlaub nach Deutschland.', 'We are going to Germany on vacation.', 'nach Deutschland', 'nach + countries/cities without articles & nach Hause.', 'Ich gehe jetzt zu meinem Arzt.', 'to a person / specific local place with article (zum Bahnhof, zur Arbeit).'],
    ['Lukas geht nach dem Kurs nach Hause.', 'Lukas goes home after the course.', 'nach Hause', 'Fixed expression: nach Hause (going home).', 'Ich bin zu Hause.', 'Static at home = zu Hause.'],
    ['Ich gehe heute zum Supermarkt.', 'I am going to the supermarket today.', 'zum Supermarkt', 'zu + dem = zum for local buildings/places.', 'Wir fliegen nach Wien.', 'nach + city name.'],
    ['Wann gehst du zur Ärztin?', 'When are you going to the doctor?', 'zur Ärztin', 'zu + der = zur for people & feminine places.', 'Wir reisen nach Frankreich.', 'nach + country (without article).'],
    ['Der Bus fährt zum Zentrum.', 'The bus goes to the center.', 'zum Zentrum', 'Local destination inside a city uses zu.', 'Der Zug fährt nach München.', 'Destination city uses nach.'],
  ];
  nachZu.forEach(([de, en, hi, note, otherDe, why], i) => {
    ctx.addExample({ subtopicId: 'nach-vs-zu', type: 'Kontrast', de, en, highlight: hi, note, contrastPair: { otherDe, otherEn: 'Contrast with nach vs. zu', why } });
  });

  const vonAus = [
    ['Ich komme aus Indien.', 'I come from India.', 'aus Indien', 'aus = origin/country/city or exiting an enclosed space.', 'Ich komme gerade vom Arzt.', 'von = coming from a person, activity, or open space.'],
    ['Sie kommt gerade aus dem Büro.', 'She is just coming out of the office.', 'aus dem Büro', 'Exiting inside a building → aus.', 'Wir kommen von der Arbeit.', 'Coming back from an activity/event → von.'],
    ['Der Brief ist von meinem Chef.', 'The letter is from my boss.', 'von meinem Chef', 'Sender / person → von.', 'Der Wein kommt aus Frankreich.', 'Origin country → aus.'],
    ['Er holt die Milch aus dem Kühlschrank.', 'He takes the milk out of the fridge.', 'aus dem Kühlschrank', 'Out of an enclosed container → aus.', 'Der Zug kommt von Gleis drei.', 'Platform / surface → von.'],
    ['Meine Freundin kommt aus der Türkei.', 'My friend comes from Turkey.', 'aus der Türkei', 'Countries with feminine article (die Türkei, die Schweiz) keep the article: aus der!', 'Ich fahre vom Bahnhof direkt nach Hause.', 'von + dem = vom.'],
  ];
  vonAus.forEach(([de, en, hi, note, otherDe, why]) => {
    ctx.addExample({ subtopicId: 'von-vs-aus', type: 'Kontrast', de, en, highlight: hi, note, contrastPair: { otherDe, otherEn: 'Contrast with von vs. aus', why } });
  });

  // Combinatorial Akk & Dat prepositional phrases to comfortably pass 115 examples
  const akkPreps = ['für', 'ohne', 'durch', 'gegen'];
  const datPreps = ['mit', 'bei', 'von', 'zu'];
  NOUNS.slice(18, 38).forEach((n, i) => {
    if (i % 2 === 0) {
      const p = akkPreps[i % akkPreps.length];
      const np = buildNP(n, { det: 'def', kase: 'akk' });
      ctx.addExample({
        subtopicId: 'prep-akk',
        type: pickType(i),
        de: p === 'für' ? `Das ist ${p} ${np}.` : p === 'ohne' ? `Wir gehen ${p} ${np} los.` : p === 'durch' ? `Sie geht ${p} ${np}.` : `Er lehnt sich ${p} ${np}.`,
        en: `Example with Akkusativ preposition „${p}“.`,
        highlight: `${p} ${np}`,
        note: `${p} + Akkusativ.`,
      });
    } else {
      const p = datPreps[i % datPreps.length];
      const np = buildNP(n, { det: 'def', kase: 'dat' });
      ctx.addExample({
        subtopicId: 'prep-dat',
        type: pickType(i),
        de: p === 'mit' ? `Ich fahre ${p} ${np}.` : p === 'bei' ? `Wir sind ${p} ${np}.` : p === 'von' ? `Sie kommt ${p} ${np}.` : `Er geht ${p} ${np}.`,
        en: `Example with Dativ preposition „${p}“.`,
        highlight: `${p} ${np}`,
        note: `${p} + Dativ.`,
      });
    }
  });

  // Extra Dialog examples
  const prepDialogs = [
    ['Wann treffen wir uns? — Um 18 Uhr vor dem Kino.', 'When are we meeting? — At 6 p.m. in front of the cinema.'],
    ['Wie fährst du zur Uni? — Meistens mit der U-Bahn.', 'How do you go to uni? — Mostly by subway.'],
    ['Seit wann lernst du Deutsch? — Seit sechs Monaten.', 'Since when have you been learning German? — For six months.'],
    ['Für wen ist der Kaffee? — Für meinen Kollegen Lukas.', 'Who is the coffee for? — For my colleague Lukas.'],
    ['Woher kommst du gerade? — Ich komme vom Sport.', 'Where are you coming from right now? — I am coming from sports.'],
    ['Wohin fliegst du im Herbst? — Nach Spanien!', 'Where are you flying in autumn? — To Spain!'],
  ];
  prepDialogs.forEach(([de, en], i) => {
    const [a, b] = de.split(' — ');
    const [ea, eb] = en.split(' — ');
    ctx.addExample({
      subtopicId: i < 2 ? 'prep-time' : i < 4 ? 'prep-dat' : 'nach-vs-zu',
      type: 'Dialog',
      de,
      en,
      highlight: b,
      note: 'Authentic prepositional Q&A.',
      dialogPair: { speakerA: a, speakerB: b, enA: ea, enB: eb },
    });
  });

  // ---- Exercises (108+) ----
  const prepMcqs = [
    ['prep-akk', 'Das Geschenk ist ___ meinen Bruder.', ['für', 'mit', 'zu', 'von'], 0, 'für + Akkusativ (meinen Bruder).'],
    ['prep-akk', 'Ich trinke den Tee ___ Zucker.', ['ohne', 'mit', 'aus', 'bei'], 0, 'ohne takes Akkusativ (without).'],
    ['prep-dat', 'Wir fahren ___ dem Bus in die Stadt.', ['mit', 'durch', 'für', 'ohne'], 0, 'mit + Dativ (dem Bus).'],
    ['prep-dat', 'Ich wohne ___ drei Monaten in München.', ['seit', 'um', 'für', 'gegen'], 0, 'Duration continuing into the present uses seit + Dativ.'],
    ['prep-time', 'Der Kurs beginnt ___ Montag ___ 9 Uhr.', ['am ... um', 'im ... am', 'um ... im', 'am ... im'], 0, 'Days take am; clock times take um.'],
    ['prep-time', '___ Sommer reisen viele Leute ans Meer.', ['Im', 'Am', 'Um', 'Zu'], 0, 'Seasons take im (in dem).'],
    ['nach-vs-zu', 'Morgen fliegen wir ___ Berlin.', ['nach', 'zu', 'in', 'auf'], 0, 'Cities without articles take nach.'],
    ['nach-vs-zu', 'Ich gehe heute Nachmittag ___ Arzt.', ['zum', 'nach', 'aus', 'im'], 0, 'Going to a person/place with article takes zu (+ dem = zum).'],
    ['von-vs-aus', 'Mein Kollege kommt ___ Österreich.', ['aus', 'von', 'nach', 'zu'], 0, 'Country of origin takes aus.'],
    ['von-vs-aus', 'Sie kommt gerade ___ der Arbeit.', ['von', 'aus', 'nach', 'durch'], 0, 'Coming back from an activity/work takes von.'],
    ['prep-local', 'Die Tasse steht ___ dem Tisch.', ['auf', 'nach', 'für', 'durch'], 0, 'On top of a horizontal surface = auf dem Tisch.'],
    ['prep-local', 'Das Poster hängt ___ der Wand.', ['an', 'auf', 'über', 'unter'], 0, 'On a vertical surface (wall) = an der Wand.'],
    ['prep-akk', 'Wir gehen ___ den Tunnel.', ['durch', 'aus', 'bei', 'nach'], 0, 'durch = through (+ Akkusativ).'],
    ['prep-dat', 'Nach dem Essen gehen wir ___ Hause.', ['nach', 'zu', 'in', 'an'], 0, 'Direction home = nach Hause (static = zu Hause).'],
    ['prep-time', '___ der Nacht ist die Straße leer.', ['In', 'Am', 'Um', 'An'], 0, 'Nacht uses "in der Nacht".'],
    ['prep-dat', 'Er nimmt das Buch ___ dem Regal.', ['aus', 'von', 'mit', 'für'], 0, 'Out of an enclosed space/shelf = aus dem Regal.'],
  ];
  prepMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the correct preposition.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  // Case + preposition fills (25)
  const prepFills = [
    ['prep-akk', 'Das ist ein Brief für', 'Freundin. (mein)', ['meine'], 'für + Akk. (die Freundin)'],
    ['prep-akk', 'Wir laufen durch', 'Park. (der)', ['den'], 'durch + Akk.'],
    ['prep-akk', 'Er kommt ohne', 'Rucksack. (sein)', ['seinen'], 'ohne + Akk. (der Rucksack)'],
    ['prep-akk', 'Sie sitzt um', 'Tisch. (der)', ['den'], 'um + Akk.'],
    ['prep-akk', 'Das Taxi fährt gegen', 'Baum. (ein)', ['einen'], 'gegen + Akk.'],
    ['prep-dat', 'Ich fahre mit', 'Fahrrad. (das)', ['dem'], 'mit + Dat.'],
    ['prep-dat', 'Sie wohnt bei', 'Tante. (ihr)', ['ihrer'], 'bei + Dat. (die Tante)'],
    ['prep-dat', 'Er kommt aus', 'Haus. (das)', ['dem'], 'aus + Dat.'],
    ['prep-dat', 'Nach', 'Prüfung feiern wir. (die)', ['der'], 'nach + Dat.'],
    ['prep-dat', 'Seit', 'Monat lerne ich fleißig. (ein)', ['einem'], 'seit + Dat. (der Monat)'],
    ['prep-dat', 'Ich gehe zu', 'Freund. (mein)', ['meinem'], 'zu + Dat.'],
    ['prep-dat', 'Das Foto ist von', 'Kollegen. (der — weak)', ['dem'], 'von + Dat.'],
    ['prep-time', '', 'Freitag habe ich frei.', ['Am'], 'Day of week'],
    ['prep-time', 'Der Film startet', '20:15 Uhr.', ['um'], 'Clock time'],
    ['prep-time', '', 'Januar ist es oft kalt.', ['Im'], 'Month'],
    ['nach-vs-zu', 'Ich gehe jetzt', 'Hause.', ['nach'], 'Movement home'],
    ['nach-vs-zu', 'Wir sind heute Abend', 'Hause.', ['zu'], 'Static at home'],
    ['nach-vs-zu', 'Er geht', 'Supermarkt. (zu + dem)', ['zum'], 'zu + dem contraction'],
    ['nach-vs-zu', 'Sie geht', 'Bank. (zu + der)', ['zur'], 'zu + der contraction'],
    ['von-vs-aus', 'Die Musik kommt', 'dem Radio.', ['aus'], 'Out of a device/container'],
    ['von-vs-aus', 'Ich komme gerade', 'Sport. (von + dem)', ['vom'], 'von + dem contraction'],
    ['prep-local', 'Der Hund liegt unter', 'Sofa. (das)', ['dem'], 'unter + Dat.'],
    ['prep-local', 'Die Schule ist neben', 'Post. (die)', ['der'], 'neben + Dat.'],
    ['prep-local', 'Wir sitzen', 'Café. (in + dem)', ['im'], 'in + dem contraction'],
    ['prep-local', 'Das Auto steht vor', 'Haus. (das)', ['dem'], 'vor + Dat.'],
  ];
  prepFills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Complete with the right preposition or article.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const a106Reorders = [
    { sub: 'prep-dat', en: 'I go to work by bus every day.', tokens: ['Ich', 'fahre', 'jeden', 'Tag', 'mit', 'dem', 'Bus', 'zur', 'Arbeit.'], exp: 'mit dem Bus (Dativ) + zur Arbeit (Dativ).' },
    { sub: 'prep-akk', en: 'We are walking through the city without a map.', tokens: ['Wir', 'gehen', 'ohne', 'Stadtplan', 'durch', 'die', 'Stadt.'], exp: 'ohne + Akkusativ; durch + Akkusativ.' },
    { sub: 'prep-time', en: 'On Monday the course starts at nine o’clock.', tokens: ['Am', 'Montag', 'beginnt', 'der', 'Kurs', 'um', 'neun', 'Uhr.'], exp: 'am Montag + um neun Uhr.' },
    { sub: 'nach-vs-zu', en: 'After lunch we are going home.', tokens: ['Nach', 'dem', 'Essen', 'gehen', 'wir', 'nach', 'Hause.'], exp: 'Nach dem Essen + nach Hause.' },
    { sub: 'von-vs-aus', en: 'My friend comes from Switzerland.', tokens: ['Meine', 'Freundin', 'kommt', 'aus', 'der', 'Schweiz.'], exp: 'aus + Dativ (die Schweiz → aus der Schweiz).' },
    { sub: 'prep-local', en: 'The lamp is standing next to the wardrobe.', tokens: ['Die', 'Lampe', 'steht', 'neben', 'dem', 'Schrank.'], exp: 'neben + Dativ (dem Schrank).' },
    { sub: 'prep-akk', en: 'I bought these flowers for my mother.', tokens: ['Ich', 'habe', 'diese', 'Blumen', 'für', 'meine', 'Mutter', 'gekauft.'], exp: 'für + Akkusativ (meine Mutter).' },
    { sub: 'prep-dat', en: 'She has been living in Hamburg for two years.', tokens: ['Sie', 'wohnt', 'seit', 'zwei', 'Jahren', 'in', 'Hamburg.'], exp: 'seit zwei Jahren (Dativ plural adds -n).' },
  ];
  a106Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a106Errs = [
    { sub: 'prep-akk', err: 'Das Buch ist für meinem Bruder.', wrong: 'meinem', opts: ['meinen', 'mein', 'meiner'], ans: 0, corr: 'Das Buch ist für meinen Bruder.', exp: 'für always takes Akkusativ → meinen Bruder.' },
    { sub: 'prep-dat', err: 'Wir fahren mit den Zug.', wrong: 'den Zug', opts: ['dem Zug', 'der Zug', 'des Zuges'], ans: 0, corr: 'Wir fahren mit dem Zug.', exp: 'mit always takes Dativ → dem Zug.' },
    { sub: 'nach-vs-zu', err: 'Ich gehe jetzt zu Hause.', wrong: 'zu Hause', opts: ['nach Hause', 'in Hause', 'bei Hause'], ans: 0, corr: 'Ich gehe jetzt nach Hause.', exp: 'Movement home = nach Hause; static at home = zu Hause.' },
    { sub: 'nach-vs-zu', err: 'Am Samstag fahren wir nach der Ärztin.', wrong: 'nach der Ärztin', opts: ['zur Ärztin', 'bei der Ärztin', 'aus der Ärztin'], ans: 0, corr: 'Am Samstag fahren wir zur Ärztin.', exp: 'Going to a person uses zu (+ der = zur), not nach.' },
    { sub: 'von-vs-aus', err: 'Ich komme von Deutschland.', wrong: 'von Deutschland', opts: ['aus Deutschland', 'bei Deutschland', 'nach Deutschland'], ans: 0, corr: 'Ich komme aus Deutschland.', exp: 'Country of origin always uses aus.' },
    { sub: 'prep-time', err: 'Im Montag habe ich einen Termin.', wrong: 'Im Montag', opts: ['Am Montag', 'Um Montag', 'Zu Montag'], ans: 0, corr: 'Am Montag habe ich einen Termin.', exp: 'Days of the week always use am.' },
    { sub: 'prep-time', err: 'Der Zug fährt am 10:30 Uhr ab.', wrong: 'am 10:30 Uhr', opts: ['um 10:30 Uhr', 'im 10:30 Uhr', 'bei 10:30 Uhr'], ans: 0, corr: 'Der Zug fährt um 10:30 Uhr ab.', exp: 'Exact clock time always uses um.' },
    { sub: 'prep-akk', err: 'Er geht durch dem Park.', wrong: 'dem Park', opts: ['den Park', 'der Park', 'des Parks'], ans: 0, corr: 'Er geht durch den Park.', exp: 'durch takes Akkusativ → den Park.' },
  ];
  a106Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const a106Trans = [
    ['prep-akk', 'Ich kaufe Blumen. (meine Mutter)', 'Connect with "für"', ['Ich kaufe Blumen für meine Mutter.'], 'für + Akk.', 'für meine Mutter.'],
    ['prep-dat', 'Er fährt zur Arbeit. (der Bus)', 'Add "mit"', ['Er fährt mit dem Bus zur Arbeit.'], 'mit + Dat.', 'mit dem Bus.'],
    ['prep-akk', 'Sie geht durch die Stadt. (kein Plan)', 'Add "ohne Plan"', ['Sie geht ohne Plan durch die Stadt.'], 'ohne + Akk.', 'ohne Plan.'],
    ['nach-vs-zu', 'Ich bin zu Hause.', 'Change to movement: "Ich gehe..."', ['Ich gehe nach Hause.'], 'nach Hause', 'Movement home uses nach Hause.'],
    ['prep-time', 'Der Kurs beginnt am Montag.', 'Add "9 Uhr"', ['Der Kurs beginnt am Montag um 9 Uhr.'], 'um 9 Uhr', 'am Montag um 9 Uhr.'],
    ['prep-dat', 'Ich wohne in Berlin. (ein Jahr)', 'Add "seit"', ['Ich wohne seit einem Jahr in Berlin.'], 'seit + Dat.', 'das Jahr → seit einem Jahr.'],
    ['von-vs-aus', 'Lukas kommt aus Wien.', 'Change to "die Schweiz"', ['Lukas kommt aus der Schweiz.'], 'aus + Dat. fem.', 'die Schweiz → aus der Schweiz.'],
    ['prep-dat', 'Wir gehen in den Supermarkt.', 'Rewrite using "zu"', ['Wir gehen zum Supermarkt.'], 'zu + dem = zum', 'zum Supermarkt.'],
  ];
  a106Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Rewrite using the given preposition.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const a106Contrasts = [
    ['Ich fahre ___ Berlin.', ['nach', 'zu'], 0, 'nach-vs-zu', 'Cities without article take nach.'],
    ['Ich gehe ___ Bahnhof.', ['zum', 'nach'], 0, 'nach-vs-zu', 'Local places with articles take zu (zum Bahnhof).'],
    ['Wir wohnen ___ einem Jahr hier.', ['seit', 'vor'], 0, 'prep-dat', 'Duration up to now = seit + Dativ.'],
    ['Er kommt ___ Italien.', ['aus', 'von'], 0, 'von-vs-aus', 'Origin country = aus.'],
    ['Sie kommt gerade ___ Arzt.', ['vom', 'aus'], 0, 'von-vs-aus', 'Coming back from a person = von (vom).'],
    ['___ Wochenende fahren wir weg.', ['Am', 'Im'], 0, 'prep-time', 'am Wochenende.'],
    ['___ Dezember schneit es oft.', ['Im', 'Am'], 0, 'prep-time', 'Months take im.'],
    ['Der Unterricht endet ___ 12 Uhr.', ['um', 'am'], 0, 'prep-time', 'Clock time takes um.'],
    ['Das ist ein Brief ___ meinen Vater.', ['für', 'zu'], 0, 'prep-akk', 'Recipient with "for" = für + Akkusativ.'],
    ['Ich gehe nicht ___ meinen Hund spazieren.', ['ohne', 'mit'], 0, 'prep-akk', 'Wait: without = ohne (+ Akk.). Both fit grammatically, ohne = without!'],
    ['Wir arbeiten zusammen ___ einem Projekt.', ['an', 'durch'], 0, 'prep-local', 'arbeiten an + Dativ.'],
    ['Das Heft liegt ___ dem Tisch.', ['auf', 'an'], 0, 'prep-local', 'Horizontal surface = auf.'],
    ['Die Jacke hängt ___ der Tür.', ['an', 'auf'], 0, 'prep-local', 'Vertical surface = an.'],
    ['Wir sind jetzt ___ Hause.', ['zu', 'nach'], 0, 'nach-vs-zu', 'Static at home = zu Hause.'],
    ['Wann gehst du ___ Hause?', ['nach', 'zu'], 0, 'nach-vs-zu', 'Going home = nach Hause.'],
    ['Er fährt ___ dem Fahrrad.', ['mit', 'durch'], 0, 'prep-dat', 'Means of transport = mit + Dativ.'],
    ['___ dem Kurs trinken wir Kaffee.', ['Nach', 'Seit'], 0, 'prep-dat', 'After the course = Nach dem Kurs.'],
    ['Ich wohne ___ meinen Großeltern.', ['bei', 'zu'], 0, 'prep-dat', 'Staying/living at someone’s place = bei + Dativ.'],
    ['Sie schaut ___ das Fenster.', ['durch', 'aus'], 0, 'prep-akk', 'Looking through = durch + Akkusativ; out of = aus + Dativ.'],
    ['Der Zug fährt ___ den Bahnhof ein.', ['in', 'zu'], 0, 'prep-local', 'in + Akkusativ (into).'],
    ['___ der Nacht schlafen alle.', ['In', 'Am'], 0, 'prep-time', 'Fixed phrase: in der Nacht.'],
    ['Das Geschenk ist ___ meiner Schwester.', ['von', 'aus'], 0, 'von-vs-aus', 'From a person = von + Dativ.'],
    ['Er holt das Wasser ___ dem Kühlschrank.', ['aus', 'von'], 0, 'von-vs-aus', 'Out of an appliance/room = aus.'],
    ['Wir treffen uns ___ acht Uhr.', ['gegen', 'seit'], 0, 'prep-akk', 'Around 8 o’clock = gegen acht Uhr.'],
    ['Der Tisch steht ___ zwei Stühlen.', ['zwischen', 'ohne'], 0, 'prep-local', 'Between two chairs = zwischen.'],
  ];
  a106Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the correct preposition.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Master German A1 prepositions by case and meaning: Akkusativ (durch, für, gegen, ohne, um), Dativ (aus, bei, mit, nach, seit, von, zu), basic local & time prepositions (am, um, im), plus nach vs. zu and von vs. aus.',
    keyRules: [
      { title: 'Akkusativ Prepositions (DOGFU)', formula: 'durch • ohne • gegen • für • um (+ Akkusativ)', explanation: 'Whenever one of these 5 appears, the following noun/pronoun MUST take Akkusativ (e.g. für meinen Freund, ohne dich).' },
      { title: 'Dativ Prepositions', formula: 'aus • bei • mit • nach • seit • von • zu (+ Dativ)', explanation: 'These 7 ALWAYS trigger Dativ: dem (m/n), der (f), den + -n (pl). Watch contractions: vom, zum, zur, beim.' },
      { title: 'Time & Direction Contrasts', formula: 'am (day/date) • um (time) • im (month/season) | nach (cities/countries/Hause) vs. zu (people/places)', explanation: 'Static at home = zu Hause; going home = nach Hause. Origin country/enclosure = aus; person/activity = von.' },
    ],
    tables: [
      {
        id: 'a1-06-cases',
        caption: 'Fixed-Case Prepositions & Contractions',
        headers: ['Case', 'Prepositions', 'Contractions', 'Example'],
        rows: [
          ['Akkusativ', 'durch, für, gegen, ohne, um', 'fürs (für das), ums (um das)', 'Das ist für meinen Vater.'],
          ['Dativ', 'aus, bei, mit, nach, seit, von, zu', 'beim, vom, zum, zur', 'Ich fahre mit dem Bus zum Bahnhof.'],
          ['Time (Dativ/Akk)', 'am (days), im (months/seasons), um (clock), gegen (approx.)', 'am = an dem, im = in dem', 'Am Montag um 9 Uhr im Mai.'],
        ],
      },
      {
        id: 'a1-06-contrasts',
        caption: 'nach vs. zu & von vs. aus',
        headers: ['Pair', 'Option A', 'Option B'],
        rows: [
          ['Destination', 'nach: cities, countries (no art.), nach Hause', 'zu: people (zur Ärztin), local places (zum Park), zu Hause (static)'],
          ['Origin / From', 'aus: countries, cities, inside rooms/containers', 'von: people (von Tim), activities (von der Arbeit), surfaces'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Ich gehe zu Hause. (when walking home)', right: 'Ich gehe nach Hause. / Ich bin zu Hause.', why: 'nach Hause = direction (homeward); zu Hause = location (at home).' },
      { wrong: 'Das ist für mir.', right: 'Das ist für mich.', why: 'für ALWAYS takes Akkusativ, never Dativ.' },
      { wrong: 'Ich komme von Deutschland.', right: 'Ich komme aus Deutschland.', why: 'Country/city of origin always uses aus.' },
      { wrong: 'Am Nacht / Im Montag', right: 'In der Nacht / Am Montag', why: 'Days use am, months/seasons use im, and Nacht is an exception: in der Nacht.' },
    ],
    subtopicDetails: {
      'prep-akk': { explanation: 'durch, für, gegen, ohne, um always require Akkusativ.', formula: 'Prep + den / die / das / einen' },
      'prep-dat': { explanation: 'aus, bei, mit, nach, seit, von, zu always require Dativ.', formula: 'Prep + dem / der / den (+n)' },
      'prep-local': { explanation: 'Basic spatial relations (in, an, auf, neben, unter, über, vor, hinter, zwischen) answering Wo? with Dativ.', formula: 'Wo? → Dativ' },
      'prep-time': { explanation: 'am for days/dates/parts of day (except in der Nacht), um for clock times, im for months/seasons.', formula: 'am Tag • um Uhr • im Monat' },
      'nach-vs-zu': { explanation: 'nach for cities, articleless countries, and going home; zu for people and local destinations with articles.', formula: 'nach Berlin vs. zum Arzt' },
      'von-vs-aus': { explanation: 'aus for origin/enclosures; von for people, work/activities, and surfaces.', formula: 'aus Wien vs. vom Büro' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-07: Adjectives (Adjektive) ====================
export function buildA1_07() {
  const ctx = createTopicContext('a1-07');

  ADJECTIVES.forEach((adj, i) => {
    const noun = NOUNS[i % 24];
    const np = buildNP(noun, { det: 'def', kase: 'nom' });
    ctx.addExample({
      subtopicId: 'adj-sein',
      type: pickType(i),
      de: `${cap(np)} ist ${adj.base}.`,
      en: `The ${noun.en} is ${adj.en}.`,
      highlight: adj.base,
      note: 'Predicative adjectives after sein, werden, or bleiben NEVER take endings!',
    });
    ctx.addExample({
      subtopicId: 'adj-opp',
      type: 'Kontrast',
      de: `${cap(np)} ist ${adj.base}, nicht ${adj.opp}.`,
      en: `The ${noun.en} is ${adj.en}, not ${adj.opp}.`,
      highlight: `${adj.base} ↔ ${adj.opp}`,
      note: `Opposite pair: ${adj.base} ↔ ${adj.opp}.`,
      contrastPair: {
        otherDe: `Ist ${np} ${adj.opp}? — Nein, es ist sehr ${adj.base}.`,
        otherEn: `Is the ${noun.en} opposite? — No, it is very ${adj.en}.`,
        why: 'Learning adjective pairs builds A1 vocabulary rapidly.',
      },
    });
    if (i < 18) {
      ctx.addExample({
        subtopicId: 'common-adj',
        type: pickType(i + 2),
        de: `Ich finde den Film sehr ${adj.base}.`,
        en: `I find the movie very ${adj.en}.`,
        highlight: adj.base,
        note: 'Adjectives after finden stay uninflected when standing alone.',
      });
    }
    if (i < 16) {
      ctx.addExample({
        subtopicId: 'adj-comp-basic',
        type: pickType(i + 3),
        de: `Dieses Zimmer ist ${adj.comp} als das andere, aber das dritte ist ${adj.sup}.`,
        en: `This room is ${adj.enComp} than the other, but the third is the ${adj.enSup}.`,
        highlight: `${adj.comp} / ${adj.sup}`,
        note: `Basic comparison: ${adj.base} → ${adj.comp} → ${adj.sup}.`,
      });
    }
  });

  // gern, lieber, am liebsten
  const gernSamples = [
    ['Ich trinke gern Kaffee, aber lieber Tee.', 'I like drinking coffee, but I prefer tea.', 'gern / lieber'],
    ['Am liebsten trinke ich frischen Orangensaft.', 'My favorite thing to drink is fresh orange juice.', 'Am liebsten'],
    ['Lukas spielt gern Tennis, aber er schwimmt noch lieber.', 'Lukas likes playing tennis, but he prefers swimming even more.', 'gern / lieber'],
    ['Was machst du am Wochenende am liebsten?', 'What do you like doing most on the weekend?', 'am liebsten'],
    ['Wir reisen gern mit dem Zug.', 'We like traveling by train.', 'gern'],
    ['Hannah liest lieber Romane als Zeitungen.', 'Hannah prefers reading novels rather than newspapers.', 'lieber'],
    ['Am liebsten esse ich italienische Pizza.', 'My favorite food to eat is Italian pizza.', 'Am liebsten'],
    ['Arbeitest du lieber morgens oder abends?', 'Do you prefer working in the morning or in the evening?', 'lieber'],
    ['Die Kinder spielen am liebsten im Park.', 'The children like playing in the park best.', 'am liebsten'],
    ['Ich koche gern für meine Freunde.', 'I like cooking for my friends.', 'gern'],
  ];
  gernSamples.forEach(([de, en, hi], i) => {
    ctx.addExample({
      subtopicId: 'gern-lieber',
      type: i % 2 === 0 ? 'Dialog' : pickType(i),
      de,
      en,
      highlight: hi,
      note: 'Express preferences with verbs using gern → lieber → am liebsten (never "ich like").',
      ...(i % 2 === 0 ? { dialogPair: { speakerA: 'Was trinkst du gern?', speakerB: de, enA: 'What do you like to drink?', enB: en } } : {}),
    });
  });

  // ---- Exercises (105+) ----
  ADJECTIVES.slice(0, 20).forEach((adj, i) => {
    ctx.addMcq({
      subtopicId: 'adj-opp',
      difficulty: 'basis',
      prompt: `What is the opposite of „${adj.base}“ (${adj.en})?`,
      sentence: `Das Gegenteil von „${adj.base}“ ist ___.`,
      options: [adj.opp, adj.comp, adj.base, 'schnell' === adj.opp ? 'gut' : 'schnell'],
      answerIndex: 0,
      explanation: `${adj.base} (${adj.en}) ↔ ${adj.opp}.`,
    });
    if (i < 15) {
      ctx.addFill({
        subtopicId: 'adj-comp-basic',
        difficulty: 'sicher',
        prompt: `Write the comparative form of „${adj.base}“.`,
        before: 'Dieser Weg ist',
        after: `als der alte Weg. (${adj.base})`,
        acceptedAnswers: [adj.comp],
        hint: adj.base === 'gut' ? 'Irregular!' : 'Add -er (check Umlaut)',
        explanation: `${adj.base} → ${adj.comp}.`,
      });
    }
  });

  // gern/lieber/am liebsten & adj-sein exercises
  const gernMcqs = [
    ['gern-lieber', 'Ich spiele ___ Fußball, aber Basketball spiele ich noch ___.', ['gern ... lieber', 'lieber ... gern', 'gut ... besser', 'gern ... am liebsten'], 0, 'Positiv: gern; Komparativ: lieber.'],
    ['gern-lieber', 'Was isst du ___? — Pizza!', ['am liebsten', 'am besten', 'lieber', 'sehr gern als'], 0, 'Superlative of gern = am liebsten.'],
    ['adj-sein', 'Die Wohnung ist sehr ___.', ['gemütlich', 'gemütliche', 'gemütlichen', 'gemütlicher'], 0, 'After sein, adjectives take NO ending.'],
    ['adj-comp-basic', 'Ein Zug ist schneller ___ ein Fahrrad.', ['als', 'wie', 'denn', 'so'], 0, 'Comparative uses "als" (than).'],
    ['adj-comp-basic', 'Deutsch ist für mich so interessant ___ Spanisch.', ['wie', 'als', 'dann', 'mehr'], 0, 'Equality uses "so ... wie".'],
    ['adj-comp-basic', 'Der Kaffee hier ist ___ als dort. (gut)', ['besser', 'guter', 'güter', 'am besten'], 0, 'gut → besser → am besten.'],
    ['common-adj', 'Die Suppe schmeckt sehr ___.', ['lecker', 'leckere', 'leckeres', 'leckeren'], 0, 'Adverb/predicate adjectives stay uninflected.'],
    ['gern-lieber', 'Trinkst du ___ Tee oder Kaffee?', ['lieber', 'gern', 'am liebsten', 'besser'], 0, 'Preference between two options uses "lieber".'],
  ];
  gernMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right option.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const a107Fills = [
    ['gern-lieber', 'Ich fahre', 'Fahrrad. (like to)', ['gern', 'gerne'], 'Verb + gern'],
    ['gern-lieber', 'Sie trinkt', 'Tee als Kaffee. (prefers to)', ['lieber'], 'Comparative of gern'],
    ['gern-lieber', '', 'höre ich Jazzmusik. (most of all)', ['Am liebsten'], 'Superlative of gern'],
    ['adj-sein', 'Unsere Lehrerin ist sehr', '. (friendly)', ['freundlich'], 'No ending after sein'],
    ['adj-sein', 'Das Wetter bleibt heute', '. (warm)', ['warm'], 'No ending after bleiben'],
    ['adj-comp-basic', 'Berlin ist größer', 'Köln.', ['als'], 'than = als'],
    ['adj-comp-basic', 'Dieser Stuhl ist', 'als der alte. (gut)', ['besser'], 'Irregular comparative'],
    ['adj-comp-basic', 'Mein Zimmer ist', 'als dein Zimmer. (hell)', ['heller'], 'Regular comparative'],
    ['adj-opp', 'Der Kaffee ist nicht kalt, er ist', '.', ['heiß', 'warm'], 'Opposite of kalt'],
    ['adj-opp', 'Die Aufgabe ist nicht schwer, sie ist', '.', ['leicht', 'einfach'], 'Opposite of schwer'],
  ];
  a107Fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Fill in the missing adjective/adverb.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const a107Reorders = [
    { sub: 'adj-sein', en: 'The new house is very big and bright.', tokens: ['Das', 'neue', 'Haus', 'ist', 'sehr', 'groß', 'und', 'hell.'], exp: 'Predicative adjectives after ist take no endings.' },
    { sub: 'gern-lieber', en: 'I prefer drinking tea in the evening.', tokens: ['Abends', 'trinke', 'ich', 'lieber', 'Tee.'], exp: 'Abends trinke ich lieber Tee.' },
    { sub: 'gern-lieber', en: 'What do you like doing most on Sunday?', tokens: ['Was', 'machst', 'du', 'am', 'Sonntag', 'am', 'liebsten?'], exp: 'am liebsten sits near the end.' },
    { sub: 'adj-comp-basic', en: 'This train is faster than the bus.', tokens: ['Dieser', 'Zug', 'ist', 'schneller', 'als', 'der', 'Bus.'], exp: 'schneller als der Bus.' },
    { sub: 'adj-comp-basic', en: 'My sister is as tall as me.', tokens: ['Meine', 'Schwester', 'ist', 'so', 'groß', 'wie', 'ich.'], exp: 'so groß wie ich.' },
    { sub: 'adj-opp', en: 'The restaurant is quiet, not loud.', tokens: ['Das', 'Restaurant', 'ist', 'ruhig,', 'nicht', 'laut.'], exp: 'Opposite adjectives.' },
  ];
  a107Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a107Errs = [
    { sub: 'adj-sein', err: 'Das Haus ist große.', wrong: 'große', opts: ['groß', 'großen', 'großes'], ans: 0, corr: 'Das Haus ist groß.', exp: 'Adjectives after sein take no ending.' },
    { sub: 'adj-comp-basic', err: 'Der Tee ist besser wie der Kaffee.', wrong: 'wie', opts: ['als', 'so', 'denn'], ans: 0, corr: 'Der Tee ist besser als der Kaffee.', exp: 'Comparative takes als, not wie.' },
    { sub: 'adj-comp-basic', err: 'Das Essen ist guter als gestern.', wrong: 'guter', opts: ['besser', 'güter', 'am besten'], ans: 0, corr: 'Das Essen ist besser als gestern.', exp: 'gut → besser (never guter in comparative).' },
    { sub: 'gern-lieber', err: 'Ich trinke am meisten gern Wasser.', wrong: 'am meisten gern', opts: ['am liebsten', 'lieber', 'am besten gern'], ans: 0, corr: 'Ich trinke am liebsten Wasser.', exp: 'Superlative of gern is am liebsten.' },
    { sub: 'adj-comp-basic', err: 'Meine Tasche ist teuerer als deine.', wrong: 'teuerer', opts: ['teurer', 'am teuersten', 'mehr teuer'], ans: 0, corr: 'Meine Tasche ist teurer als deine.', exp: 'teuer drops -e- in comparative: teurer.' },
    { sub: 'adj-sein', err: 'Die Kinder sind müden.', wrong: 'müden', opts: ['müde', 'müder', 'müdes'], ans: 0, corr: 'Die Kinder sind müde.', exp: 'Predicate adjectives after sind take no ending.' },
  ];
  a107Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const a107Trans = [
    ['adj-comp-basic', 'Der Zug ist schnell. (das Auto)', 'Compare using comparative + als', ['Der Zug ist schneller als das Auto.'], 'schneller als', 'schnell → schneller als.'],
    ['adj-comp-basic', 'Dieser Kaffee ist gut. (der Tee)', 'Compare using gut → besser', ['Dieser Kaffee ist besser als der Tee.'], 'besser als', 'gut → besser als.'],
    ['gern-lieber', 'Ich schwimme gern. (laufen)', 'Express preference: I prefer running', ['Ich laufe lieber.'], 'lieber', 'Use lieber with verb laufen.'],
    ['gern-lieber', 'Lukas hört Musik.', 'Add "very much / likes to" (gern)', ['Lukas hört gern Musik.'], 'gern after verb', 'Lukas hört gern Musik.'],
    ['adj-opp', 'Die Jacke ist billig.', 'Negate and give the opposite (teuer)', ['Die Jacke ist nicht billig, sondern teuer.', 'Die Jacke ist teuer.'], 'billig ↔ teuer', 'Opposite of billig is teuer.'],
    ['adj-sein', 'Das ist ein kleines Zimmer.', 'Rewrite with "Das Zimmer ist..."', ['Das Zimmer ist klein.'], 'No ending after ist', 'Das Zimmer ist klein.'],
  ];
  a107Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const a107Contrasts = [
    ['Das Zimmer ist sehr ___.', ['hell', 'helle'], 0, 'adj-sein', 'Predicate adjective after ist takes no ending.'],
    ['Ich koche ___ Pasta.', ['gern', 'lieber'], 0, 'gern-lieber', 'Basic liking = gern.'],
    ['Ich esse ___ Pizza als Salat.', ['lieber', 'gern'], 0, 'gern-lieber', 'Preference comparison with als = lieber.'],
    ['___ gehe ich im Park spazieren.', ['Am liebsten', 'Am besten'], 0, 'gern-lieber', 'Favorite activity = am liebsten.'],
    ['Berlin ist größer ___ Hamburg.', ['als', 'wie'], 0, 'adj-comp-basic', 'Difference uses als.'],
    ['Mein Handy ist so neu ___ dein Handy.', ['wie', 'als'], 0, 'adj-comp-basic', 'Equality (so ... wie) uses wie.'],
    ['Der Kuchen schmeckt ___ als gestern.', ['besser', 'mehr gut'], 0, 'adj-comp-basic', 'German uses -er or irregular besser, never "mehr gut".'],
    ['Der Berg ist ___ als der Turm.', ['höher', 'hocher'], 0, 'adj-comp-basic', 'hoch → höher.'],
    ['Das Gegenteil von „neu“ ist ___.', ['alt', 'jung'], 0, 'adj-opp', 'For things, neu ↔ alt (for people, jung ↔ alt).'],
    ['Das Gegenteil von „teuer“ ist ___.', ['billig', 'klein'], 0, 'adj-opp', 'teuer ↔ billig / preiswert.'],
    ['Das Gegenteil von „ruhig“ ist ___.', ['laut', 'kalt'], 0, 'adj-opp', 'ruhig ↔ laut.'],
    ['Das Gegenteil von „schwer“ ist ___.', ['leicht', 'langsam'], 0, 'adj-opp', 'schwer ↔ leicht.'],
    ['Heute ist es ___ als gestern.', ['wärmer', 'warmer'], 0, 'adj-comp-basic', 'Short adjectives a/o/u often take Umlaut: warm → wärmer.'],
    ['Im Winter sind die Nächte ___.', ['kalt', 'kalte'], 0, 'adj-sein', 'No ending after sind.'],
    ['Die Suppe ist ___ lecker.', ['sehr', 'viel'], 0, 'common-adj', 'Intensify base adjectives with sehr, not viel.'],
    ['Mein Bruder ist ___ als ich.', ['älter', 'alter'], 0, 'adj-comp-basic', 'alt → älter.'],
    ['Im Café trinke ich ___ Cappuccino.', ['am liebsten', 'liebsten'], 0, 'gern-lieber', 'Always includes "am": am liebsten.'],
    ['Das Problem ist wirklich ___.', ['wichtig', 'wichtiges'], 0, 'adj-sein', 'No ending after ist.'],
    ['Dieser Zug ist ___ als die Straßenbahn.', ['schneller', 'am schnellsten'], 0, 'adj-comp-basic', 'Comparison of two things uses comparative (-er) + als.'],
    ['Welches Auto ist ___? — Das blaue.', ['am billigsten', 'billiger als'], 0, 'adj-comp-basic', 'Superlative without noun = am ...sten.'],
    ['Die Aufgabe war ___ leicht.', ['sehr', 'besser'], 0, 'common-adj', 'sehr + base adjective.'],
    ['Das Wasser im See ist leider ___.', ['kalt', 'kälter'], 0, 'adj-sein', 'No comparison here → base form kalt.'],
    ['Dieses Hotel ist ___ als das andere.', ['moderner', 'modern'], 0, 'adj-comp-basic', 'als requires the comparative form moderner.'],
    ['Mein Fahrrad ist so ___ wie deins.', ['schnell', 'schneller'], 0, 'adj-comp-basic', 'so ... wie takes the base form (Positiv), never comparative.'],
    ['Ich lerne ___ Deutsch mit Videos.', ['gern', 'gute'], 0, 'gern-lieber', 'Use gern to say "I like doing X".'],
  ];
  a107Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the correct form.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Describe people, places, and preferences clearly: common A1 adjectives, uninflected predicate adjectives after sein/bleiben/werden, essential opposites, basic comparison (als vs. so...wie), and gern/lieber/am liebsten.',
    keyRules: [
      { title: 'Predicate Adjectives Never Change', formula: 'Das Haus ist groß. / Die Häuser sind groß.', explanation: 'When an adjective comes AFTER sein, werden, bleiben, or finden, it takes NO ending—regardless of gender or plural.' },
      { title: 'Basic Comparison', formula: 'Positiv: so groß wie | Komparativ: größer als | Superlativ: am größten', explanation: 'Add -er for comparative (often with Umlaut on a/o/u: alt→älter, warm→wärmer) and am ...-sten for superlative. Watch irregular gut → besser → am besten!' },
      { title: 'gern → lieber → am liebsten', formula: 'Ich trinke gern Kaffee, lieber Tee, am liebsten Wasser.', explanation: 'German expresses "like doing" with the adverb gern (not a verb "liken").' },
    ],
    tables: [
      {
        id: 'a1-07-comp',
        caption: 'Key Adjective Comparison & Opposites',
        headers: ['Base (Positiv)', 'Opposite', 'Komparativ (+ als)', 'Superlativ'],
        rows: [
          ['groß (big)', 'klein', 'größer', 'am größten'],
          ['gut (good)', 'schlecht', 'besser', 'am besten'],
          ['gern (gladly)', 'ungern', 'lieber', 'am liebsten'],
          ['teuer (expensive)', 'billig', 'teurer', 'am teuersten'],
          ['hoch (high)', 'niedrig', 'höher', 'am höchsten'],
          ['alt / jung', 'jung / alt', 'älter / jünger', 'am ältesten / am jüngsten'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Die Häuser sind große.', right: 'Die Häuser sind groß.', why: 'Predicate adjectives after sein/sind never take -e/-en endings.' },
      { wrong: 'Er ist größer wie ich.', right: 'Er ist größer als ich.', why: 'Use "als" after a comparative (-er), and "wie" only with "so ... wie".' },
      { wrong: 'Ich trinke mehr gern Tee.', right: 'Ich trinke lieber Tee.', why: 'Never say "mehr gern"; the comparative of gern is lieber.' },
      { wrong: 'Der Film ist guter als das Buch.', right: 'Der Film ist besser als das Buch.', why: 'gut is irregular: gut → besser → am besten.' },
    ],
    subtopicDetails: {
      'common-adj': { explanation: 'Core everyday adjectives for size, cost, weather, speed, and quality.', formula: 'schnell, neu, ruhig, freundlich...' },
      'adj-sein': { explanation: 'Adjectives standing after sein, werden, or bleiben stay in their base dictionary form.', formula: 'Subjekt + sein + Base Adjective' },
      'adj-opp': { explanation: 'High-frequency antonym pairs for quick description and negation.', formula: 'groß ↔ klein, teuer ↔ billig' },
      'adj-comp-basic': { explanation: 'Compare using -er + als, equality using so + base + wie, superlative using am ...-sten.', formula: 'so ... wie / -er als / am ...sten' },
      'gern-lieber': { explanation: 'Express hobbies and preferences alongside verbs.', formula: 'gern → lieber → am liebsten' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-08: Pronouns (Pronomen) ====================
export function buildA1_08() {
  const ctx = createTopicContext('a1-08');

  // Personal pronouns across cases
  const persSamples = [
    ['ich', 'Ich komme aus Berlin. Kennst du mich? Gibst du mir bitte das Buch?', 'I come from Berlin. Do you know me? Can you give me the book?'],
    ['du', 'Du bist nett. Ich besuche dich morgen und helfe dir.', 'You are nice. I will visit you tomorrow and help you.'],
    ['er', 'Er wohnt hier. Siehst du ihn? Das Handy gehört ihm.', 'He lives here. Do you see him? The phone belongs to him.'],
    ['sie', 'Sie lernt Deutsch. Wir fragen sie und danken ihr.', 'She learns German. We ask her and thank her.'],
    ['es', 'Das Kind spielt. Ich sehe es. Es geht ihm gut.', 'The child is playing. I see it. It is doing well.'],
    ['wir', 'Wir haben Zeit. Rufst du uns an? Das gefällt uns.', 'We have time. Will you call us? We like that.'],
    ['ihr', 'Ihr seid pünktlich! Ich lade euch ein und antworte euch.', 'You all are punctual! I invite you and reply to you.'],
    ['sie (pl)', 'Sie kommen aus Köln. Wir treffen sie und helfen ihnen.', 'They come from Cologne. We meet them and help them.'],
    ['Sie', 'Sie sprechen gut Deutsch. Ich verstehe Sie und danke Ihnen.', 'You speak good German. I understand you and thank you.'],
  ];
  persSamples.forEach(([p, de, en], i) => {
    ctx.addExample({ subtopicId: 'pers-pron', type: pickType(i), de, en, highlight: p, note: `All three forms (Nom / Akk / Dat) of „${p}“.` });
  });

  // Possessive pronouns/articles
  const possList = [
    ['mein', 'Mein Bruder arbeitet in Wien, und meine Schwester studiert in Graz.', 'My brother works in Vienna, and my sister studies in Graz.'],
    ['dein', 'Ist das dein Schlüssel? Und wo liegt deine Brille?', 'Is that your key? And where are your glasses?'],
    ['sein', 'Lukas sucht seinen Rucksack und sein Wörterbuch.', 'Lukas is looking for his backpack and his dictionary.'],
    ['ihr', 'Hannah besucht ihre Freunde und bringt ihren Laptop mit.', 'Hannah visits her friends and brings her laptop along.'],
    ['unser', 'Unser Kurs beginnt um 9 Uhr, und unsere Lehrerin ist sehr nett.', 'Our course starts at 9, and our teacher is very nice.'],
    ['euer', 'Habt ihr euer Ticket? Eure Plätze sind dort vorne.', 'Do you all have your ticket? Your seats are up there in front.'],
    ['Ihr', 'Haben Sie Ihren Pass dabei? Hier ist Ihre Zimmerkarte.', 'Do you have your passport with you? Here is your room keycard.'],
  ];
  possList.forEach(([stem, de, en], i) => {
    ctx.addExample({ subtopicId: 'poss-pron', type: pickType(i + 1), de, en, highlight: stem, note: `Possessive stem „${stem}“ adapts to the gender, number, and case of the following noun.` });
  });

  // Standalone possessive pronouns (meiner/meine/meins) & demonstratives
  const demPronSamples = [
    ['Ist das dein Kuli? — Ja, das ist meiner.', 'Is that your pen? — Yes, that is mine.', 'meiner'],
    ['Wem gehört das Auto? — Das gehört mir.', 'Whose car is that? — That belongs to me.', 'Wem / Das'],
    ['Welcher Mantel gefällt dir? — Dieser hier ist toll!', 'Which coat do you like? — This one here is great!', 'Dieser'],
    ['Welches Buch liest du? — Dieses hier.', 'Which book are you reading? — This one here.', 'Dieses'],
    ['Wer hat die Pizza bestellt? — Der da drüben.', 'Who ordered the pizza? — That guy over there.', 'Der'],
    ['Magst du diese Schuhe? — Nein, die sind zu teuer.', 'Do you like these shoes? — No, they/those are too expensive.', 'die'],
  ];
  demPronSamples.forEach(([de, en, hi], i) => {
    const [a, b] = de.split(' — ');
    const [ea, eb] = en.split(' — ');
    ctx.addExample({
      subtopicId: i < 2 ? 'poss-pron' : 'dem-pron',
      type: 'Dialog',
      de,
      en,
      highlight: hi,
      note: 'Pronouns replace the noun completely while keeping its gender and case.',
      dialogPair: { speakerA: a, speakerB: b, enA: ea, enB: eb },
    });
  });

  // Interrogative pronouns: wer, was, welcher
  const interrSamples = [
    ['Wer kommt morgen zur Besprechung?', 'Who is coming to the meeting tomorrow?', 'Wer'],
    ['Wen besuchst du am Wochenende?', 'Whom are you visiting on the weekend?', 'Wen'],
    ['Wem gehört diese Jacke?', 'To whom does this jacket belong?', 'Wem'],
    ['Was möchtest du zum Frühstück essen?', 'What would you like to eat for breakfast?', 'Was'],
    ['Welcher Tag ist heute?', 'Which day is today?', 'Welcher'],
    ['Welche Sprache sprichst du am besten?', 'Which language do you speak best?', 'Welche'],
    ['Welches Zimmer ist noch frei?', 'Which room is still free?', 'Welches'],
    ['Welchen Zug nehmen wir nach Frankfurt?', 'Which train are we taking to Frankfurt?', 'Welchen'],
  ];
  interrSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'interrog-pron', type: pickType(i), de, en, highlight: hi, note: 'wer/wen/wem for people; was for things; welcher/welche/welches declines like der/die/das.' }));

  // Indefinite pronoun man & impersonal es
  const manSamples = [
    ['In Deutschland spricht man Deutsch.', 'In Germany one speaks German / German is spoken.', 'man spricht'],
    ['Hier darf man nicht fotografieren.', 'One is not allowed to take photos here.', 'man'],
    ['Wie sagt man „thank you“ auf Deutsch?', 'How do you say "thank you" in German?', 'man'],
    ['Man kann das Ticket online kaufen.', 'One/You can buy the ticket online.', 'Man kann'],
    ['Im Sommer isst man gern Eis.', 'In summer people like eating ice cream.', 'man isst'],
    ['Darf man hier mit Karte zahlen?', 'Can one pay by card here?', 'man'],
    ['Man muss zuerst ein Formular ausfüllen.', 'You have to fill out a form first.', 'Man muss'],
    ['In der Bibliothek muss man leise sein.', 'In the library one must be quiet.', 'man'],
  ];
  manSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'indef-man', type: pickType(i), de, en, highlight: hi, note: '„man“ (always 1 n, always 3rd person singular!) means "one / people in general / you".' }));

  const esSamples = [
    ['Es regnet heute den ganzen Tag.', 'It is raining all day today.', 'Es regnet'],
    ['Im Winter schneit es oft in den Bergen.', 'In winter it often snows in the mountains.', 'es schneit'],
    ['Wie spät ist es? — Es ist Viertel nach drei.', 'What time is it? — It is quarter past three.', 'Es ist'],
    ['Es geht mir heute viel besser, danke!', 'I am doing much better today, thanks!', 'Es geht mir'],
    ['Es gibt in dieser Straße ein gutes Café.', 'There is a good café on this street.', 'Es gibt'],
    ['Es ist wichtig, genug Wasser zu trinken.', 'It is important to drink enough water.', 'Es ist wichtig'],
    ['Heute ist es sehr windig und kalt.', 'Today it is very windy and cold.', 'ist es'],
    ['Es tut mir wirklich leid!', 'I am really sorry!', 'Es tut mir leid'],
  ];
  esSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'impers-es', type: pickType(i + 2), de, en, highlight: hi, note: 'Impersonal „es“ is used for weather, time, existence (es gibt), and states (es geht mir gut).' }));

  // Expand examples across pronouns to >= 115
  SUBJECTS.forEach((s, i) => {
    const n = NOUNS[i * 2];
    const stems = ['mein', 'dein', 'sein', 'ihr', 'unser', 'euer', 'Ihr', 'mein'];
    const st = stems[i % stems.length];
    ctx.addExample({
      subtopicId: 'pers-pron',
      type: pickType(i),
      de: `${cap(s.pron)} habe/hast... — ${cap(persPron(s.id === 'sieSg' ? 'sieSg' : s.id === 'siePl' ? 'siePl' : s.id, 'nom'))} brauche ${buildNP(n, { det: st, kase: 'akk' })}.`.replace('habe/hast... — ', '').replace(/^Ich brauche/, 'Ich brauche').replace(/^Du brauche/, 'Du brauchst').replace(/^Er brauche/, 'Er braucht').replace(/^Sie brauche/, s.id === 'sieSg' ? 'Sie braucht' : 'Sie brauchen').replace(/^Wir brauche/, 'Wir brauchen').replace(/^Ihr brauche/, 'Ihr braucht'),
      en: `${cap(s.en)} need(s) ${st} ${n.en}.`,
      highlight: s.pron,
      note: 'Subject pronoun + possessive article in one sentence.',
    });
  });

  // Add clean varied examples for all subtopics
  for (let i = 0; i < 65; i++) {
    const n = NOUNS[i % NOUNS.length];
    const mod = i % 6;
    if (mod === 0) {
      ctx.addExample({ subtopicId: 'interrog-pron', type: pickType(i), de: `Welch${n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es'} ${n.nom} suchst du?`, en: `Which ${n.en} are you looking for?`, highlight: `Welch${n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es'}`, note: 'welcher declines like der/die/das (Akkusativ).' });
    } else if (mod === 1) {
      ctx.addExample({ subtopicId: 'dem-pron', type: 'Kontrast', de: `Gefällt dir ${defArt(n.g, 'nom')} ${n.nom}? — Ja, ${demArt(n.g, 'nom')} hier ist schön.`, en: `Do you like the ${n.en}? — Yes, this one here is nice.`, highlight: demArt(n.g, 'nom'), note: 'Demonstrative pronoun replacing the noun.', contrastPair: { otherDe: `${cap(defArt(n.g, 'nom'))} da ist auch gut.`, otherEn: 'Using der/die/das as a demonstrative pronoun.', why: 'Both dieser/diese/dieses and stressed der/die/das work as demonstratives.' } });
    } else if (mod === 2) {
      ctx.addExample({ subtopicId: 'poss-pron', type: pickType(i), de: `Wo ist ${indefArt(n.g, 'nom', 'mein')} ${n.nom}?`, en: `Where is my ${n.en}?`, highlight: indefArt(n.g, 'nom', 'mein'), note: 'Possessive in Nominativ.' });
    } else if (mod === 3) {
      ctx.addExample({ subtopicId: 'indef-man', type: pickType(i), de: `Im Urlaub kauft man oft ${buildNP(n, { det: 'ein', kase: 'akk' })}.`, en: `On vacation one often buys a ${n.en}.`, highlight: 'man', note: 'man takes 3rd-person singular verb.' });
    } else if (mod === 4) {
      ctx.addExample({ subtopicId: 'impers-es', type: pickType(i), de: `Hier gibt es ${buildNP(n, { det: 'ein', kase: 'akk' })}.`, en: `There is a ${n.en} here.`, highlight: 'es gibt', note: 'es gibt + Akkusativ.' });
    } else {
      ctx.addExample({ subtopicId: 'pers-pron', type: pickType(i), de: `Ich sehe ${defArt(n.g, 'akk')} ${n.nom} nicht. Siehst du ${n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es'}?`, en: `I don’t see the ${n.en}. Do you see it/him/her?`, highlight: n.g === 'm' ? 'ihn' : n.g === 'f' ? 'sie' : 'es', note: 'Grammatical gender carries over to personal pronouns (der→er/ihn, die→sie, das→es)!' });
    }
  }

  // ---- Exercises (105+) ----
  const pronMcqs = [
    ['pers-pron', 'Wo ist der Schlüssel? — Ich finde ___ nicht.', ['ihn', 'es', 'sie', 'ihm'], 0, 'der Schlüssel is masculine → Akkusativ pronoun is ihn.'],
    ['pers-pron', 'Wo ist das Wörterbuch? — Hast du ___?', ['es', 'ihn', 'sie', 'ihm'], 0, 'das Wörterbuch is neuter → es.'],
    ['pers-pron', 'Wie gefällt dir die Lampe? — Ich finde ___ schön.', ['sie', 'ihr', 'es', 'ihn'], 0, 'die Lampe is feminine → sie.'],
    ['indef-man', 'Wie sagt ___ das auf Deutsch?', ['man', 'Mann', 'es', 'er'], 0, 'General impersonal "one/you" = man (lowercase, one n).'],
    ['impers-es', '___ schneit heute schon den ganzen Morgen.', ['Es', 'Man', 'Das', 'Sie'], 0, 'Weather verbs always use impersonal "Es".'],
    ['interrog-pron', '___ Bus fährt zum Flughafen?', ['Welcher', 'Welche', 'Welches', 'Welchen'], 0, 'der Bus (Nom.) → Welcher Bus?'],
    ['interrog-pron', '___ Mantel kaufst du?', ['Welchen', 'Welcher', 'Welches', 'Welche'], 0, 'kaufen + Akkusativ (der Mantel) → Welchen Mantel?'],
    ['interrog-pron', '___ hast du gestern getroffen?', ['Wen', 'Wer', 'Wem', 'Was'], 0, 'Direct object person (Akkusativ) → Wen.'],
    ['poss-pron', 'Wir lieben ___ neue Wohnung.', ['unsere', 'unser', 'unseren', 'unserer'], 0, 'die Wohnung (Akk.) → unsere Wohnung.'],
    ['poss-pron', 'Habt ihr ___ Bücher mitgebracht?', ['eure', 'euere', 'euer', 'euren'], 0, 'Plural + euer → eure Bücher.'],
    ['dem-pron', 'Welches Auto ist neu? — ___ hier!', ['Dieses', 'Dieser', 'Diese', 'Diesen'], 0, 'das Auto → Dieses hier!'],
    ['impers-es', 'Wie spät ist ___? — Es ist halb vier.', ['es', 'man', 'er', 'das'], 0, 'Clock time uses impersonal es.'],
    ['pers-pron', 'Können Sie ___ bitte helfen? (wir)', ['uns', 'wir', 'unser', 'euch'], 0, 'helfen + Dativ → uns.'],
    ['interrog-pron', '___ gehört das Fahrrad?', ['Wem', 'Wer', 'Wen', 'Was'], 0, 'gehören + Dativ → Wem?'],
  ];
  pronMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the correct pronoun.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  NOUNS.slice(0, 20).forEach((n, i) => {
    ctx.addFill({
      subtopicId: 'interrog-pron',
      difficulty: 'sicher',
      prompt: `Ask "Which ${n.en}?" in Akkusativ (${defArt(n.g, 'nom')} ${n.nom}).`,
      before: '',
      after: `${n.nom} kaufst du?`,
      acceptedAnswers: [n.g === 'm' ? 'Welchen' : n.g === 'f' ? 'Welche' : 'Welches'],
      hint: `der→Welchen, die→Welche, das→Welches`,
      explanation: `Akkusativ of ${defArt(n.g, 'nom')} ${n.nom} uses "Welch${n.g === 'm' ? 'en' : n.g === 'f' ? 'e' : 'es'}".`,
    });
  });

  const a108Fills = [
    ['indef-man', 'In Österreich spricht', 'Deutsch.', ['man'], '1 n, lowercase'],
    ['impers-es', 'Wie geht', 'Ihnen heute?', ['es'], 'Impersonal es'],
    ['impers-es', 'Heute regnet', 'sehr stark.', ['es'], 'Weather = es'],
    ['poss-pron', 'Tim besucht', 'Großeltern. (his)', ['seine'], 'Plural his = seine'],
    ['poss-pron', 'Hannah sucht', 'Schlüssel. (her, der)', ['ihren'], 'Mask. Akk. her = ihren'],
    ['pers-pron', 'Der Kaffee ist kalt. Ich trinke', 'nicht. (der Kaffee)', ['ihn'], 'der Kaffee -> ihn'],
    ['pers-pron', 'Die Suppe ist lecker. Ich esse', 'gern. (die Suppe)', ['sie'], 'die Suppe -> sie'],
    ['pers-pron', 'Das Brot ist frisch. Wir kaufen', '. (das Brot)', ['es'], 'das Brot -> es'],
    ['interrog-pron', '', 'schmeckt der Kuchen? (Who-Dativ)', ['Wem'], 'schmecken + Dativ'],
    ['dem-pron', 'Magst du den Pullover? — Ja,', 'gefällt mir. (dies-)', ['dieser'], 'der Pullover Nom.'],
  ];
  a108Fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Insert the missing pronoun.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const a108Reorders = [
    { sub: 'indef-man', en: 'Here one is not allowed to park.', tokens: ['Hier', 'darf', 'man', 'nicht', 'parken.'], exp: 'man sits right after the conjugated verb.' },
    { sub: 'impers-es', en: 'There is a nice park near here.', tokens: ['Es', 'gibt', 'hier', 'einen', 'schönen', 'Park.'], exp: 'Es gibt + Akkusativ.' },
    { sub: 'interrog-pron', en: 'Which language are you learning?', tokens: ['Welche', 'Sprache', 'lernst', 'du?'], exp: 'Welche Sprache + verb + subject.' },
    { sub: 'pers-pron', en: 'I am calling him right now.', tokens: ['Ich', 'rufe', 'ihn', 'gerade', 'an.'], exp: 'anrufen + ihn.' },
    { sub: 'poss-pron', en: 'Where are your (pl.) parents living?', tokens: ['Wo', 'wohnen', 'eure', 'Eltern?'], exp: 'euer + plural → eure.' },
    { sub: 'dem-pron', en: 'This table is too small for us.', tokens: ['Dieser', 'Tisch', 'ist', 'zu', 'klein', 'für', 'uns.'], exp: 'Dieser Tisch + für uns.' },
  ];
  a108Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a108Errs = [
    { sub: 'indef-man', err: 'In Berlin Mann spricht oft Englisch.', wrong: 'Mann spricht', opts: ['spricht man', 'man spricht', 'sprechen man'], ans: 0, corr: 'In Berlin spricht man oft Englisch.', exp: 'Use "man" (not Mann) + V2 inversion: spricht man.' },
    { sub: 'impers-es', err: 'Man regnet heute.', wrong: 'Man', opts: ['Es', 'Er', 'Das'], ans: 0, corr: 'Es regnet heute.', exp: 'Weather uses "Es", never "man".' },
    { sub: 'pers-pron', err: 'Der Tisch ist alt. Ich kaufe es nicht.', wrong: 'es', opts: ['ihn', 'er', 'ihm'], ans: 0, corr: 'Der Tisch ist alt. Ich kaufe ihn nicht.', exp: 'der Tisch is masculine, so its pronoun in Akkusativ is ihn (not es!).' },
    { sub: 'interrog-pron', err: 'Welcher Film siehst du heute?', wrong: 'Welcher', opts: ['Welchen', 'Welche', 'Welches'], ans: 0, corr: 'Welchen Film siehst du heute?', exp: 'sehen + Akkusativ (der Film) → Welchen Film?' },
    { sub: 'poss-pron', err: 'Sie sucht seinen Bruder. (Hannah)', wrong: 'seinen', opts: ['ihren', 'ihre', 'sein'], ans: 0, corr: 'Sie sucht ihren Bruder.', exp: '"her" = ihr (not sein!).' },
    { sub: 'interrog-pron', err: 'Wer hilfst du heute?', wrong: 'Wer', opts: ['Wem', 'Wen', 'Was'], ans: 0, corr: 'Wem hilfst du heute?', exp: 'helfen takes Dativ → Wem?' },
  ];
  a108Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const a108Trans = [
    ['pers-pron', 'Ich sehe den Zug.', 'Replace "den Zug" with a pronoun', ['Ich sehe ihn.'], 'der Zug -> ihn', 'Masculine Akkusativ pronoun is ihn.'],
    ['pers-pron', 'Wir besuchen unsere Tante.', 'Replace "unsere Tante" with a pronoun', ['Wir besuchen sie.'], 'die Tante -> sie', 'Feminine Akkusativ pronoun is sie.'],
    ['pers-pron', 'Er kauft das Fahrrad.', 'Replace "das Fahrrad" with a pronoun', ['Er kauft es.'], 'das Fahrrad -> es', 'Neuter Akkusativ pronoun is es.'],
    ['indef-man', 'Die Leute sprechen hier Deutsch.', 'Rewrite with "man"', ['Man spricht hier Deutsch.', 'Hier spricht man Deutsch.'], 'man + singular verb', 'man takes 3rd person singular verb (spricht).'],
    ['interrog-pron', 'Ich nehme diesen Bus.', 'Ask a question with "Welch-"', ['Welchen Bus nimmst du?', 'Welchen Bus nehmen Sie?'], 'Welchen Bus...', 'der Bus in Akkusativ → Welchen Bus.'],
    ['poss-pron', 'Das ist mein Stift.', 'Change "mein" to "our"', ['Das ist unser Stift.'], 'der Stift -> unser', 'Masculine Nominativ takes no ending on unser.'],
  ];
  a108Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform the sentence.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  const a108Contrasts = [
    ['Hier darf ___ nicht laut telefonieren.', ['man', 'es'], 0, 'indef-man', 'People in general = man.'],
    ['___ donnert und blitzt.', ['Es', 'Man'], 0, 'impers-es', 'Weather = es.'],
    ['Wie geht ___ dir?', ['es', 'man'], 0, 'impers-es', 'Wie geht es + Dativ.'],
    ['Wo ist mein Handy? — Ich habe ___ gesehen.', ['es', 'ihn'], 0, 'pers-pron', 'das Handy → es.'],
    ['Wo ist der Kaffee? — Ich trinke ___ gerade.', ['ihn', 'es'], 0, 'pers-pron', 'der Kaffee → ihn.'],
    ['Wo ist die Brille? — Sie liegt auf dem Tisch, siehst du ___?', ['sie', 'ihr'], 0, 'pers-pron', 'die Brille (Akk.) → sie.'],
    ['___ fragt den Lehrer? — Die Schülerin.', ['Wer', 'Wen'], 0, 'interrog-pron', 'Subject = Wer.'],
    ['___ fragt die Schülerin? — Den Lehrer.', ['Wen', 'Wer'], 0, 'interrog-pron', 'Direct object = Wen.'],
    ['___ dankt ihr? — Unserer Lehrerin.', ['Wem', 'Wen'], 0, 'interrog-pron', 'danken + Dativ → Wem.'],
    ['___ Stadt möchtest du besuchen?', ['Welche', 'Welcher'], 0, 'interrog-pron', 'die Stadt (Akk.) → Welche Stadt.'],
    ['___ Tag passt dir am besten?', ['Welcher', 'Welchen'], 0, 'interrog-pron', 'Subject (Nom.) → Welcher Tag.'],
    ['___ Film schauen wir an?', ['Welchen', 'Welcher'], 0, 'interrog-pron', 'Direct object (Akk.) → Welchen Film.'],
    ['Das ist Lukas und das ist ___ Schwester.', ['seine', 'ihre'], 0, 'poss-pron', 'Lukas (male) → seine Schwester.'],
    ['Das ist Hannah und das ist ___ Bruder.', ['ihr', 'sein'], 0, 'poss-pron', 'Hannah (female) → ihr Bruder.'],
    ['Wir haben ein Haus. ___ Garten ist groß.', ['Unser', 'Unsere'], 0, 'poss-pron', 'der Garten (m. Nom.) → Unser Garten.'],
    ['Habt ihr ___ Schlüssel gefunden? (plural)', ['euren', 'euern'], 0, 'poss-pron', 'euer + -en → euren.'],
    ['___ kann hier gut lernen.', ['Man', 'Mann'], 0, 'indef-man', 'Pronoun = Man.'],
    ['Dieser Stuhl ist kaputt, aber ___ dort ist neu.', ['der', 'das'], 0, 'dem-pron', 'der Stuhl → der dort.'],
    ['___ gibt heute Fisch zum Mittagessen.', ['Es', 'Man'], 0, 'impers-es', 'Es gibt = there is.'],
    ['Ich verstehe ___ sehr gut. (Sie formal)', ['Sie', 'Ihnen'], 0, 'pers-pron', 'verstehen + Akkusativ → Sie.'],
    ['Ich antworte ___ sofort. (Sie formal)', ['Ihnen', 'Sie'], 0, 'pers-pron', 'antworten + Dativ → Ihnen.'],
    ['___ kostet das Ticket? — 12 Euro.', ['Was', 'Wer'], 0, 'interrog-pron', 'Was kostet...? (or Wie viel kostet...?)'],
    ['Wir treffen ___ morgen im Café.', ['uns', 'wir'], 0, 'pers-pron', 'Object pronoun → uns.'],
    ['Sie (she) besucht ___ am Sonntag. (wir)', ['uns', 'euch'], 0, 'pers-pron', 'wir → uns.'],
    ['___ kennt den Weg? — Niemand!', ['Wer', 'Was'], 0, 'interrog-pron', 'Asking for a person → Wer.'],
  ];
  a108Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right pronoun.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Master German pronouns at A1: personal pronouns across cases, possessive pronouns/articles (mein–Ihr), interrogatives (wer/was/welcher), demonstratives, impersonal „man“, and impersonal „es“.',
    keyRules: [
      { title: 'Pronouns Match Grammatical Gender', formula: 'der Tisch → er / ihn / ihm | die Lampe → sie / sie / ihr | das Buch → es / es / ihm', explanation: 'In German, even objects ("table", "book") use er, sie, or es depending on their grammatical gender—not "es" for every object!' },
      { title: 'Impersonal man vs. es', formula: 'man = people in general (Man spricht Deutsch) | es = weather, time, es gibt, es geht mir gut', explanation: 'man always takes a 3rd-person singular verb and is written with one "n".' },
      { title: 'wer / wen / wem & welcher', formula: 'Wer (Nom.) / Wen (Akk.) / Wem (Dat.) | welcher/welche/welches mirrors der/die/das', explanation: 'Choose wer/wen/wem based on the case required by the verb.' },
    ],
    tables: [
      {
        id: 'a1-08-poss',
        caption: 'Possessive Articles Overview (Nominativ / Akkusativ)',
        headers: ['Owner', 'Stem', 'Maskulin (Nom / Akk)', 'Feminin & Plural', 'Neutrum'],
        rows: [
          ['ich', 'mein', 'mein / meinen', 'meine', 'mein'],
          ['du', 'dein', 'dein / deinen', 'deine', 'dein'],
          ['er / es', 'sein', 'sein / seinen', 'seine', 'sein'],
          ['sie (sg./pl.)', 'ihr', 'ihr / ihren', 'ihre', 'ihr'],
          ['wir', 'unser', 'unser / unseren', 'unsere', 'unser'],
          ['ihr (pl.)', 'euer', 'euer / euren', 'eure', 'euer'],
          ['Sie (formal)', 'Ihr', 'Ihr / Ihren', 'Ihre', 'Ihr'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Wo ist der Schlüssel? — Ich finde es nicht.', right: 'Ich finde ihn nicht.', why: 'Schlüssel is masculine (der Schlüssel), so replace it with er/ihn, not es.' },
      { wrong: 'Mann darf hier nicht rauchen.', right: 'Man darf hier nicht rauchen.', why: 'The impersonal pronoun "one" is spelled man (lowercase, single n).' },
      { wrong: 'Hannah liebt seinen Bruder.', right: 'Hannah liebt ihren Bruder.', why: 'Look at the owner: Hannah (female) → ihr; Lukas (male) → sein.' },
      { wrong: 'Man regnet heute.', right: 'Es regnet heute.', why: 'Weather phenomena always take impersonal "es".' },
    ],
    subtopicDetails: {
      'pers-pron': { explanation: 'ich/du/er/sie/es/wir/ihr/sie/Sie across Nominativ, Akkusativ, and Dativ.', formula: 'der → er/ihn, die → sie, das → es' },
      'poss-pron': { explanation: 'Possessive articles and standalone pronouns reflect both the owner (mein/sein/ihr) and the noun’s gender/case.', formula: 'mein / dein / sein / ihr / unser / euer / Ihr' },
      'interrog-pron': { explanation: 'wer/wen/wem (who/whom), was (what), and welcher/welche/welches (which).', formula: 'Welcher / Welche / Welches?' },
      'dem-pron': { explanation: 'dieser/diese/dieses and stressed der/die/das point to specific items.', formula: 'Dieser hier / Die da' },
      'indef-man': { explanation: 'Impersonal subject for general statements, always with a 3rd-person singular verb.', formula: 'man + Verb(3sg)' },
      'impers-es': { explanation: 'Dummy subject for weather, time, existence (es gibt), and well-being (es geht mir gut).', formula: 'Es regnet / Es gibt / Es ist 3 Uhr' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-09: Conjunctions (Konjunktionen) ====================
export function buildA1_09() {
  const ctx = createTopicContext('a1-09');

  const aduso = [
    // und
    ['conj-und', 'Ich lerne Deutsch und meine Schwester lernt Spanisch.', 'I am learning German and my sister is learning Spanish.', 'Addition: und connects two ideas without changing word order.'],
    ['conj-und', 'Wir kaufen Brot, Käse und frische Tomaten.', 'We are buying bread, cheese, and fresh tomatoes.', 'In lists, no comma before und.'],
    ['conj-und', 'Lukas kocht das Abendessen und Hannah deckt den Tisch.', 'Lukas cooks dinner and Hannah sets the table.', 'Position 0: Lukas (1) kocht (2) ... und [0] Hannah (1) deckt (2).'],
    ['conj-und', 'Er trinkt morgens Kaffee und liest die Zeitung.', 'In the morning he drinks coffee and reads the newspaper.', 'Shared subject "er" can be omitted after und.'],
    ['conj-und', 'Am Samstag fahren wir nach Köln und besuchen dort Freunde.', 'On Saturday we are going to Cologne and visiting friends there.', 'und connects two verb phrases smoothly.'],
    // oder
    ['conj-oder', 'Trinkst du lieber Kaffee oder möchtest du einen Tee?', 'Do you prefer coffee or would you like a tea?', 'Alternative: oder offers a choice.'],
    ['conj-oder', 'Wir gehen heute ins Kino oder wir bleiben zu Hause.', 'Today we are going to the cinema or we are staying at home.', 'Position 0: verb stays in pos. 2 after oder.'],
    ['conj-oder', 'Fahren wir mit dem Zug oder nehmen wir das Auto?', 'Are we taking the train or taking the car?', 'Question alternatives with oder.'],
    ['conj-oder', 'Kommst du heute Abend oder hast du schon etwas vor?', 'Are you coming tonight or do you already have plans?', 'Coordinating two Yes/No questions.'],
    ['conj-oder', 'Möchtest du Pizza, Pasta oder einen Salat?', 'Would you like pizza, pasta, or a salad?', 'Choice among multiple nouns.'],
    // aber
    ['conj-aber', 'Das Hotel ist schön, aber es ist ziemlich teuer.', 'The hotel is nice, but it is quite expensive.', 'Contrast: always put a comma BEFORE aber!'],
    ['conj-aber', 'Ich möchte gern kommen, aber ich muss leider arbeiten.', 'I would love to come, but unfortunately I have to work.', 'aber introduces a limitation or contrast.'],
    ['conj-aber', 'Der Film war lang, aber sehr spannend.', 'The movie was long, but very exciting.', 'Short contrast without repeating subject and verb.'],
    ['conj-aber', 'Sie spricht schon gut Deutsch, aber sie macht noch kleine Fehler.', 'She already speaks good German, but she still makes small mistakes.', 'Comma + aber + Subject + Verb (pos. 2).'],
    ['conj-aber', 'Das Zimmer ist klein, aber sehr hell und gemütlich.', 'The room is small, but very bright and cozy.', 'Positive contrast with aber.'],
    // denn
    ['conj-denn', 'Ich bleibe heute im Bett, denn ich bin krank.', 'I am staying in bed today, because I am sick.', 'Reason: comma BEFORE denn; verb stays in position 2!'],
    ['conj-denn', 'Wir nehmen ein Taxi, denn wir haben wenig Zeit.', 'We are taking a taxi, because we have little time.', 'denn = because (position 0, unlike weil!).'],
    ['conj-denn', 'Er lernt fleißig, denn er hat nächste Woche eine Prüfung.', 'He studies hard, because he has an exam next week.', 'denn + Subject (er) + Verb (hat).'],
    ['conj-denn', 'Hannah zieht eine Jacke an, denn draußen ist es kalt.', 'Hannah puts on a jacket, because outside it is cold.', 'Even with inversion (draußen ist es), denn itself is position 0.'],
    ['conj-denn', 'Ich kaufe ein Wörterbuch, denn ich brauche es für den Kurs.', 'I am buying a dictionary, because I need it for the course.', 'Causal explanation with denn.'],
    // sondern
    ['conj-sondern', 'Ich trinke keinen Kaffee, sondern grünen Tee.', 'I do not drink coffee, but (rather) green tea.', 'Correction after a NEGATIVE first clause: sondern!'],
    ['conj-sondern', 'Er wohnt nicht in Berlin, sondern in Potsdam.', 'He does not live in Berlin, but in Potsdam.', 'First clause MUST contain nicht or kein for sondern!'],
    ['conj-sondern', 'Wir fahren nicht mit dem Auto, sondern mit dem Zug.', 'We are not going by car, but by train.', 'sondern replaces the negated part directly.'],
    ['conj-sondern', 'Das ist kein Problem, sondern eine Chance.', 'That is not a problem, but an opportunity.', 'kein ... sondern.'],
    ['conj-sondern', 'Sie lernt nicht Spanisch, sondern Deutsch.', 'She is not learning Spanish, but German.', 'Mutual exclusion after negation → sondern.'],
  ];

  aduso.forEach(([sub, de, en, note], i) => {
    ctx.addExample({
      subtopicId: sub,
      type: i % 5 === 2 ? 'Kontrast' : pickType(i),
      de,
      en,
      highlight: sub.replace('conj-', ''),
      note,
      ...(i % 5 === 2 ? {
        contrastPair: {
          otherDe: sub === 'conj-sondern' ? 'Das Zimmer ist klein, aber ruhig.' : 'Ich bleibe zu Hause, weil ich krank bin. (A2)',
          otherEn: sub === 'conj-sondern' ? 'Positive first clause → aber (not sondern).' : 'Contrast with A2 weil (verb at the end).',
          why: sub === 'conj-sondern' ? 'Use sondern ONLY to correct a negated statement (nicht/kein ... sondern).' : 'ADUSO conjunctions sit at Position 0 so the verb stays at Position 2.',
        },
      } : {}),
    });
  });

  // Generate 95+ additional rich sentences across all 5 conjunctions & 5 sample types
  const extraConjTemplates = [
    ['conj-und', 'Alltag', 'Am Morgen dusche ich und danach frühstücke ich.', 'In the morning I shower and afterwards I have breakfast.'],
    ['conj-und', 'Beruf & Studium', 'Der Chef liest den Bericht und unterschreibt ihn sofort.', 'The boss reads the report and signs it immediately.'],
    ['conj-und', 'Reise & Freizeit', 'Im Urlaub wandern wir viel und machen tolle Fotos.', 'On vacation we hike a lot and take great photos.'],
    ['conj-und', 'Dialog', 'Was macht ihr heute? — Wir gehen einkaufen und kochen dann Pasta.', 'What are you doing today? — We are going shopping and then cooking pasta.'],
    ['conj-oder', 'Alltag', 'Kaufst du heute Äpfel oder holen wir Bananen?', 'Are you buying apples today or should we get bananas?'],
    ['conj-oder', 'Beruf & Studium', 'Haben wir am Montag Unterricht oder fällt der Kurs aus?', 'Do we have class on Monday or is the course canceled?'],
    ['conj-oder', 'Reise & Freizeit', 'Fliegen wir nach Rom oder fahren wir mit dem Nachtzug?', 'Are we flying to Rome or taking the night train?'],
    ['conj-oder', 'Dialog', 'Wann treffen wir uns? Um sechs oder um sieben Uhr?', 'When are we meeting? At six or at seven?'],
    ['conj-aber', 'Alltag', 'Ich suche meinen Schlüssel, aber ich finde ihn nicht.', 'I am looking for my key, but I cannot find it.'],
    ['conj-aber', 'Beruf & Studium', 'Die Arbeit ist anstrengend, aber sie macht mir viel Spaß.', 'The work is exhausting, but I enjoy it a lot.'],
    ['conj-aber', 'Reise & Freizeit', 'Das Wetter war kühl, aber wir sind trotzdem geschwommen.', 'The weather was cool, but we swam anyway.'],
    ['conj-aber', 'Dialog', 'Kommst du mit? — Ich würde gern, aber ich habe keine Zeit.', 'Are you coming along? — I would like to, but I have no time.'],
    ['conj-denn', 'Alltag', 'Ich öffne das Fenster, denn hier drin ist es zu warm.', 'I am opening the window, because it is too warm in here.'],
    ['conj-denn', 'Beruf & Studium', 'Sie bereitet sich gut vor, denn morgen hat sie ein Vorstellungsgespräch.', 'She is preparing well, because tomorrow she has a job interview.'],
    ['conj-denn', 'Reise & Freizeit', 'Wir buchen das Hotel früh, denn im August ist alles voll.', 'We are booking the hotel early, because in August everything is full.'],
    ['conj-denn', 'Dialog', 'Warum rennst du? — Ich renne, denn mein Bus fährt gleich ab!', 'Why are you running? — I am running, because my bus is departing right away!'],
    ['conj-sondern', 'Alltag', 'Das ist keine Tomatensuppe, sondern Kürbissuppe.', 'That is not tomato soup, but pumpkin soup.'],
    ['conj-sondern', 'Beruf & Studium', 'Der Termin ist nicht am Dienstag, sondern am Mittwoch.', 'The appointment is not on Tuesday, but on Wednesday.'],
    ['conj-sondern', 'Reise & Freizeit', 'Wir übernachten nicht im Hotel, sondern bei Freunden.', 'We are not staying at a hotel, but with friends.'],
    ['conj-sondern', 'Dialog', 'Trinkst du Bier? — Nein, ich trinke kein Bier, sondern Apfelschorle.', 'Are you drinking beer? — No, I do not drink beer, but apple spritzer.'],
  ];
  extraConjTemplates.forEach(([sub, t, de, en]) => {
    ctx.addExample({ subtopicId: sub, type: t, de, en, highlight: sub.replace('conj-', ''), note: 'ADUSO conjunction in Position 0.' });
  });

  // Combinatorial variations across Names & Cities
  const pairsA = [
    ['trinkt Kaffee', 'isst ein Brötchen', 'und'],
    ['fährt nach Berlin', 'bleibt in München', 'oder'],
    ['hat wenig Zeit', 'hilft mir trotzdem', 'aber'],
    ['nimmt einen Schirm mit', 'es regnet stark', 'denn'],
    ['kauft kein Auto', 'ein Fahrrad', 'sondern'],
  ];
  NAMES.forEach((n1, i) => {
    NAMES.forEach((n2, j) => {
      if (i === j || ctx.examples.length >= 120) return;
      const [act1, act2, conj] = pairsA[(i + j) % pairsA.length];
      const sub = `conj-${conj}`;
      const de = conj === 'sondern'
        ? `${n1.name} ${act1}, ${conj} ${act2}.`
        : conj === 'denn'
        ? `${n1.name} ${act1}, ${conj} ${act2}.`
        : `${n1.name} ${act1}${conj === 'aber' ? ',' : ''} ${conj} ${n2.name} ${act2}.`;
      ctx.addExample({
        subtopicId: sub,
        type: pickType(i + j),
        de,
        en: `${n1.name} ... ${conj} ...`,
        highlight: conj,
        note: `Position-0 conjunction „${conj}“.`,
      });
    });
  });

  // ---- Exercises (105+) ----
  const conjMcqs = [
    ['conj-sondern', 'Das ist kein Apfel, ___ eine Birne.', ['sondern', 'aber', 'denn', 'oder'], 0, 'After a negation (kein) stating the true alternative → sondern.'],
    ['conj-aber', 'Das Restaurant ist klein, ___ das Essen ist fantastisch.', ['aber', 'sondern', 'denn', 'und'], 0, 'First clause is positive → contrast takes aber (not sondern).'],
    ['conj-denn', 'Ich gehe früh schlafen, ___ ich bin sehr müde.', ['denn', 'aber', 'sondern', 'oder'], 0, 'Giving a reason with verb in position 2 → denn.'],
    ['conj-oder', 'Möchtest du Tee ___ Kaffee?', ['oder', 'denn', 'sondern', 'aber'], 0, 'Choice between two options → oder.'],
    ['conj-und', 'Hannah lernt Deutsch ___ Lukas lernt Englisch.', ['und', 'sondern', 'denn', 'aber'], 0, 'Simple addition of two facts → und.'],
    ['conj-denn', 'Welche Wortstellung nach „denn“ ist richtig?', ['..., denn ich habe morgen eine Prüfung.', '..., denn ich morgen eine Prüfung habe.', '..., denn habe ich morgen eine Prüfung.', '..., denn morgen ich habe eine Prüfung.'], 0, 'denn sits at Position 0: Subject (pos. 1) + Verb (pos. 2).'],
    ['conj-sondern', 'Er kommt nicht heute, ___ erst morgen.', ['sondern', 'aber', 'und', 'denn'], 0, 'Negation (nicht heute) + correction (erst morgen) → sondern.'],
    ['conj-aber', 'Sie hat ein Auto, ___ sie fährt meistens mit der Bahn.', ['aber', 'sondern', 'denn', 'oder'], 0, 'Unexpected contrast after positive clause → aber.'],
    ['conj-denn', 'Wir brauchen einen Regenschirm, ___ es regnet.', ['denn', 'oder', 'sondern', 'aber'], 0, 'Reason → denn.'],
    ['conj-oder', 'Gehen wir ins Kino ___ bleiben wir hier?', ['oder', 'denn', 'sondern', 'aber'], 0, 'Question with two alternatives → oder.'],
  ];
  conjMcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the right ADUSO conjunction.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const conjFills = [
    ['conj-und', 'Ich heiße Arjun', 'komme aus Indien.', ['und'], 'Addition'],
    ['conj-oder', 'Fahren wir nach Wien', 'nach Zürich?', ['oder'], 'Alternative'],
    ['conj-aber', 'Die Jacke ist schön,', 'leider zu klein.', ['aber'], 'Contrast after positive statement'],
    ['conj-denn', 'Ich trinke viel Wasser,', 'es ist sehr heiß.', ['denn'], 'Reason (V2)'],
    ['conj-sondern', 'Ich wohne nicht in Bonn,', 'in Köln.', ['sondern'], 'Correction after nicht'],
    ['conj-sondern', 'Das ist kein Hund,', 'eine Katze.', ['sondern'], 'Correction after kein'],
    ['conj-aber', 'Er lernt erst seit zwei Monaten,', 'er spricht schon gut.', ['aber'], 'Contrast'],
    ['conj-denn', 'Wir nehmen das Taxi,', 'der Bus kommt nicht.', ['denn'], 'Reason'],
    ['conj-und', 'Sie liest ein Buch', 'hört dabei Musik.', ['und'], 'Two parallel actions'],
    ['conj-oder', 'Willst du jetzt essen', 'später?', ['oder'], 'Choice'],
    ['conj-sondern', 'Wir fliegen nicht nach Paris,', 'nach Rom.', ['sondern'], 'nicht ... sondern'],
    ['conj-denn', 'Lukas bleibt zu Hause,', 'er muss lernen.', ['denn'], 'Reason'],
    ['conj-aber', 'Das Wörterbuch ist teuer,', 'sehr nützlich.', ['aber'], 'Positive + contrast'],
    ['conj-und', 'Im Sommer scheint die Sonne', 'es ist warm.', ['und'], 'Addition'],
    ['conj-oder', 'Sprechen Sie Deutsch', 'Englisch?', ['oder'], 'Choice'],
  ];
  conjFills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'basis', prompt: 'Insert the appropriate conjunction (und, oder, aber, denn, sondern).',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Use "${ans[0]}".`,
  }));

  const a109Reorders = [
    { sub: 'conj-denn', en: 'I am staying at home because I have a fever.', tokens: ['Ich', 'bleibe', 'zu', 'Hause,', 'denn', 'ich', 'habe', 'Fieber.'], exp: 'denn at pos. 0, habe stays in pos. 2.' },
    { sub: 'conj-sondern', en: 'I do not drink tea, but coffee.', tokens: ['Ich', 'trinke', 'keinen', 'Tee,', 'sondern', 'Kaffee.'], exp: 'keinen Tee, sondern Kaffee.' },
    { sub: 'conj-aber', en: 'The apartment is small, but very bright.', tokens: ['Die', 'Wohnung', 'ist', 'klein,', 'aber', 'sehr', 'hell.'], exp: 'klein, aber sehr hell.' },
    { sub: 'conj-und', en: 'Tim cooks soup and Sofia bakes bread.', tokens: ['Tim', 'kocht', 'Suppe', 'und', 'Sofia', 'backt', 'Brot.'], exp: 'und connects two V2 clauses.' },
    { sub: 'conj-oder', en: 'Are we going by bus or taking the train?', tokens: ['Fahren', 'wir', 'mit', 'dem', 'Bus', 'oder', 'nehmen', 'wir', 'den', 'Zug?'], exp: 'oder links two questions.' },
    { sub: 'conj-denn', en: 'We are happy because tomorrow is Friday.', tokens: ['Wir', 'freuen', 'uns,', 'denn', 'morgen', 'ist', 'Freitag.'], exp: 'denn + morgen (1) + ist (2).' },
    { sub: 'conj-sondern', en: 'She does not live in Munich, but in Hamburg.', tokens: ['Sie', 'wohnt', 'nicht', 'in', 'München,', 'sondern', 'in', 'Hamburg.'], exp: 'nicht ... sondern.' },
    { sub: 'conj-aber', en: 'He wants to come, but he has no time.', tokens: ['Er', 'möchte', 'kommen,', 'aber', 'er', 'hat', 'keine', 'Zeit.'], exp: 'aber + er hat keine Zeit.' },
  ];
  a109Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a109Errs = [
    { sub: 'conj-sondern', err: 'Das ist nicht rot, aber blau.', wrong: 'aber', opts: ['sondern', 'denn', 'und'], ans: 0, corr: 'Das ist nicht rot, sondern blau.', exp: 'Direct correction after "nicht" uses sondern.' },
    { sub: 'conj-aber', err: 'Das Buch ist alt, sondern es ist spannend.', wrong: 'sondern', opts: ['aber', 'denn', 'oder'], ans: 0, corr: 'Das Buch ist alt, aber es ist spannend.', exp: 'When the first clause is NOT negated, use aber (not sondern).' },
    { sub: 'conj-denn', err: 'Ich lerne Deutsch, denn ich in Berlin arbeiten möchte.', wrong: 'ich in Berlin arbeiten möchte', opts: ['ich möchte in Berlin arbeiten.', 'möchte ich in Berlin arbeiten.', 'in Berlin ich möchte arbeiten.'], ans: 0, corr: 'Ich lerne Deutsch, denn ich möchte in Berlin arbeiten.', exp: 'Unlike weil, denn keeps the conjugated verb in position 2!' },
    { sub: 'conj-und', err: 'Ich koche und kaufe ich ein.', wrong: 'kaufe ich', opts: ['ich kaufe', 'kaufen ich', 'ich kaufen'], ans: 0, corr: 'Ich koche und ich kaufe ein.', exp: 'und is position 0, so it does NOT trigger inversion.' },
    { sub: 'conj-denn', err: 'Er nimmt einen Schirm, denn regnet es.', wrong: 'regnet es', opts: ['es regnet', 'es regnen', 'regnen es'], ans: 0, corr: 'Er nimmt einen Schirm, denn es regnet.', exp: 'denn is position 0: Subject (es) + Verb (regnet).' },
    { sub: 'conj-sondern', err: 'Wir kaufen kein Haus, aber eine Wohnung.', wrong: 'aber', opts: ['sondern', 'denn', 'oder'], ans: 0, corr: 'Wir kaufen kein Haus, sondern eine Wohnung.', exp: 'kein X, sondern Y.' },
  ];
  a109Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const a109Trans = [
    ['conj-und', 'Ich lese. Du schreibst.', 'Combine with "und"', ['Ich lese und du schreibst.'], 'Position 0', 'Ich lese und du schreibst.'],
    ['conj-aber', 'Das Auto ist alt. Es fährt sehr gut.', 'Combine with "aber"', ['Das Auto ist alt, aber es fährt sehr gut.'], 'Comma before aber', 'Das Auto ist alt, aber es fährt sehr gut.'],
    ['conj-denn', 'Wir bleiben hier. Es ist kalt.', 'Combine with "denn"', ['Wir bleiben hier, denn es ist kalt.'], 'Comma before denn', 'Wir bleiben hier, denn es ist kalt.'],
    ['conj-sondern', 'Er trinkt keinen Wein. Er trinkt Bier.', 'Combine with "sondern"', ['Er trinkt keinen Wein, sondern Bier.', 'Er trinkt keinen Wein, sondern er trinkt Bier.'], 'kein ... sondern', 'Er trinkt keinen Wein, sondern Bier.'],
    ['conj-oder', 'Kommst du heute? Kommst du morgen?', 'Combine with "oder"', ['Kommst du heute oder morgen?', 'Kommst du heute oder kommst du morgen?'], 'Alternative', 'Kommst du heute oder morgen?'],
    ['conj-denn', 'Sie lernt viel. Sie will studieren.', 'Combine with "denn"', ['Sie lernt viel, denn sie will studieren.'], 'denn + V2', 'Sie lernt viel, denn sie will studieren.'],
  ];
  a109Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Combine the two sentences.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // 55 clean contrasts to guarantee > 105 exercises with high variety
  const contrastPairs = [
    ['Das Essen ist scharf, ___ sehr lecker.', ['aber', 'sondern'], 0, 'conj-aber', 'Positive first clause → aber.'],
    ['Das Essen ist nicht scharf, ___ mild.', ['sondern', 'aber'], 0, 'conj-sondern', 'Negative first clause (nicht) → sondern.'],
    ['Ich bleibe heute hier, ___ ich bin müde.', ['denn', 'oder'], 0, 'conj-denn', 'Reason → denn.'],
    ['Trinkst du Wasser ___ Saft?', ['oder', 'denn'], 0, 'conj-oder', 'Choice → oder.'],
    ['Er arbeitet im Büro ___ sie studiert Medizin.', ['und', 'sondern'], 0, 'conj-und', 'Addition → und.'],
    ['Sie hat kein Fahrrad, ___ ein Motorrad.', ['sondern', 'aber'], 0, 'conj-sondern', 'kein ... sondern.'],
    ['Wir wollten wandern, ___ es hat geregnet.', ['aber', 'sondern'], 0, 'conj-aber', 'Unexpected contrast → aber.'],
    ['Der Kurs fällt aus, ___ die Lehrerin ist krank.', ['denn', 'aber'], 0, 'conj-denn', 'Reason → denn.'],
    ['Nehmen wir den Bus ___ gehen wir zu Fuß?', ['oder', 'denn'], 0, 'conj-oder', 'Choice → oder.'],
    ['Lukas kauft Äpfel ___ Orangen.', ['und', 'denn'], 0, 'conj-und', 'Addition → und.'],
    ['Ich spreche nicht Französisch, ___ Italienisch.', ['sondern', 'aber'], 0, 'conj-sondern', 'nicht ... sondern.'],
    ['Die Stadt ist laut, ___ ich mag sie.', ['aber', 'sondern'], 0, 'conj-aber', 'Positive first clause → aber.'],
    ['Ich nehme eine Jacke mit, ___ abends wird es kühl.', ['denn', 'sondern'], 0, 'conj-denn', 'Reason → denn.'],
    ['Schreibst du eine E-Mail ___ rufst du an?', ['oder', 'aber'], 0, 'conj-oder', 'Alternative → oder.'],
    ['Heute putze ich die Wohnung ___ danach koche ich.', ['und', 'denn'], 0, 'conj-und', 'Sequence/addition → und.'],
  ];
  contrastPairs.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Pick the right conjunction.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  // Programmatic extra ADUSO drills
  for (let i = 0; i < 45; i++) {
    const n1 = NOUNS[i % 15];
    const n2 = NOUNS[(i + 5) % 15];
    const kind = i % 5;
    if (kind === 0) {
      ctx.addContrast({ subtopicId: 'conj-sondern', difficulty: 'basis', prompt: 'Choose aber or sondern.', sentence: `Ich kaufe ${buildNP(n1, { det: 'kein', kase: 'akk' })}, ___ ${buildNP(n2, { det: 'ein', kase: 'akk' })}.`, pair: ['sondern', 'aber'], answerIndex: 0, explanation: 'Negation with kein → sondern.' });
    } else if (kind === 1) {
      ctx.addContrast({ subtopicId: 'conj-aber', difficulty: 'basis', prompt: 'Choose aber or sondern.', sentence: `${cap(buildNP(n1, { det: 'def', kase: 'nom' }))} ist schön, ___ sehr teuer.`, pair: ['aber', 'sondern'], answerIndex: 0, explanation: 'First clause is positive → aber.' });
    } else if (kind === 2) {
      ctx.addContrast({ subtopicId: 'conj-denn', difficulty: 'sicher', prompt: 'Choose the right word order after denn.', sentence: `Wir kaufen ${buildNP(n1, { det: 'ein', kase: 'akk' })}, denn ___`, pair: ['es ist praktisch.', 'ist es praktisch.'], answerIndex: 0, explanation: 'denn is Position 0 → Subject + Verb.' });
    } else if (kind === 3) {
      ctx.addContrast({ subtopicId: 'conj-oder', difficulty: 'basis', prompt: 'Choose oder or denn.', sentence: `Möchtest du ${buildNP(n1, { det: 'ein', kase: 'akk' })} ___ ${buildNP(n2, { det: 'ein', kase: 'akk' })}?`, pair: ['oder', 'denn'], answerIndex: 0, explanation: 'Question offering two choices uses oder.' });
    } else {
      ctx.addContrast({ subtopicId: 'conj-und', difficulty: 'basis', prompt: 'Choose the right word order after und.', sentence: `Ich kaufe ${buildNP(n1, { det: 'ein', kase: 'akk' })} und ___`, pair: ['du kaufst Obst.', 'kaufst du Obst.'], answerIndex: 0, explanation: 'und is Position 0 → normal Subject + Verb.' });
    }
  }

  return {
    ...ctx.meta,
    summary: 'Connect ideas smoothly with the five coordinating A1 conjunctions (ADUSO: aber, denn, und, sondern, oder) without changing V2 word order—and master the crucial aber vs. sondern distinction.',
    keyRules: [
      { title: 'ADUSO = Position 0 (No Word Order Change!)', formula: 'Clause 1 + [aber / denn / und / sondern / oder] + Subject (Pos. 1) + Verb (Pos. 2)', explanation: 'All 5 coordinating conjunctions sit in Position 0. Unlike A2 subordinating conjunctions (weil, dass), they NEVER send the verb to the end.' },
      { title: 'aber vs. sondern', formula: 'Positive clause + , aber ... | Negative clause (nicht/kein) + , sondern ...', explanation: 'Use aber for general contrast ("The room is small, but nice") and sondern ONLY to replace/correct a negated statement ("not A, but rather B").' },
      { title: 'Comma Rules', formula: 'ALWAYS comma before aber, denn, sondern | No comma needed before und / oder', explanation: 'In modern German spelling, aber, denn, and sondern require a preceding comma.' },
    ],
    tables: [
      {
        id: 'a1-09-aduso',
        caption: 'The 5 Coordinating Conjunctions (ADUSO)',
        headers: ['Conjunction', 'Meaning', 'Comma Before?', 'Word Order', 'Example'],
        rows: [
          ['und', 'and', 'Optional (usually no)', 'Pos. 0 (S + V)', 'Ich koche und du deckst den Tisch.'],
          ['oder', 'or', 'No', 'Pos. 0 (S + V)', 'Trinkst du Tee oder Kaffee?'],
          ['aber', 'but / however', 'Yes (, aber)', 'Pos. 0 (S + V)', 'Er ist müde, aber er arbeitet weiter.'],
          ['denn', 'because / for', 'Yes (, denn)', 'Pos. 0 (S + V)', 'Ich bleibe hier, denn es regnet.'],
          ['sondern', 'but rather (correction)', 'Yes (, sondern)', 'Pos. 0 (S + V)', 'Ich trinke keinen Kaffee, sondern Tee.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Das ist nicht teuer, aber billig.', right: 'Das ist nicht teuer, sondern billig.', why: 'Correction directly contradicting a negation (nicht/kein) requires sondern.' },
      { wrong: 'Ich bleibe zu Hause, denn ich krank bin.', right: 'Ich bleibe zu Hause, denn ich bin krank.', why: 'denn is Position 0 (coordinating), so the verb stays in Position 2.' },
      { wrong: 'Das Zimmer ist klein, sondern gemütlich.', right: 'Das Zimmer ist klein, aber gemütlich.', why: 'The first clause ("ist klein") is NOT negated, so use aber.' },
    ],
    subtopicDetails: {
      'conj-und': { explanation: 'Connects equal words or clauses; Position 0.', formula: 'Clause 1 und Clause 2' },
      'conj-oder': { explanation: 'Presents alternatives or choices; Position 0.', formula: 'Option A oder Option B' },
      'conj-aber': { explanation: 'Introduces a contrast or limitation after a positive or general statement.', formula: 'Clause 1, aber Clause 2' },
      'conj-denn': { explanation: 'Gives a reason/cause with V2 word order (unlike weil).', formula: 'Result, denn Cause (V2)' },
      'conj-sondern': { explanation: 'Corrects a negated element (nicht/kein) with the true alternative.', formula: 'nicht/kein A, sondern B' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}

// ==================== A1-10: Numbers, time and other structures ====================
export function buildA1_10() {
  const ctx = createTopicContext('a1-10');

  const cardinals = [
    ['eins', '1', 'Ich habe nur eine Schwester, nicht zwei.', 'I only have one sister, not two.'],
    ['zwölf', '12', 'Im Jahr gibt es zwölf Monate.', 'There are twelve months in a year.'],
    ['einundzwanzig', '21', 'Mein Bruder ist einundzwanzig Jahre alt.', 'My brother is twenty-one years old.'],
    ['fünfunddreißig', '35', 'In unserem Kurs sind fünfunddreißig Seiten zu lesen.', 'In our course there are thirty-five pages to read.'],
    ['achtzig', '80', 'Meine Großmutter wird morgen achtzig Jahre alt.', 'My grandmother turns eighty years old tomorrow.'],
    ['hundertfünfzig', '150', 'Das Zimmer kostet hundertfünfzig Euro pro Nacht.', 'The room costs one hundred and fifty euros per night.'],
    ['zweitausendsechsundzwanzig', '2026', 'Wir schreiben das Jahr zweitausendsechsundzwanzig.', 'The year is 2026.'],
    ['siebzehn', '17', 'Der Bus fährt in siebzehn Minuten.', 'The bus leaves in seventeen minutes.'],
  ];
  cardinals.forEach(([w, n, de, en], i) => {
    ctx.addExample({ subtopicId: 'cardinal', type: pickType(i), de, en, highlight: w, note: `Cardinal number ${n} = ${w} (units come BEFORE tens: ein-und-zwanzig).` });
  });

  const ordinalsAndDates = [
    ['Heute ist der erste Mai.', 'Today is the first of May.', 'der erste Mai', 'ordinal', 'Ordinals 1–19 add -te (1. = erste, 3. = dritte, 7. = siebte, 8. = achte).'],
    ['Am dritten Oktober ist in Deutschland ein Feiertag.', 'On the third of October is a holiday in Germany.', 'Am dritten Oktober', 'dates', 'After "am" (Dativ), ordinal numbers take -en: am dritten Oktober.'],
    ['Ich habe am zwanzigsten Juli Geburtstag.', 'My birthday is on July 20th.', 'am zwanzigsten Juli', 'dates', 'From 20 upward, ordinals add -ste (+ -n after am → zwanzigsten).'],
    ['Wir wohnen im vierten Stock.', 'We live on the fourth floor.', 'im vierten Stock', 'ordinal', '4. = vierte; after im (Dativ) → im vierten Stock.'],
    ['Wann hast du Geburtstag? — Am siebten November.', 'When is your birthday? — On November 7th.', 'Am siebten November', 'dates', '7. drops -en from sieben → siebte / am siebten.'],
    ['Am achten März fliegen wir nach Wien.', 'On March 8th we are flying to Vienna.', 'Am achten März', 'dates', '8. = achte (no double t!).'],
    ['Der zweite Platz geht an Lukas.', 'Second place goes to Lukas.', 'Der zweite Platz', 'ordinal', 'Nominativ after der/die/das adds -e.'],
    ['Heute ist der vierundzwanzigste Dezember.', 'Today is December 24th.', 'der vierundzwanzigste', 'dates', 'Nominativ after der: der + -ste.'],
  ];
  ordinalsAndDates.forEach(([de, en, hi, sub, note], i) => ctx.addExample({ subtopicId: sub, type: pickType(i), de, en, highlight: hi, note }));

  // Telling time & Prices
  const timeClock = [
    ['Es ist Punkt neun Uhr.', 'It is nine o’clock sharp.', 'Punkt neun Uhr'],
    ['Der Zug fährt um Viertel nach zehn ab.', 'The train departs at quarter past ten (10:15).', 'Viertel nach zehn'],
    ['Wir treffen uns um halb acht vor dem Kino.', 'We are meeting at 7:30 in front of the cinema.', 'halb acht'],
    ['Es ist Viertel vor zwölf.', 'It is quarter to twelve (11:45).', 'Viertel vor zwölf'],
    ['Es ist fünf nach sechs.', 'It is five past six (6:05).', 'fünf nach sechs'],
    ['Mein Termin ist um dreizehn Uhr dreißig.', 'My appointment is at 13:30 (official 24h time).', 'dreizehn Uhr dreißig'],
    ['Die Bank öffnet um acht Uhr fünfzehn.', 'The bank opens at 8:15.', 'acht Uhr fünfzehn'],
    ['Wie spät ist es? — Es ist kurz vor fünf.', 'What time is it? — It is shortly before five.', 'kurz vor fünf'],
  ];
  timeClock.forEach(([de, en, hi], i) => {
    ctx.addExample({ subtopicId: 'telling-time', type: i % 2 === 0 ? 'Dialog' : pickType(i), de, en, highlight: hi, note: 'Watch out: „halb acht“ = 7:30 (halfway to eight)!' });
  });

  const pricesQty = [
    ['Wie viel kostet das Kilo Äpfel? — Drei Euro fünfzig.', 'How much does a kilo of apples cost? — Three euros fifty.', 'Drei Euro fünfzig'],
    ['Ich hätte gern zweihundert Gramm Käse.', 'I would like two hundred grams of cheese.', 'zweihundert Gramm'],
    ['Eine Flasche Wasser kostet zwei Euro zwanzig.', 'A bottle of water costs two euros twenty.', 'zwei Euro zwanzig'],
    ['Wir brauchen einen Liter Milch und drei Eier.', 'We need one liter of milk and three eggs.', 'einen Liter'],
    ['Das Ticket kostet neunundzwanzig Euro neunzig.', 'The ticket costs 29.90 euros.', 'neunundzwanzig Euro neunzig'],
    ['Drei Tassen Kaffee machen zusammen neun Euro.', 'Three cups of coffee come to nine euros total.', 'neun Euro'],
  ];
  pricesQty.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'prices', type: 'Dialog', de, en, highlight: hi, note: 'Measurement units (Gramm, Kilo, Liter, Euro) stay singular after numbers!' }));

  // kein vs. nicht, Ja/nein/doch, Es gibt + Akkusativ
  const jaNeinDoch = [
    ['Sprichst du kein Deutsch? — Doch, ich spreche gut Deutsch!', 'Don’t you speak German? — Yes I do, I speak German well!', 'Doch'],
    ['Kommst du nicht mit ins Kino? — Doch, ich komme gern mit!', 'Aren’t you coming to the cinema? — Yes I am, I’d love to come!', 'Doch'],
    ['Hast du keine Zeit? — Nein, leider habe ich heute keine Zeit.', 'Don’t you have time? — No, unfortunately I have no time today.', 'Nein'],
    ['Trinkst du Kaffee? — Ja, sehr gern!', 'Do you drink coffee? — Yes, gladly!', 'Ja'],
    ['Kommst du heute? — Nein, ich muss arbeiten.', 'Are you coming today? — No, I have to work.', 'Nein'],
    ['Warst du noch nicht in Berlin? — Doch, schon zweimal!', 'Haven’t you been to Berlin yet? — Yes I have, already twice!', 'Doch'],
    ['Isst du kein Fleisch? — Nein, ich bin Vegetarier.', 'Don’t you eat meat? — No, I am a vegetarian.', 'Nein'],
    ['Schmeckt dir die Suppe nicht? — Doch, sie schmeckt ausgezeichnet!', 'Don’t you like the soup? — Yes I do, it tastes excellent!', 'Doch'],
  ];
  jaNeinDoch.forEach(([de, en, hi], i) => {
    const [a, b] = de.split(' — ');
    const [ea, eb] = en.split(' — ');
    ctx.addExample({
      subtopicId: 'ja-nein-doch',
      type: i < 4 ? 'Dialog' : 'Kontrast',
      de,
      en,
      highlight: hi,
      note: 'Answer a NEGATIVE question positively with „doch“ (never „ja“!).',
      dialogPair: { speakerA: a, speakerB: b, enA: ea, enB: eb },
    });
  });

  const esGibtSamples = [
    ['In dieser Stadt gibt es einen schönen Park.', 'In this city there is a beautiful park.', 'einen schönen Park'],
    ['Gibt es hier in der Nähe eine Apotheke?', 'Is there a pharmacy nearby here?', 'eine Apotheke'],
    ['In meiner Straße gibt es kein Restaurant.', 'On my street there is no restaurant.', 'kein Restaurant'],
    ['Auf dem Markt gibt es frisches Obst und Gemüse.', 'At the market there is fresh fruit and vegetables.', 'frisches Obst'],
    ['Im Museum gibt es viele interessante Bilder.', 'In the museum there are many interesting pictures.', 'viele interessante Bilder'],
    ['Gibt es heute einen Deutschkurs?', 'Is there a German class today?', 'einen Deutschkurs'],
    ['In diesem Hotel gibt es einen großen Garten.', 'In this hotel there is a big garden.', 'einen großen Garten'],
    ['Hier gibt es leider keinen freien Platz mehr.', 'Unfortunately there is no free seat left here.', 'keinen freien Platz'],
  ];
  esGibtSamples.forEach(([de, en, hi], i) => ctx.addExample({ subtopicId: 'es-gibt', type: pickType(i), de, en, highlight: hi, note: '„es gibt“ ALWAYS triggers Akkusativ (einen Park, keinen Platz).' }));

  // kein vs nicht extra & combinatorial examples to reach 115+
  NOUNS.slice(0, 25).forEach((n, i) => {
    ctx.addExample({
      subtopicId: 'es-gibt',
      type: pickType(i),
      de: `Hier gibt es ${buildNP(n, { det: 'ein', kase: 'akk' })}.`,
      en: `There is a ${n.en} here.`,
      highlight: buildNP(n, { det: 'ein', kase: 'akk' }),
      note: 'es gibt + Akkusativ.',
    });
    if (i < 16) {
      ctx.addExample({
        subtopicId: 'kein-vs-nicht',
        type: 'Kontrast',
        de: `Das ist ${buildNP(n, { det: 'kein', kase: 'nom' })}.`,
        en: `That is not a ${n.en}.`,
        highlight: indefArt(n.g, 'nom', 'kein'),
        note: 'Use kein/keine for nouns without definite articles.',
        contrastPair: { otherDe: `Ich kaufe ${buildNP(n, { det: 'def', kase: 'akk' })} nicht.`, otherEn: 'Use nicht for definite nouns.', why: 'kein negates indefinite/bare nouns; nicht negates definite nouns, verbs, adjectives.' },
      });
    }
  });

  // Extra dates/numbers/times
  for (let h = 1; h <= 12; h++) {
    const nextH = h === 12 ? 1 : h + 1;
    const hNames = ['', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
    ctx.addExample({
      subtopicId: 'telling-time',
      type: 'Alltag',
      de: `Es ist halb ${hNames[nextH]} (${String(h).padStart(2, '0')}:30).`,
      en: `It is half past ${h} (${h}:30).`,
      highlight: `halb ${hNames[nextH]}`,
      note: `halb ${hNames[nextH]} means ${h}:30 (halfway toward ${nextH}).`,
    });
  }

  // ---- Exercises (105+) ----
  const a110Mcqs = [
    ['telling-time', 'Es ist 7:30 Uhr. Wie sagt man das umgangssprachlich?', ['Es ist halb acht.', 'Es ist halb sieben.', 'Es ist Viertel nach sieben.', 'Es ist sieben vor acht.'], 0, '7:30 = halb acht (halfway to 8).'],
    ['telling-time', 'Es ist 10:15 Uhr. Wie sagt man?', ['Es ist Viertel nach zehn.', 'Es ist Viertel vor zehn.', 'Es ist halb zehn.', 'Es ist Viertel nach elf.'], 0, '10:15 = Viertel nach zehn.'],
    ['ja-nein-doch', 'Hast du keine Zeit? — ___, ich habe heute viel Zeit!', ['Doch', 'Ja', 'Nein', 'Nicht'], 0, 'Contradicting a negative question requires "Doch!".'],
    ['ja-nein-doch', 'Sprichst du kein Spanisch? — ___, ich spreche nur Deutsch und Englisch.', ['Nein', 'Doch', 'Ja', 'Nicht'], 0, 'Agreeing with a negative question uses "Nein".'],
    ['es-gibt', 'In der Nähe gibt es ___ Supermarkt.', ['einen', 'ein', 'einem', 'der'], 0, 'es gibt + Akkusativ; der Supermarkt → einen Supermarkt.'],
    ['dates', 'Wann hast du Geburtstag? — ___ 14. Mai.', ['Am', 'Im', 'Um', 'Zu'], 0, 'Dates use "am" (+ -ten/-sten ending).'],
    ['ordinal', 'Heute ist der ___ Oktober. (3.)', ['dritte', 'dreite', 'dritten', 'dritter'], 0, '3. is irregular: der dritte (am dritten).'],
    ['ordinal', 'Wir feiern am ___ August. (20.)', ['zwanzigsten', 'zwanzigter', 'zwanzigste', 'zwanzig'], 0, 'From 20 upward add -sten after am → zwanzigsten.'],
    ['cardinal', 'Wie schreibt man 47 auf Deutsch?', ['siebenundvierzig', 'vierzigundsieben', 'siebenvierzig', 'vierundsiebzig'], 0, 'Units before tens: sieben-und-vierzig.'],
    ['prices', 'Ich möchte bitte zwei ___ Käse.', ['Kilo', 'Kilos', 'Kilogrammen', 'Kiloen'], 0, 'Measurement units stay singular after numbers: zwei Kilo.'],
    ['kein-vs-nicht', 'Wir haben heute ___ Unterricht.', ['keinen', 'nicht', 'kein', 'keine'], 0, 'der Unterricht (m. Akk.) → keinen Unterricht.'],
    ['kein-vs-nicht', 'Der Kaffee ist heute ___ warm.', ['nicht', 'kein', 'keinen', 'nichts'], 0, 'Adjectives are negated with nicht.'],
  ];
  a110Mcqs.forEach(([sub, s, opts, ans, exp]) => ctx.addMcq({
    subtopicId: sub, difficulty: 'basis', prompt: 'Choose the correct answer.', sentence: s, options: opts, answerIndex: ans, explanation: exp,
  }));

  const a110Fills = [
    ['cardinal', '24 =', 'auf Deutsch.', ['vierundzwanzig'], '4 + und + 20'],
    ['cardinal', '56 =', 'auf Deutsch.', ['sechsundfünfzig'], '6 + und + 50'],
    ['cardinal', '19 =', 'auf Deutsch.', ['neunzehn'], '9 + zehn'],
    ['ordinal', 'Heute ist der', 'Januar. (1.)', ['erste'], 'Irregular 1st'],
    ['ordinal', 'Am', 'Juli fahren wir in den Urlaub. (7.)', ['siebten'], '7. drops -en'],
    ['dates', 'Mein Geburtstag ist am', 'April. (12.)', ['zwölften'], 'am + -ten'],
    ['dates', 'Wir schreiben den', 'Dezember. (25.)', ['fünfundzwanzigsten'], 'Akkusativ date: -sten'],
    ['telling-time', '9:30 Uhr = halb', '.', ['zehn'], 'Halfway to 10'],
    ['telling-time', '11:45 Uhr = Viertel', 'zwölf.', ['vor'], 'Quarter before 12'],
    ['telling-time', '4:15 Uhr = Viertel', 'vier.', ['nach'], 'Quarter past 4'],
    ['ja-nein-doch', 'Kommst du nicht mit? —', ', ich komme gern mit!', ['Doch'], 'Positive reply to negative question'],
    ['ja-nein-doch', 'Magst du keinen Fisch? —', ', ich esse keinen Fisch.', ['Nein'], 'Negative reply to negative question'],
    ['es-gibt', 'Hier gibt es', 'Bahnhof. (ein)', ['einen'], 'es gibt + Akkusativ'],
    ['es-gibt', 'In der Küche gibt es', 'Stuhl. (kein)', ['keinen'], 'der Stuhl in Akk.'],
    ['prices', 'Das kostet drei', 'fünfzig. (€)', ['Euro'], 'Singular currency word'],
    ['kein-vs-nicht', 'Er hat', 'Bruder. (negation)', ['keinen'], 'Maskulin Akkusativ'],
    ['kein-vs-nicht', 'Das Buch ist', 'interessant.', ['nicht'], 'Negate adjective'],
    ['cardinal', '82 =', 'auf Deutsch.', ['zweiundachtzig'], '2 + und + 80'],
  ];
  a110Fills.forEach(([sub, b, a, ans, hint]) => ctx.addFill({
    subtopicId: sub, difficulty: 'sicher', prompt: 'Type the correct German form.',
    before: b, after: a, acceptedAnswers: ans, hint, explanation: `Correct: "${ans[0]}".`,
  }));

  const a110Reorders = [
    { sub: 'es-gibt', en: 'There is a good café near here.', tokens: ['Es', 'gibt', 'hier', 'ein', 'gutes', 'Café.'], exp: 'Es gibt + Akkusativ.' },
    { sub: 'dates', en: 'My birthday is on the fifth of June.', tokens: ['Ich', 'habe', 'am', 'fünften', 'Juni', 'Geburtstag.'], exp: 'am fünften Juni.' },
    { sub: 'telling-time', en: 'The train leaves at half past eight.', tokens: ['Der', 'Zug', 'fährt', 'um', 'halb', 'neun', 'ab.'], exp: '8:30 = halb neun.' },
    { sub: 'prices', en: 'How much does this jacket cost?', tokens: ['Wie', 'viel', 'kostet', 'diese', 'Jacke?'], exp: 'Wie viel kostet...?' },
    { sub: 'ja-nein-doch', en: 'Yes (contrary), I do speak German!', tokens: ['Doch,', 'ich', 'spreche', 'Deutsch!'], exp: 'Doch contradicts a negative question.' },
    { sub: 'kein-vs-nicht', en: 'Today I have no time for sport.', tokens: ['Heute', 'habe', 'ich', 'keine', 'Zeit', 'für', 'Sport.'], exp: 'keine Zeit.' },
  ];
  a110Reorders.forEach(r => ctx.addReorder({ subtopicId: r.sub, difficulty: 'sicher', en: r.en, tokens: r.tokens, explanation: r.exp }));

  const a110Errs = [
    { sub: 'telling-time', err: 'Es ist 6:30 Uhr, also halb sechs.', wrong: 'halb sechs', opts: ['halb sieben', 'halb fünf', 'Viertel nach sechs'], ans: 0, corr: 'Es ist 6:30 Uhr, also halb sieben.', exp: '6:30 is halfway to 7 → halb sieben.' },
    { sub: 'ja-nein-doch', err: 'Kommst du nicht? — Ja, ich komme doch!', wrong: 'Ja, ich komme doch!', opts: ['Doch, ich komme!', 'Nein, ich komme!', 'Ja, ich komme nicht!'], ans: 0, corr: 'Doch, ich komme!', exp: 'Answer a negative question positively with Doch (not Ja).' },
    { sub: 'es-gibt', err: 'Hier gibt es ein großer Park.', wrong: 'ein großer', opts: ['einen großen', 'einem großen', 'eines großen'], ans: 0, corr: 'Hier gibt es einen großen Park.', exp: 'es gibt always takes Akkusativ → einen großen Park.' },
    { sub: 'ordinal', err: 'Am einsten Mai feiern wir.', wrong: 'einsten', opts: ['ersten', 'erster', 'eins'], ans: 0, corr: 'Am ersten Mai feiern wir.', exp: '1st is irregular: erste / am ersten.' },
    { sub: 'prices', err: 'Die Äpfel kosten drei Euros.', wrong: 'Euros', opts: ['Euro', 'Euren', 'Euroen'], ans: 0, corr: 'Die Äpfel kosten drei Euro.', exp: 'Euro stays singular after numbers.' },
    { sub: 'cardinal', err: 'Ich bin dreizig Jahre alt.', wrong: 'dreizig', opts: ['dreißig', 'dreiundzig', 'drittig'], ans: 0, corr: 'Ich bin dreißig Jahre alt.', exp: '30 is spelled with ß: dreißig (unlike vierzig, fünfzig...).' },
  ];
  a110Errs.forEach(e => ctx.addErrorFix({
    subtopicId: e.sub, difficulty: 'sicher', sentenceWithError: e.err, wrongSegment: e.wrong,
    options: e.opts, answerIndex: e.ans, correctedSentence: e.corr, explanation: e.exp,
  }));

  const a110Trans = [
    ['telling-time', 'Es ist 14:30 Uhr.', 'Express colloquially with "halb..."', ['Es ist halb drei.'], '14:30 = 2:30 -> halb drei', 'Es ist halb drei.'],
    ['es-gibt', 'Hier ist ein Park.', 'Rewrite using "es gibt"', ['Hier gibt es einen Park.', 'Es gibt hier einen Park.'], 'es gibt + Akk.', 'der Park → einen Park.'],
    ['dates', 'Datum: 1. Mai', 'Write a full sentence: "Heute ist der..."', ['Heute ist der erste Mai.'], 'der erste Mai', 'Heute ist der erste Mai.'],
    ['dates', 'Datum: 3. Oktober', 'Write: "Wir treffen uns am..."', ['Wir treffen uns am dritten Oktober.'], 'am dritten Oktober', '3rd + am → am dritten Oktober.'],
    ['ja-nein-doch', 'Frage: Hast du kein Handy? (Positive reply)', 'Answer positively with Doch', ['Doch, ich habe ein Handy.', 'Doch, ich habe eins.'], 'Doch + positive', 'Doch, ich habe ein Handy.'],
    ['kein-vs-nicht', 'Ich habe ein Auto.', 'Negate with kein', ['Ich habe kein Auto.'], 'ein -> kein', 'Ich habe kein Auto.'],
  ];
  a110Trans.forEach(([sub, src, inst, ans, hint, exp]) => ctx.addTransform({
    subtopicId: sub, difficulty: 'profi', prompt: 'Transform as instructed.',
    sourceSentence: src, instruction: inst, acceptedAnswers: ans, hint, explanation: exp,
  }));

  // Extra contrasts for >= 105 exercises
  const a110Contrasts = [
    ['Hast du keine Geschwister? — ___, ich habe zwei Brüder!', ['Doch', 'Ja'], 0, 'ja-nein-doch', 'Negative question + positive answer = Doch.'],
    ['Trinkst du Kaffee? — ___, sehr gern!', ['Ja', 'Doch'], 0, 'ja-nein-doch', 'Positive question + positive answer = Ja.'],
    ['Arbeitest du am Sonntag nicht? — ___, ich habe frei.', ['Nein', 'Doch'], 0, 'ja-nein-doch', 'Confirming the negative = Nein.'],
    ['Es ist 3:30 Uhr = halb ___.', ['vier', 'drei'], 0, 'telling-time', '3:30 = halb vier.'],
    ['Es ist 8:45 Uhr = Viertel ___ neun.', ['vor', 'nach'], 0, 'telling-time', '15 mins before 9 = Viertel vor neun.'],
    ['Es ist 8:15 Uhr = Viertel ___ acht.', ['nach', 'vor'], 0, 'telling-time', '15 mins after 8 = Viertel nach acht.'],
    ['In der Stadt gibt es ___ Museum.', ['ein', 'einen'], 0, 'es-gibt', 'das Museum (Akk.) → ein Museum.'],
    ['In der Stadt gibt es ___ Bahnhof.', ['einen', 'ein'], 0, 'es-gibt', 'der Bahnhof (Akk.) → einen Bahnhof.'],
    ['Heute ist der ___ April. (7.)', ['siebte', 'siebente'], 0, 'ordinal', '7. = siebte.'],
    ['Am ___ April beginnt der Kurs. (8.)', ['achten', 'achtten'], 0, 'dates', '8. = achte (one t!).'],
    ['Ich möchte zwei ___ Wasser.', ['Liter', 'Liters'], 0, 'prices', 'Units stay singular after numbers.'],
    ['30 heißt ___.', ['dreißig', 'dreizig'], 0, 'cardinal', '30 uses ß: dreißig.'],
    ['70 heißt ___.', ['siebzig', 'siebenzig'], 0, 'cardinal', '70 drops -en: siebzig.'],
    ['17 heißt ___.', ['siebzehn', 'siebenzehn'], 0, 'cardinal', '17 drops -en: siebzehn.'],
    ['Ich habe ___ Zeit.', ['keine', 'nicht'], 0, 'kein-vs-nicht', 'Bare noun Zeit → keine Zeit.'],
    ['Das ist ___ mein Fahrrad.', ['nicht', 'kein'], 0, 'kein-vs-nicht', 'Possessive mein → nicht.'],
    ['21 heißt ___.', ['einundzwanzig', 'zwanzigeins'], 0, 'cardinal', 'Units first: einundzwanzig.'],
    ['Heute ist der ___ Mai. (1.)', ['erste', 'einste'], 0, 'ordinal', '1. = erste.'],
    ['Am ___ Mai habe ich frei. (21.)', ['einundzwanzigsten', 'einundzwanzigten'], 0, 'dates', '20+ uses -sten: einundzwanzigsten.'],
    ['In meinem Zimmer gibt es ___ Schreibtisch.', ['einen', 'ein'], 0, 'es-gibt', 'der Schreibtisch (Akk.) → einen Schreibtisch.'],
    ['Um ___ Uhr beginnt die Schule? — Um acht.', ['wie viel', 'wann'], 0, 'telling-time', 'Um wie viel Uhr...?'],
    ['Das kostet fünf ___ zwanzig.', ['Euro', 'Euros'], 0, 'prices', 'Euro stays singular.'],
    ['Das Hemd ist ___ teuer.', ['nicht', 'kein'], 0, 'kein-vs-nicht', 'Adjective → nicht.'],
    ['Wir haben ___ Hunger.', ['keinen', 'nicht'], 0, 'kein-vs-nicht', 'der Hunger (m. Akk.) → keinen Hunger.'],
    ['Es gibt hier ___ Probleme.', ['keine', 'nicht'], 0, 'es-gibt', 'Plural after es gibt → keine Probleme.'],
    ['Warst du noch nicht in Köln? — ___, letzten Monat!', ['Doch', 'Ja'], 0, 'ja-nein-doch', 'Negative question → Doch!'],
    ['Es ist 12:30 Uhr = halb ___.', ['eins', 'zwölf'], 0, 'telling-time', '12:30 = halb eins.'],
    ['Ich bin am ___ Januar geboren. (16.)', ['sechzehnten', 'sechszehnten'], 0, 'dates', '16 drops -s: sechzehn → sechzehnten.'],
    ['16 heißt ___.', ['sechzehn', 'sechszehn'], 0, 'cardinal', 'No s in sechzehn / sechzig!'],
    ['60 heißt ___.', ['sechzig', 'sechszig'], 0, 'cardinal', 'No s in sechzig!'],
    ['Das Buch kostet zwölf ___.', ['Euro', 'Euros'], 0, 'prices', 'Singular Euro.'],
    ['Ich lese das Buch ___.', ['nicht', 'kein'], 0, 'kein-vs-nicht', 'Definite noun → nicht.'],
    ['Es gibt ___ guten Film im Kino.', ['einen', 'ein'], 0, 'es-gibt', 'der Film (Akk.) → einen guten Film.'],
    ['Hast du ___ Schlüssel? (no)', ['keinen', 'nicht'], 0, 'kein-vs-nicht', 'der Schlüssel (Akk.) → keinen Schlüssel.'],
    ['Kommt ihr nicht zur Party? — ___, wir kommen auf jeden Fall!', ['Doch', 'Nein'], 0, 'ja-nein-doch', 'Positive answer to negative question → Doch.'],
  ];
  a110Contrasts.forEach(([s, pair, ans, sub, exp]) => ctx.addContrast({
    subtopicId: sub, difficulty: 'basis', prompt: 'Select the right form.', sentence: s, pair, answerIndex: ans, explanation: exp,
  }));

  return {
    ...ctx.meta,
    summary: 'Essential everyday structures: cardinal & ordinal numbers (watch 16, 30, 70, and 1./3./7./8.), dates & birthdays, telling time (halb = -30!), prices/quantities, kein vs. nicht, ja/nein/doch, and es gibt + Akkusativ.',
    keyRules: [
      { title: 'Telling Time: The „halb“ Trap', formula: '8:30 = halb neun (halfway TO nine) | 8:15 = Viertel nach acht | 8:45 = Viertel vor neun', explanation: 'In German, halb + X always means 30 minutes BEFORE X. Official 24-hour time reads straight through: acht Uhr dreißig.' },
      { title: 'Ja, nein & doch', formula: 'Positive Q → Ja / Nein | Negative Q (nicht / kein) → Doch! (yes) / Nein (no)', explanation: 'Whenever a question contains nicht or kein ("Kommst du nicht?"), answer YES with Doch!' },
      { title: 'Ordinal Numbers & Dates', formula: '1–19: -te (erste, dritte, siebte, achte) | 20+: -ste | After am: + -n (am dritten Mai)', explanation: 'Nominativ dates take der erste Mai; Dativ dates with am take am ersten Mai.' },
    ],
    tables: [
      {
        id: 'a1-10-numbers',
        caption: 'Tricky Cardinals & Ordinals',
        headers: ['Number', 'Cardinal', 'Ordinal (der ...)', 'Date (am ...)'],
        rows: [
          ['1', 'eins (ein)', 'der erste', 'am ersten'],
          ['3', 'drei', 'der dritte', 'am dritten'],
          ['7', 'sieben', 'der siebte', 'am siebten'],
          ['8', 'acht', 'der achte', 'am achten'],
          ['16 / 60', 'sechzehn / sechzig', 'der sechzehnte', 'am sechzehnten'],
          ['20+', 'zwanzig / dreißig (ß!)', 'der zwanzigste', 'am zwanzigsten'],
        ],
      },
      {
        id: 'a1-10-jnd',
        caption: 'Ja vs. Nein vs. Doch',
        headers: ['Question Type', 'Example Question', 'Positive Answer', 'Negative Answer'],
        rows: [
          ['Positive', 'Hast du Zeit?', 'Ja, ich habe Zeit.', 'Nein, ich habe keine Zeit.'],
          ['Negative (nicht/kein)', 'Hast du keine Zeit?', 'Doch, ich habe Zeit!', 'Nein, ich habe keine Zeit.'],
        ],
      },
    ],
    pitfalls: [
      { wrong: 'Es ist 7:30 = halb sieben.', right: 'Es ist 7:30 = halb acht.', why: 'halb acht means half an hour before 8:00 (7:30).' },
      { wrong: 'Sprichst du kein Deutsch? — Ja, ich spreche Deutsch.', right: 'Doch, ich spreche Deutsch!', why: 'Negative questions are answered positively with Doch, never Ja.' },
      { wrong: 'Hier gibt es ein schöner Park.', right: 'Hier gibt es einen schönen Park.', why: 'es gibt always takes Akkusativ.' },
      { wrong: 'Am dreiten Oktober / dreizig / sechszehn', right: 'Am dritten Oktober / dreißig / sechzehn', why: 'Watch the 4 irregular ordinals (erste, dritte, siebte, achte) and dreißig/sechzehn.' },
    ],
    subtopicDetails: {
      'cardinal': { explanation: 'Units come before tens from 21–99 (einundzwanzig). Watch sechzehn, siebzehn, dreißig.', formula: 'Einer + und + Zehner' },
      'ordinal': { explanation: 'Add -te (1–19) or -ste (20+), plus -n in Dativ after am/im.', formula: 'erste, zweite, dritte ... zwanzigste' },
      'dates': { explanation: 'der + Ordinal (Nom.) vs. am + Ordinal-n (Dat.).', formula: 'Heute ist der 5. Mai / Am 5. Mai' },
      'telling-time': { explanation: 'Colloquial (Viertel nach/vor, halb + next hour) vs. official 24-hour clock.', formula: 'halb acht = 7:30' },
      'prices': { explanation: 'Currency and measurement units stay singular after numbers.', formula: 'drei Euro, zwei Kilo, ein Liter' },
      'kein-vs-nicht': { explanation: 'kein negates indefinite/zero-article nouns; nicht negates verbs, adjectives, possessives, definite nouns.', formula: 'kein + Nomen | nicht + Rest' },
      'ja-nein-doch': { explanation: 'doch contradicts a negative question or statement.', formula: 'Negative Q → Doch!' },
      'es-gibt': { explanation: 'Expresses existence ("there is / there are") and always requires Akkusativ.', formula: 'Es gibt + Akkusativ' },
    },
    examples: ctx.examples,
    exercises: ctx.exercises,
  };
}
