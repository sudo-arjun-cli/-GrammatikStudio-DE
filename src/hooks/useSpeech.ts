import { useCallback, useState } from 'react';

export function useSpeech() {
  const [slowMode, setSlowMode] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);

  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speak = useCallback(
    (text: string, id?: string) => {
      if (!supported) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'de-DE';
        utter.rate = slowMode ? 0.8 : 1.0;

        const voices = window.speechSynthesis.getVoices();
        const deVoice = voices.find(v => v.lang.toLowerCase().startsWith('de'));
        if (deVoice) utter.voice = deVoice;

        setSpeakingId(id || text);
        utter.onend = () => setSpeakingId(null);
        utter.onerror = () => setSpeakingId(null);
        window.speechSynthesis.speak(utter);
      } catch {
        setSpeakingId(null);
      }
    },
    [supported, slowMode]
  );

  return { supported, slowMode, setSlowMode, speakingId, speak };
}
