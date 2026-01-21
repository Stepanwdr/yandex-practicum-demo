export const RtkQuerySection = () => {
  return (
    <section>
      <h2>Как WebSocket работает вместе с RTK Query</h2>

      <p>
        RTK Query отлично подходит для инкапсуляции «жизненного цикла данных».
        Для WebSocket мы используем хук жизненного цикла эндпоинта —
        <strong>onCacheEntryAdded</strong>.
      </p>

      <ol>
        <li>
          Когда компонент вызывает <code>useSubscribeToMessagesQuery()</code>,
          RTK Query создаёт запись кэша и вызывает <code>onCacheEntryAdded</code> —
          здесь мы открываем WebSocket.
        </li>
        <li>
          При приходе сообщений вызываем <code>updateCachedData</code>, чтобы
          дописать данные в кэш без ручного стейта.
        </li>
        <li>
          Когда последний подписчик отписался, промис <code>cacheEntryRemoved</code>
          резолвится — это сигнал закрыть соединение и очистить ресурсы.
        </li>
      </ol>

      <p>Упрощённый фрагмент из демо:</p>
      <pre style={{ background: '#f6f8fa', padding: 12, overflowX: 'auto' }}>
        <code>{`subscribeToMessages: builder.query<Message[], void>({
  queryFn: () => ({ data: [] }),
  async onCacheEntryAdded(_, { updateCachedData, cacheEntryRemoved }) {
    const socket = new WebSocket('wss://echo.websocket.org');

    socket.onmessage = (e) => {
      updateCachedData((draft) => { draft.push({ text: e.data }); });
    };

    await cacheEntryRemoved; // отписались — закрываем
    socket.close();
  },
})`}</code>
      </pre>

      <p>
        В нашем демо добавлены также мутации <code>sendMessage</code> и
        <code>reconnect</code> для отправки сообщений через тот же сокет и
        ручного переподключения. Служебные статусы мы тоже пишем в кэш — так
        UI видит «подключаемся/подключено/ошибка/закрыто».
      </p>
    </section>
  );
};
