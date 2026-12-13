
import { useState, useCallback, useRef, useEffect } from 'react';
import { decode, decodeAudioData } from '../utils/audio';

export const useTextToSpeech = (synthesizeSpeech: (text: string) => Promise<string>) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);

  useEffect(() => {
    // Initialize AudioContext on user interaction (or at least, not on first render for all browsers)
    const initAudioContext = () => {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
    };
    
    // Using a general event listener is more robust
    const events = ['click', 'touchstart', 'keydown'];
    events.forEach(event => window.addEventListener(event, initAudioContext, { once: true }));

    return () => {
      events.forEach(event => window.removeEventListener(event, initAudioContext));
      audioContextRef.current?.close();
    };
  }, []);
  
  const speak = useCallback(async (text: string) => {
    if (!text || isPlaying) return;

    if (!audioContextRef.current) {
        console.error("AudioContext not initialized. User interaction might be required.");
        return;
    }
    
    // Resume context if it was suspended
    if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
    }
    
    // Stop any currently playing audio
    if (sourceRef.current) {
        sourceRef.current.stop();
    }

    setIsPlaying(true);
    try {
      const base64Audio = await synthesizeSpeech(text);
      const audioData = decode(base64Audio);
      const audioBuffer = await decodeAudioData(audioData, audioContextRef.current, 24000, 1);
      
      const source = audioContextRef.current.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContextRef.current.destination);
      source.onended = () => {
        setIsPlaying(false);
        sourceRef.current = null;
      };
      source.start();
      sourceRef.current = source;
    } catch (error) {
      console.error('Failed to play audio:', error);
      setIsPlaying(false);
    }
  }, [isPlaying, synthesizeSpeech]);

  return { speak, isPlaying };
};
