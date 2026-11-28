import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { TOPICS_META, CHECKLIST_ITEMS, LEARNING_PHASES, SAMPLE_TYPES, EXERCISE_TYPES } from './generate/curriculum.mjs';
import { buildA1_01, buildA1_02, buildA1_03, buildA1_04, buildA1_05 } from './generate/a1_01_05.mjs';
import { buildA1_06, buildA1_07, buildA1_08, buildA1_09, buildA1_10 } from './generate/a1_06_10.mjs';
import { buildA2_01, buildA2_02, buildA2_03, buildA2_04, buildA2_05 } from './generate/a2_01_05.mjs';
import { buildA2_06, buildA2_07, buildA2_08, buildA2_09, buildA2_10 } from './generate/a2_06_10.mjs';
import { buildB1_01, buildB1_02, buildB1_03, buildB1_04, buildB1_05 } from './generate/b1_01_05.mjs';
import { buildB1_06, buildB1_07, buildB1_08, buildB1_09, buildB1_10 } from './generate/b1_06_10.mjs';
import { expandTopicIfNeeded } from './generate/topic_expansions.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'public', 'data');
const TOPICS_DIR = path.join(DATA_DIR, 'topics');

const BUILDERS = [
  buildA1_01, buildA1_02, buildA1_03, buildA1_04, buildA1_05,
  buildA1_06, buildA1_07, buildA1_08, buildA1_09, buildA1_10,
  buildA2_01, buildA2_02, buildA2_03, buildA2_04, buildA2_05,
  buildA2_06, buildA2_07, buildA2_08, buildA2_09, buildA2_10,
  buildB1_01, buildB1_02, buildB1_03, buildB1_04, buildB1_05,
  buildB1_06, buildB1_07, buildB1_08, buildB1_09, buildB1_10,
];

async function main() {
  await fs.mkdir(TOPICS_DIR, { recursive: true });

  const topicSummaries = [];
  let totalExamples = 0;
  let totalExercises = 0;

  for (const build of BUILDERS) {
    const topic = build();
    expandTopicIfNeeded(topic);
    const outPath = path.join(TOPICS_DIR, `${topic.id}.json`);
    await fs.writeFile(outPath, JSON.stringify(topic), 'utf8');

    totalExamples += topic.examples.length;
    totalExercises += topic.exercises.length;

    const sampleCounts = Object.fromEntries(SAMPLE_TYPES.map(t => [t, 0]));
    for (const ex of topic.examples) sampleCounts[ex.type] = (sampleCounts[ex.type] || 0) + 1;

    const exerciseCounts = Object.fromEntries(EXERCISE_TYPES.map(t => [t, 0]));
    for (const q of topic.exercises) exerciseCounts[q.type] = (exerciseCounts[q.type] || 0) + 1;

    topicSummaries.push({
      id: topic.id,
      level: topic.level,
      order: topic.order,
      title: topic.title,
      deTitle: topic.deTitle,
      subtitle: topic.subtitle,
      subtopics: topic.subtopics,
      exampleCount: topic.examples.length,
      exerciseCount: topic.exercises.length,
      sampleCounts,
      exerciseCounts,
    });
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    levels: [
      { id: 'A1', title: 'A1 German Grammar', badge: 'Beginner • Foundation level', description: 'Build rock-solid German sentence structure, cases, articles, verbs, prepositions, and Perfekt.' },
      { id: 'A2', title: 'A2 German Grammar', badge: 'Elementary • Building complex sentences', description: 'Master Wechselpräpositionen, Nebensätze, Präteritum, adjective declension, Futur I, and Konjunktiv II.' },
      { id: 'B1', title: 'B1 German Grammar', badge: 'Intermediate • Independent mastery', description: 'Master Genitiv, N-Deklination, Plusquamperfekt, Passiv, past Konjunktiv II, Partizip I/II, and B1 connectors.' },
    ],
    totalExamples,
    totalExercises,
    topics: topicSummaries,
    checklist: CHECKLIST_ITEMS,
    learningPhases: LEARNING_PHASES,
    sampleTypes: SAMPLE_TYPES,
    exerciseTypes: EXERCISE_TYPES,
  };

  await fs.writeFile(path.join(DATA_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  console.log(`Generated ${topicSummaries.length} topics: ${totalExamples} examples, ${totalExercises} exercises.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
