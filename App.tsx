
import React, { useState, useEffect, useCallback } from 'react';
import { ChatInterface } from './components/ChatInterface';
import { askWithKnowledgeBase, synthesizeSpeech } from './services/geminiService';
import { useSpeechToText } from './hooks/useSpeechToText';
import { useTextToSpeech } from './hooks/useTextToSpeech';
import { calculateCost } from './utils/cost';
import type { Message } from './types';

const INITIAL_FAQ_QUESTIONS = [
  "Berapa biaya sekolah untuk tahun ajaran 2026/2027, dan apakah ada penawaran khusus?",
  "Apa yang membedakan Gen A Academy dari sekolah lain?",
  "Seperti apa kurikulum dan cara belajar di Gen A Academy?",
  "Klub, kegiatan, dan fasilitas apa yang tersedia untuk siswa?",
  "Anak saya kelas 4. Mata pelajaran apa yang akan dipelajari, dan seperti apa jadwalnya?",
  "Bagaimana sekolah mendukung pengembangan karakter siswa?",
  "Apa pilihan siswa setelah lulus?",
  "Bagaimana cara mendaftar?",
];


const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: "Selamat datang di Gen A Academy! Saya asisten AI yang siap membantu Anda mengenal sekolah kami, mulai dari kurikulum hingga biaya. Sebagai catatan, semua informasi di sini hanyalah data contoh untuk demo chatbot. Ada yang bisa saya bantu hari ini?",
    },
  ]);
  const [knowledgeBase, setKnowledgeBase] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [faqQuestions, setFaqQuestions] = useState<string[]>(INITIAL_FAQ_QUESTIONS);

  const { isListening, transcript, startListening, stopListening } = useSpeechToText();
  const { speak, isPlaying } = useTextToSpeech(synthesizeSpeech);
  
  useEffect(() => {
    fetch('/data/knowledgeBase.txt')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.text();
      })
      .then((text) => setKnowledgeBase(text))
      .catch((err) => {
        console.error('Failed to load knowledge base:', err);
        setError('Failed to load the knowledge base. Please check if public/data/knowledgeBase.txt exists.');
      });
  }, []);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    // Remove the asked question from the list of suggestions
    setFaqQuestions(prevFaqs => prevFaqs.filter(q => q !== text));

    const newUserMessage: Message = { role: 'user', text };
    setMessages((prevMessages) => [...prevMessages, newUserMessage]);
    setIsLoading(true);
    setError(null);

    try {
      if (!knowledgeBase) {
        throw new Error("Knowledge base not loaded yet.");
      }
      const responseText = await askWithKnowledgeBase(text, knowledgeBase);
      const cost = calculateCost(text, responseText);
      const newAiMessage: Message = { role: 'model', text: responseText, cost: cost };
      setMessages((prevMessages) => [...prevMessages, newAiMessage]);
      speak(responseText);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error('Error fetching response from Gemini:', errorMessage);
      setError(`Sorry, I couldn't get a a response. Error: ${errorMessage}`);
      const errorAiMessage: Message = { role: 'model', text: `Sorry, an error occurred: ${errorMessage}` };
      setMessages((prevMessages) => [...prevMessages, errorAiMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading, knowledgeBase, speak]);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
      <header className="bg-gray-800/50 backdrop-blur-sm p-4 border-b border-gray-700 shadow-lg">
        <h1 className="text-xl font-bold text-center text-cyan-400">Gen A Academy Chatbot</h1>
        <p className="text-center text-sm text-gray-400">Asisten AI untuk informasi dan layanan pelanggan</p>
        <p className="text-center text-xs text-amber-300 mt-1">Demo: semua informasi sekolah, termasuk harga, hanyalah data contoh.</p>
      </header>
      <ChatInterface
        messages={messages}
        isLoading={isLoading}
        error={error}
        onSendMessage={handleSendMessage}
        isListening={isListening}
        transcript={transcript}
        startListening={startListening}
        stopListening={stopListening}
        isAiSpeaking={isPlaying}
        faqQuestions={faqQuestions}
      />
    </div>
  );
};

export default App;