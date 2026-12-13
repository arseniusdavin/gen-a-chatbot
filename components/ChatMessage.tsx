
import React from 'react';
import type { Message } from '../types';
import { UserIcon, AiIcon, SoundWaveIcon } from './icons/Icons';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
  isAiSpeaking?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isLoading = false, isAiSpeaking = false }) => {
  const isModel = message.role === 'model';

  return (
    <div className={`flex flex-col ${!isModel ? 'items-end' : 'items-start'}`}>
      <div className={`flex items-start gap-4 ${!isModel ? 'justify-end' : ''}`}>
        {isModel && <div className="flex-shrink-0 w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">{AiIcon}</div>}
        
        <div className={`max-w-xl p-4 rounded-2xl ${isModel ? 'bg-gray-700 rounded-tl-none' : 'bg-indigo-600 rounded-br-none text-white'}`}>
          {isLoading ? (
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
              <span className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></span>
            </div>
          ) : (
            <p className="whitespace-pre-wrap">{message.text}</p>
          )}
        </div>

        {!isModel && <div className="flex-shrink-0 w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">{UserIcon}</div>}
        
        {isModel && isAiSpeaking && (
          <div className="self-center text-cyan-400" title="AI is speaking">
              {SoundWaveIcon}
          </div>
        )}
      </div>
      {isModel && message.cost && message.cost > 0 && !isLoading && (
        <p className="text-xs text-gray-500 mt-1 ml-14">
            Perkiraan Biaya: {message.cost.toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 6 })}
        </p>
      )}
    </div>
  );
};