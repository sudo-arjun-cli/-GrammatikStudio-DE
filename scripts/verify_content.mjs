import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { defArt, indefArt, demArt, inflectAdj, buildNP, persPron, reflPron } from './generate/inflect.mjs';
import { NOUN_BY_ID, ADJ_BY_ID } from './generate/lexicon.mjs';
import { TOPICS_META, CHECKLIST_ITEMS, SAMPLE_TYPES, EXERCISE_TYPES } from './generate/curriculum.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.resolve(__dirname, '..', 'public', 'data');

function runMorphologyTests() {
  // Articles
  assert.equal(defArt('m', 'nom'), 'der');
  assert.equal(defArt('m', 'akk'), 'den');
  assert.equal(defArt('m', 'dat'), 'dem');
  assert.equal(defArt('m', 'gen'), 'des');
  assert.equal(defArt('f', 'dat'), 'der');
  assert.equal(defArt('n', 'akk'), 'das');
  assert.equal(defArt('m', 'dat', true), 'den');
  assert.equal(defArt('f', 'gen', true), 'der');

  // Indefinite & Possessive (including euer stem reduction)
  assert.equal(indefArt('m', 'nom', 'ein'), 'ein');
  assert.equal(indefArt('m', 'akk', 'ein'), 'einen');
  assert.equal(indefArt('f', 'nom', 'ein'), 'eine');
  assert.equal(indefArt('f', 'nom', 'euer'), 'eure');
  assert.equal(indefArt('m', 'akk', 'euer'), 'euren');
  assert.equal(indefArt('n', 'dat', 'euer'), 'eurem');
  assert.equal(indefArt('n', 'nom', 'euer'), 'euer');
  assert.equal(indefArt('m', 'akk', 'kein', true), 'keine');

  // Demonstrative
  assert.equal(demArt('m', 'akk'), 'diesen');
  assert.equal(demArt('n', 'nom'), 'dieses');
  assert.equal(demArt('f', 'dat'), 'dieser');

  // Adjective declension & irregular stems (hoch, teuer, dunkel)
  assert.equal(inflectAdj(ADJ_BY_ID.gut, 'def', 'm', 'nom'), 'gute');
  assert.equal(inflectAdj(ADJ_BY_ID.gut, 'def', 'm', 'akk'), 'guten');
  assert.equal(inflectAdj(ADJ_BY_ID.gut, 'indef', 'm', 'nom'), 'guter');
  assert.equal(inflectAdj(ADJ_BY_ID.gut, 'indef', 'n', 'nom'), 'gutes');
  assert.equal(inflectAdj(ADJ_BY_ID.hoch, 'indef', 'm', 'nom'), 'hoher');
  assert.equal(inflectAdj(ADJ_BY_ID.teuer, 'def', 'm', 'akk'), 'teuren');
  assert.equal(inflectAdj(ADJ_BY_ID.dunkel, 'indef', 'n', 'nom'), 'dunkles');
  assert.equal(inflectAdj(ADJ_BY_ID.frisch, 'zero', 'n', 'akk'), 'frisches');
  assert.equal(inflectAdj(ADJ_BY_ID.gut, 'zero', 'm', 'dat'), 'gutem');

  // Weak nouns & Dativ plural
  assert.equal(buildNP(NOUN_BY_ID.student, { det: 'def', kase: 'akk' }), 'den Studenten');
  assert.equal(buildNP(NOUN_BY_ID.herr, { det: 'def', kase: 'dat' }), 'dem Herrn');
  assert.equal(buildNP(NOUN_BY_ID.kind, { det: 'def', kase: 'dat', pl: true }), 'den Kindern');
  assert.equal(buildNP(NOUN_BY_ID.auto, { det: 'def', kase: 'dat', pl: true }), 'den Autos');

  // Pronouns
  assert.equal(persPron('er', 'akk'), 'ihn');
  assert.equal(persPron('er', 'dat'), 'ihm');
  assert.equal(persPron('siePl', 'dat'), 'ihnen');
  assert.equal(persPron('Sie', 'dat'), 'Ihnen');
  assert.equal(reflPron('ich', 'akk'), 'mich');
  assert.equal(reflPron('ich', 'dat'), 'mir');
  console.log('✓ 34 German morphology unit assertions passed.');
}

