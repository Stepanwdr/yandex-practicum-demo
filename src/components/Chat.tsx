import { useMemo, useState } from 'react';
import { useSubscribeToMessagesQuery, useSendMessageMutation, useReconnectMutation } from "@/services/wsApi";

export const Chat = () => {
  const { data: messages = [], isLoading } = useSubscribeToMessagesQuery();
  const [sendMessage] = useSendMessageMutation();
  const [reconnect] = useReconnectMutation();

  const [text, setText] = useState('');

  const status = useMemo(() => {
    const lastSystem = [...messages].reverse().find(m => m.system);
    return lastSystem?.text ?? (isLoading ? 'Подключаемся…' : '');
  }, [messages, isLoading]);

  const isConnected = status.includes('Подключено');
  const isConnecting = status.includes('Подключаемся');

  const onSend = async () => {
    if (!text.trim()) return;
    await sendMessage(text.trim());
    setText('');
  };

  return (
    <section>
      <h2>Чат на WebSocket</h2>

      {/* UI-состояния */}
      {status && <p>{status}</p>}

      <div style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Введите сообщение"
          style={{ flex: 1 }}
        />
        <button onClick={onSend} disabled={!isConnected || !text.trim()}>Отправить</button>
        <button onClick={() => reconnect()} disabled={isConnecting}>
          Переподключиться
        </button>
      </div>

      <ul>
        {messages.map((msg, index) => (
          <li key={index} style={{ color: msg.system ? '#666' : undefined }}>
            {msg.text}
          </li>
        ))}
      </ul>

      <p style={{ fontSize: 12, color: '#666' }}>
        Подсказка: эхо-сервер вернёт вам то же сообщение. Попробуйте отправить несколько раз и затем отключить/восстановить соединение.
      </p>
    </section>
  );
};
