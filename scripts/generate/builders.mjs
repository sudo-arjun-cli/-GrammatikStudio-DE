import { TOPICS_META, SAMPLE_TYPES } from './curriculum.mjs';
import { deterministicShuffle } from './inflect.mjs';

export function createTopicContext(topicId) {
  const meta = TOPICS_META.find(t => t.id === topicId);
  if (!meta) throw new Error(`Unknown topicId: ${topicId}`);

  const examples = [];
  const seenEx = new Set();
  const exercises = [];
  const seenQuiz = new Set();

  let exSeq = 1;
  let qSeq = 1;

  function addExample({
    subtopicId,
    type,
    de,
    en,
    highlight,
    note,
    dialogPair = undefined,
    contrastPair = undefined,
  }) {
    const cleanDe = de.replace(/\s+/g, ' ').trim();
    if (seenEx.has(cleanDe)) return false;
    seenEx.add(cleanDe);
    const chosenType = SAMPLE_TYPES.includes(type)
      ? type
      : SAMPLE_TYPES[examples.length % SAMPLE_TYPES.length];
    examples.push({
      id: `${topicId}-ex-${String(exSeq++).padStart(3, '0')}`,
      subtopicId,
      type: chosenType,
      de: cleanDe,
      en: en.trim(),
      highlight: highlight || '',
      note: note || '',
      ...(dialogPair ? { dialogPair } : {}),
      ...(contrastPair ? { contrastPair } : {}),
    });
    return true;
  }

  function addMcq({ subtopicId, difficulty = 'basis', prompt, sentence, options, answerIndex, explanation }) {
    const key = `mcq|${prompt}|${sentence}|${options[answerIndex]}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'mcq',
      difficulty,
      prompt,
      sentence,
      options,
      answerIndex,
      explanation,
    });
    return true;
  }

  function addFill({ subtopicId, difficulty = 'basis', prompt, before, after = '', acceptedAnswers, hint = '', explanation }) {
    const key = `fill|${before}|${after}|${acceptedAnswers[0]}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'fill',
      difficulty,
      prompt,
      before,
      after,
      acceptedAnswers,
      hint,
      explanation,
    });
    return true;
  }

  function addReorder({ subtopicId, difficulty = 'sicher', prompt = 'Put the words into the correct German order.', en, tokens, explanation }) {
    const key = `reorder|${tokens.join(' ')}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    const shuffled = deterministicShuffle(tokens, qSeq * 37 + examples.length);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'reorder',
      difficulty,
      prompt,
      en,
      tokens: shuffled,
      correctOrder: tokens,
      explanation,
    });
    return true;
  }

  function addErrorFix({ subtopicId, difficulty = 'sicher', prompt = 'Spot and fix the grammar mistake.', sentenceWithError, wrongSegment, options, answerIndex, correctedSentence, explanation }) {
    const key = `err|${sentenceWithError}|${correctedSentence}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'error_fix',
      difficulty,
      prompt,
      sentenceWithError,
      wrongSegment,
      options,
      answerIndex,
      correctedSentence,
      explanation,
    });
    return true;
  }

  function addTransform({ subtopicId, difficulty = 'profi', prompt, sourceSentence, instruction, acceptedAnswers, hint = '', explanation }) {
    const key = `tr|${sourceSentence}|${instruction}|${acceptedAnswers[0]}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'transform',
      difficulty,
      prompt,
      sourceSentence,
      instruction,
      acceptedAnswers,
      hint,
      explanation,
    });
    return true;
  }

  function addContrast({ subtopicId, difficulty = 'basis', prompt, sentence, pair, answerIndex, explanation }) {
    const key = `con|${sentence}|${pair.join('/')}`;
    if (seenQuiz.has(key)) return false;
    seenQuiz.add(key);
    exercises.push({
      id: `${topicId}-q-${String(qSeq++).padStart(3, '0')}`,
      subtopicId,
      type: 'contrast',
      difficulty,
      prompt,
      sentence,
      pair,
      answerIndex,
      explanation,
    });
    return true;
  }

  return {
    meta,
    examples,
    exercises,
    addExample,
    addMcq,
    addFill,
    addReorder,
    addErrorFix,
    addTransform,
    addContrast,
  };
}
