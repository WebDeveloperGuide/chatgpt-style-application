import { useEffect, useRef } from 'react';
import type { Message } from '@chat-app/shared';
import { MessageItem } from './MessageItem';
import { LoadingIndicator } from './LoadingIndicator';

interface MessageListProps {
  messages: Message[];
  onFeedback: (messageId: string, feedback: 'like' | 'dislike' | null) => void;
  isLoading: boolean;
}

export function MessageList({ messages, onFeedback, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="mx-auto max-w-3xl space-y-4 p-4">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} onFeedback={onFeedback} />
        ))}
        {isLoading && <LoadingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}

