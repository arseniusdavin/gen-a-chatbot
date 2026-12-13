
import React, { useState, useEffect } from 'react';
import { SendIcon, MicrophoneIcon, StopIcon } from './icons/Icons';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  isLoading: boolean;
  isListening: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
}

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, isListening, transcript, startListening, stopListening }) => {
  const [text, setText] = useState('');

  useEffect(() => {
    if (transcript) {
      setText(transcript);
    }
  }, [transcript]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim() && !isLoading) {
      onSendMessage(text);
      setText('');
    }
  };

  const handleMicClick = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <div className="relative flex-1">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={isListening ? 'Mendengarkan...' : 'Ajukan pertanyaan...'}
          className="w-full bg-gray-700 text-white rounded-full py-3 px-6 pr-24 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition duration-300"
          disabled={isLoading}
        />
        <button
          type="button"
          onClick={handleMicClick}
          className={`absolute right-14 top-1/2 -translate-y-1/2 p-2 rounded-full transition-colors ${isListening ? 'text-red-500 bg-red-900/50 animate-pulse' : 'text-gray-400 hover:text-cyan-400 hover:bg-gray-600'}`}
          disabled={isLoading}
          aria-label={isListening ? "Berhenti mendengarkan" : "Mulai mendengarkan"}
        >
          {isListening ? StopIcon : MicrophoneIcon}
        </button>
      </div>
      <button
        type="submit"
        disabled={isLoading || !text.trim()}
        className="bg-cyan-600 text-white rounded-full p-3 hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
        aria-label="Kirim pesan"
      >
        {SendIcon}
      </button>
    </form>
  );
};