async function verifyGeneratedData() {
  const manifestRaw = await fs.readFile(path.join(DATA_DIR, 'manifest.json'), 'utf8');
  const manifest = JSON.parse(manifestRaw);

  assert.equal(manifest.topics.length, 30, 'Expected 30 topics (10 A1 + 10 A2 + 10 B1)');
  assert.equal(manifest.checklist.length, 39, 'Expected 39 checklist items (13 A1 + 13 A2 + 13 B1)');
  assert.equal(CHECKLIST_ITEMS.length, 39);

  let totalExamples = 0;
  let totalExercises = 0;

  for (const meta of TOPICS_META) {
    const topicPath = path.join(DATA_DIR, 'topics', `${meta.id}.json`);
    const topic = JSON.parse(await fs.readFile(topicPath, 'utf8'));

    assert.ok(topic.examples.length >= 100, `${meta.id} has only ${topic.examples.length} examples (need >= 100)`);
    assert.ok(topic.exercises.length >= 100, `${meta.id} has only ${topic.exercises.length} exercises (need >= 100)`);

    // Check unique examples
    const deSet = new Set();
    const exSubCoverage = new Set();
    const sampleTypeCoverage = new Set();
    for (const ex of topic.examples) {
      assert.ok(!deSet.has(ex.de), `Duplicate example in ${meta.id}: ${ex.de}`);
      deSet.add(ex.de);
      assert.ok(ex.de && ex.en, `Missing de/en in ${ex.id}`);
      assert.ok(!/[{}]|undefined|NaN|\s{2,}/.test(ex.de), `Dirty string in ${ex.id}: ${ex.de}`);
      assert.ok(SAMPLE_TYPES.includes(ex.type), `Invalid sample type in ${ex.id}: ${ex.type}`);
      exSubCoverage.add(ex.subtopicId);
      sampleTypeCoverage.add(ex.type);
    }

    // Check every sample type appears
    for (const st of SAMPLE_TYPES) {
      assert.ok(sampleTypeCoverage.has(st), `${meta.id} missing sample type: ${st}`);
    }

    // Check exercises
    const qSubCoverage = new Set();
    const qTypeCoverage = new Set();
    for (const q of topic.exercises) {
      assert.ok(EXERCISE_TYPES.includes(q.type), `Invalid exercise type: ${q.type}`);
      qSubCoverage.add(q.subtopicId);
      qTypeCoverage.add(q.type);
      const textBlob = JSON.stringify(q);
      assert.ok(!/undefined|NaN/.test(textBlob), `Undefined/NaN in ${q.id}`);

      if (q.type === 'mcq' || q.type === 'error_fix') {
        assert.ok(Array.isArray(q.options) && q.options.length >= 3, `Bad options in ${q.id}`);
        assert.ok(q.answerIndex >= 0 && q.answerIndex < q.options.length, `Bad answerIndex in ${q.id}`);
      } else if (q.type === 'fill' || q.type === 'transform') {
        assert.ok(Array.isArray(q.acceptedAnswers) && q.acceptedAnswers.length > 0 && q.acceptedAnswers[0].length > 0, `Bad acceptedAnswers in ${q.id}`);
      } else if (q.type === 'reorder') {
        assert.ok(Array.isArray(q.tokens) && q.tokens.length >= 3, `Too few tokens in ${q.id}`);
        assert.equal(q.tokens.length, q.correctOrder.length, `Token length mismatch in ${q.id}`);
        assert.notDeepEqual(q.tokens, q.correctOrder, `Unshuffled reorder tokens in ${q.id}`);
      } else if (q.type === 'contrast') {
        assert.ok(Array.isArray(q.pair) && q.pair.length === 2, `Bad contrast pair in ${q.id}`);
        assert.ok(q.answerIndex === 0 || q.answerIndex === 1, `Bad contrast answerIndex in ${q.id}`);
      }
    }

    assert.ok(qTypeCoverage.size === 6, `${meta.id} only has ${qTypeCoverage.size}/6 exercise types`);

    // Check all subtopics covered
    for (const st of meta.subtopics) {
      assert.ok(exSubCoverage.has(st.id), `${meta.id} subtopic "${st.id}" has 0 examples`);
      assert.ok(qSubCoverage.has(st.id), `${meta.id} subtopic "${st.id}" has 0 exercises`);
      assert.ok(topic.subtopicDetails && topic.subtopicDetails[st.id], `${meta.id} missing subtopicDetails for "${st.id}"`);
    }

    totalExamples += topic.examples.length;
    totalExercises += topic.exercises.length;
    console.log(`  ✓ ${meta.id} (${meta.title}): ${topic.examples.length} examples, ${topic.exercises.length} exercises, ${meta.subtopics.length} subtopics`);
  }

  console.log(`\n✓ ALL VERIFIED: ${totalExamples} total examples, ${totalExercises} total exercises across 30 topics.`);
}

runMorphologyTests();
verifyGeneratedData().catch((err) => {
  console.error('VERIFICATION FAILED:', err);
  process.exit(1);
});
