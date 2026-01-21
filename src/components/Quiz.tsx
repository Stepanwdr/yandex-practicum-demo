import { useState } from 'react';

type Option = {
  id: string;
  text: string;
  isCorrect: boolean;
};

type Props = {
  question: string;
  options: Option[];
};

export const Quiz = ({ question, options }: Props) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedOption = options.find(o => o.id === selectedId);

  return (
    <div style={{ marginBottom: 24 }}>
      <p><strong>{question}</strong></p>

      {options.map(option => (
        <label key={option.id} style={{ display: 'block', marginBottom: 4 }}>
          <input
            type="radio"
            name={question}
            checked={selectedId === option.id}
            onChange={() => setSelectedId(option.id)}
          />
          {' '}
          {option.text}
        </label>
      ))}

      {selectedOption && (
        <p>
          {selectedOption.isCorrect
            ? '✅ Верно'
            : '❌ Неверно. Попробуйте ещё раз.'}
        </p>
      )}
    </div>
  );
};
