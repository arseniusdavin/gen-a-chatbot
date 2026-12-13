import React from 'react';

interface FaqSuggestionsProps {
  questions: string[];
  onQuestionClick: (question: string) => void;
}

export const FaqSuggestions: React.FC<FaqSuggestionsProps> = ({ questions, onQuestionClick }) => {
  return (
    <div className="px-4 md:px-6 py-4">
      <h3 className="text-sm font-semibold text-gray-400 mb-3">Atau coba salah satu pertanyaan ini:</h3>
      <div className="flex flex-col gap-2">
        {questions.map((q, i) => (
          <button
            key={i}
            onClick={() => onQuestionClick(q)}
            className="bg-gray-700/50 text-sm text-left text-cyan-300 border border-gray-600 rounded-lg px-4 py-2 hover:bg-gray-600/70 hover:border-cyan-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            {`${i + 1}. ${q}`}
          </button>
        ))}
      </div>
    </div>
  );
};
