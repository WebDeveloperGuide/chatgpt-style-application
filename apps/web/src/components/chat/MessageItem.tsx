import { ThumbsUp, ThumbsDown, User, Sparkles } from 'lucide-react';
import type { Message } from '@chat-app/shared';
import { DataTable } from './DataTable';
import { cn } from '@/lib/utils';

interface MessageItemProps {
  message: Message;
  onFeedback: (messageId: string, feedback: 'like' | 'dislike' | null) => void;
}

export function MessageItem({ message, onFeedback }: MessageItemProps) {
  const isUser = message.role === 'user';

  const handleFeedback = (type: 'like' | 'dislike') => {
    const newFeedback = message.feedback === type ? null : type;
    onFeedback(message.id, newFeedback);
  };

  return (
    <div className={cn('flex gap-3', isUser && 'flex-row-reverse')}>
      {/* Avatar */}
      <div
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
          isUser
            ? 'bg-zinc-200 dark:bg-zinc-700'
            : 'bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white'
        )}
      >
        {isUser ? <User size={16} /> : <Sparkles size={16} />}
      </div>

      {/* Content */}
      <div className={cn('flex-1 space-y-3', isUser && 'flex flex-col items-end')}>
        <div
          className={cn(
            'rounded-2xl px-4 py-3',
            isUser
              ? 'bg-violet-600 text-white max-w-md'
              : 'bg-zinc-100 dark:bg-zinc-800'
          )}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.content}</p>
        </div>

        {/* Table Data */}
        {message.tableData && <DataTable data={message.tableData} />}

        {/* Feedback Buttons */}
        {!isUser && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => handleFeedback('like')}
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                message.feedback === 'like'
                  ? 'bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400'
                  : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              )}
              aria-label="Like"
            >
              <ThumbsUp size={14} />
            </button>
            <button
              onClick={() => handleFeedback('dislike')}
              className={cn(
                'p-1.5 rounded-lg transition-colors',
                message.feedback === 'dislike'
                  ? 'bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400'
                  : 'text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              )}
              aria-label="Dislike"
            >
              <ThumbsDown size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
