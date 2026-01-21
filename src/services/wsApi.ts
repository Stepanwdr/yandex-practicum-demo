import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

// Сообщение чата. system=true означает служебное сообщение о состоянии соединения
export type Message = {
  text: string;
  system?: boolean;
};

let socket: WebSocket | null = null;
let shouldReconnect = true;
let reconnectAttempts = 0;
const MAX_RECONNECT_ATTEMPTS = 5;

function openSocket(onMessage: (data: string) => void, onStatus: (text: string) => void) {
  if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
    return;
  }

  onStatus('Подключаемся…');
  socket = new WebSocket('wss://echo.websocket.org');

  socket.onopen = () => {
    reconnectAttempts = 0;
    onStatus('✅ Подключено');
  };
  socket.onmessage = (event) => {
    onMessage(event.data);
  };
  socket.onerror = () => {
    onStatus('❌ Ошибка соединения');
  };
  socket.onclose = () => {
    onStatus('🔌 Соединение закрыто');
    if (shouldReconnect && reconnectAttempts < MAX_RECONNECT_ATTEMPTS) {
      reconnectAttempts += 1;
      setTimeout(() => openSocket(onMessage, onStatus), Math.min(1000 * reconnectAttempts, 5000));
    }
  };
}

export const wsApi = createApi({
  reducerPath: 'wsApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    subscribeToMessages: builder.query<Message[], void>({
      queryFn: () => ({ data: [] }),

      async onCacheEntryAdded(
        _,
        { updateCachedData, cacheEntryRemoved }
      ) {
        shouldReconnect = true;

        openSocket(
          // onMessage
          (data) => {
            updateCachedData((draft) => {
              draft.push({ text: data });
            });
          },
          // onStatus
          (text) => {
            updateCachedData((draft) => {
              draft.push({ text, system: true });
            });
          }
        );

        // Очистка при отписке
        await cacheEntryRemoved;
        shouldReconnect = false;
        if (socket) {
          try { socket.close(); } catch {}
          socket = null;
        }
      },
    }),

    // Мутация для отправки сообщений по активному WebSocket
    sendMessage: builder.mutation<void, string>({
      async queryFn(message: string) {
        if (!socket || socket.readyState !== WebSocket.OPEN) {
          return { error: { status: 'CUSTOM_ERROR', error: 'Нет активного WebSocket-соединения' } as any };
        }
        try {
          socket.send(message);
          return { data: undefined };
        } catch (e) {
          return { error: { status: 'CUSTOM_ERROR', error: 'Не удалось отправить сообщение' } as any };
        }
      },
    }),

    // Мутация для ручного переподключения
    reconnect: builder.mutation<void, void>({
      async queryFn(_, { dispatch }) {
        shouldReconnect = true;
        reconnectAttempts = 0;
        try { socket?.close(); } catch {}
        // Пушнем служебный статус в кэш
        dispatch(
          wsApi.util.updateQueryData('subscribeToMessages', undefined, (draft) => {
            draft.push({ text: 'Переподключение…', system: true });
          })
        );
        return { data: undefined };
      },
    }),
  }),
});

export const { useSubscribeToMessagesQuery, useSendMessageMutation, useReconnectMutation } = wsApi;
