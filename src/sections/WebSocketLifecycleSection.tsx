export const WebSocketLifecycleSection = () => {
  return (
    <section>
      <h2>Жизненный цикл WebSocket</h2>

      <p>
        WebSocket — это постоянное соединение между браузером и сервером. В браузере оно создаётся через <code>new WebSocket(url)</code> и проходит несколько этапов:
      </p>

      <ul>
        <li><strong>Установка соединения</strong> — состояние CONNECTING → событие <code>onopen</code>.</li>
        <li><strong>Обмен сообщениями</strong> — события <code>onmessage</code> и метод <code>send</code>.</li>
        <li><strong>Обработка ошибок</strong> — событие <code>onerror</code>.</li>
        <li><strong>Закрытие соединения</strong> — событие <code>onclose</code>, состояние CLOSED.</li>
      </ul>

      <p>Мини‑пример «голого» WebSocket в браузере:</p>
      <pre style={{ background: '#f6f8fa', padding: 12, overflowX: 'auto' }}>
        <code>{`const socket = new WebSocket('wss://echo.websocket.org');

socket.onopen = () => {
  console.log('connected');
  socket.send('hello');
};

socket.onmessage = (e) => {
  console.log('got:', e.data);
};

socket.onerror = (e) => {
  console.error('ws error', e);
};

socket.onclose = () => {
  console.log('closed');
};`}</code>
      </pre>

      <p>
        В нашем демо та же логика инкапсулирована в RTK Query: соединение открывается при подписке и автоматически закрывается при отписке.
      </p>
    </section>
  );
};
