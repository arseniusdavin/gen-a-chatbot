import { useState, useEffect, useRef } from 'react';

// FIX: Add type definition for SpeechRecognition to resolve 'Cannot find name' error.
// The SpeechRecognition API is browser-specific and may not be included in default TypeScript DOM typings.
// This interface defines the properties and methods used within this hook.
interface SpeechRecognition {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: any) => void;
  onend: () => void;
  onerror: (event: any) => void;
  start: () => void;
  stop: () => void;
}

const getSpeechRecognition = (): ({ new (): SpeechRecognition }) | undefined => {
  if (typeof window !== 'undefined') {
    // Fix for TS2339: Property 'SpeechRecognition' and 'webkitSpeechRecognition' do not exist on type 'Window'.
    // Cast to any to access these browser-specific APIs.
    return (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  }
  return undefined;
};

// Fix for TS2693: Rename constant to avoid shadowing the built-in 'SpeechRecognition' type.
const SpeechRecognitionAPI = getSpeechRecognition();

export const useSpeechToText = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    if (!SpeechRecognitionAPI) {
      console.warn('Speech Recognition is not supported in this browser.');
      return;
    }

    const recognition = new SpeechRecognitionAPI();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'id-ID';

    recognition.onresult = (event) => {
      let finalTranscript = '';
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          finalTranscript += event.results[i][0].transcript;
        } else {
          interimTranscript += event.results[i][0].transcript;
        }
      }
      setTranscript(finalTranscript + interimTranscript);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
    };

    recognitionRef.current = recognition;
  }, []);

  const startListening = () => {
    if (recognitionRef.current && !isListening) {
      setTranscript('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  return { isListening, transcript, startListening, stopListening, hasRecognitionSupport: !!SpeechRecognitionAPI };
};