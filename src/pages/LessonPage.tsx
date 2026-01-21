import { WebSocketLifecycleSection } from "@/sections/WebSocketLifecycleSection";
import { Quiz } from "@/components/Quiz";
import { Chat } from "@/components/Chat";
import { IntroSection } from "@/sections/IntroSection";
import { RtkQuerySection } from "@/sections/RtkQuerySection";

const quiz1 = {
  question: 'В чём ключевая особенность WebSocket?',
  options: [
    { id: 'a', text: 'Работает только с JSON', isCorrect: false },
    { id: 'b', text: 'Не требует сервера', isCorrect: false },
    {
      id: 'c',
      text: 'Поддерживает постоянное двустороннее соединение',
      isCorrect: true,
    },
    { id: 'd', text: 'Заменяет HTTP во всех случаях', isCorrect: false },
  ],
};

const quiz2 = {
  question: 'Когда вызывается onCacheEntryAdded?',
  options: [
    { id: 'a', text: 'При каждом рендере компонента', isCorrect: false },
    { id: 'b', text: 'При старте приложения', isCorrect: false },
    {
      id: 'c',
      text: 'Когда появляется подписка на данные',
      isCorrect: true,
    },
    { id: 'd', text: 'Только при ошибке запроса', isCorrect: false },
  ],
};
const quiz3 = {
  question: 'Зачем закрывать WebSocket при cacheEntryRemoved?',
  options: [
    { id: 'a', text: 'Чтобы освободить память', isCorrect: false },
    { id: 'b', text: 'Чтобы избежать утечек ресурсов', isCorrect: false },
    { id: 'c', text: 'Чтобы корректно завершить соединение', isCorrect: false },
    {
      id: 'd',
      text: 'Все варианты верны',
      isCorrect: true,
    },
  ],
};

export const LessonPage = () => {
  return (
    <main>
      <IntroSection />

      <WebSocketLifecycleSection />
      <Quiz {...quiz1} />

      <RtkQuerySection />
      <Quiz {...quiz2} />

      <Chat />
      <Quiz {...quiz3} />
    </main>
  );
};
