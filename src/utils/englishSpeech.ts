/**
 * Clean Web Speech API pronunciation helper for Grade 2 English (en-US / en-GB).
 * Gracefully degrades if browser lacks SpeechSynthesis support.
 */

let cachedEnglishVoice: SpeechSynthesisVoice | null = null;

function pickEnglishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return cachedEnglishVoice;

  // Prefer clear child-friendly en-US or en-GB voices
  const preferred =
    voices.find((v) => /en[-_]US/i.test(v.lang) && /Samantha|Google US English|Aria|Jenny|Zira|Karen/i.test(v.name)) ||
    voices.find((v) => /en[-_]GB/i.test(v.lang) && /Google UK English|Martha|Daniel|Serena/i.test(v.name)) ||
    voices.find((v) => /^en[-_]US/i.test(v.lang)) ||
    voices.find((v) => /^en[-_]GB/i.test(v.lang)) ||
    voices.find((v) => /^en/i.test(v.lang)) ||
    null;

  cachedEnglishVoice = preferred;
  return preferred;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    pickEnglishVoice();
  };
}

export function isEnglishSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopEnglishSpeech(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors in restricted environments
    }
  }
}

export function speakEnglish(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): boolean {
  if (!isEnglishSpeechSupported()) {
    options?.onEnd?.();
    return false;
  }
  const clean = text.trim();
  if (!clean) {
    options?.onEnd?.();
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(clean);
    const voice = pickEnglishVoice();
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'en-US';
    }
    utter.rate = options?.rate ?? 0.86;
    utter.pitch = options?.pitch ?? 1.05;
    utter.onstart = () => options?.onStart?.();
    utter.onend = () => options?.onEnd?.();
    utter.onerror = () => options?.onEnd?.();
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    options?.onEnd?.();
    return false;
  }
}
