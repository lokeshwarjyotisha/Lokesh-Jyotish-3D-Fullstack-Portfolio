// Web Speech API wrapper prioritizing authentic Indian Male Voice narration
import { Region } from './localization';

let speechEnabled = true;

// Preload voices when browser is ready
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  if (window.speechSynthesis.onvoiceschanged !== undefined) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }
}

export const toggleSpeech = (): boolean => {
  speechEnabled = !speechEnabled;
  if (!speechEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  return speechEnabled;
};

export const isSpeechEnabled = (): boolean => speechEnabled;

export const speakText = (text: string, region: Region = 'IN') => {
  if (!speechEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }

  try {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();

    // Indian Male Voice Configuration
    utterance.lang = region === 'IN' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.94; // Calm, clear tempo
    utterance.pitch = 0.86; // Deeper, confident Indian male tone
    utterance.volume = 1.0;

    // Search criteria for Indian Male Voices across various OS & Browsers (Android, Chrome, Windows, iOS)
    const indianMaleKeywords = [
      'rishi', 'ravi', 'prabhat', 'hemant', 'google हिन्दी', 'google english (india)', 
      'microsoft ravi', 'hi-in', 'en-in', 'indian male', 'male'
    ];

    let selectedVoice = voices.find(v => {
      const name = v.name.toLowerCase();
      const lang = v.lang.toLowerCase();
      const isIndian = lang.includes('in') || lang.includes('hi') || name.includes('india') || name.includes('hindi');
      const isMale = name.includes('male') || name.includes('rishi') || name.includes('ravi') || name.includes('prabhat') || name.includes('hemant') || name.includes('guy');
      return isIndian && isMale;
    });

    if (!selectedVoice) {
      selectedVoice = voices.find(v => {
        const name = v.name.toLowerCase();
        const lang = v.lang.toLowerCase();
        return (lang.includes('hi-in') || lang.includes('en-in') || lang.includes('hi_in')) && !name.includes('female') && !name.includes('zira') && !name.includes('kalpana');
      });
    }

    if (!selectedVoice) {
      selectedVoice = voices.find(v => v.lang.toLowerCase().includes('in') || v.lang.toLowerCase().includes('hi'));
    }

    if (!selectedVoice) {
      // Fallback male voice
      selectedVoice = voices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('daniel'));
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    window.speechSynthesis.speak(utterance);
  } catch (e) {
    // Ignore speech synthesis errors gracefully
  }
};



