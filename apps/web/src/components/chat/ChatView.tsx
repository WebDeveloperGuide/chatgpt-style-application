import { useOutletContext } from 'react-router-dom';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';
import { WelcomeScreen } from './WelcomeScreen';
import type { useChat } from '@/hooks/useChat';

type ChatContext = ReturnType<typeof useChat>;

export function ChatView() {
  const { messages, isLoading, sendMessage, updateFeedback } = useOutletContext<ChatContext>();

  if (messages.length === 0 && !isLoading) {
    return <WelcomeScreen onSendMessage={sendMessage} />;
  }

  return (
    <div className="flex h-full flex-col">
      <MessageList messages={messages} onFeedback={updateFeedback} isLoading={isLoading} />
      <ChatInput onSend={sendMessage} isLoading={isLoading} />
    </div>
  );
}

