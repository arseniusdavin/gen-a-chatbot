import React, { useRef, useEffect } from 'react';
import type { Message } from '../types';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { FaqSuggestions } from './FaqSuggestions';

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (text: string) => void;
  isListening: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  isAiSpeaking: boolean;
  faqQuestions: string[];
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({
  messages,
  isLoading,
  error,
  onSendMessage,
  isListening,
  transcript,
  startListening,
  stopListening,
  isAiSpeaking,
  faqQuestions,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const showFaq = !isLoading && messages.length > 0 && messages[messages.length - 1].role === 'model' && faqQuestions.length > 0;

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <main className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} isAiSpeaking={isAiSpeaking && index === messages.length - 1 && msg.role === 'model'} />
        ))}
        {isLoading && (
          <ChatMessage message={{ role: 'model', text: '...' }} isLoading={true} />
        )}
        {showFaq && (
          <FaqSuggestions questions={faqQuestions} onQuestionClick={onSendMessage} />
        )}
        <div ref={messagesEndRef} />
      </main>
      {error && <div className="p-4 text-center text-red-400 bg-red-900/50">{error}</div>}
      <footer className="bg-gray-800/70 backdrop-blur-md p-4 border-t border-gray-700">
        <ChatInput
          onSendMessage={onSendMessage}
          isLoading={isLoading}
          isListening={isListening}
          transcript={transcript}
          startListening={startListening}
          stopListening={stopListening}
        />
      </footer>
    </div>
  );
};
