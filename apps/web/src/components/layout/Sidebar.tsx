import { Link } from 'react-router-dom';
import { MessageSquarePlus, MessageCircle, User, Trash2 } from 'lucide-react';
import type { Session } from '@chat-app/shared';
import { cn } from '@/lib/utils';

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  sessions: Session[];
  currentSessionId?: string;
  onNewChat: () => void;
  onDeleteSession: (id: string) => void;
}

export function Sidebar({ open, onClose, sessions, currentSessionId, onNewChat, onDeleteSession }: SidebarProps) {
  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    e.stopPropagation();
    onDeleteSession(id);
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed lg:static inset-y-0 left-0 z-30 w-72 flex flex-col border-r bg-zinc-50 dark:bg-zinc-900 transition-transform duration-300',
          open ? 'translate-x-0' : '-translate-x-full lg:-translate-x-full'
        )}
      >
        {/* New Chat Button */}
        <div className="p-4">
          <button
            onClick={onNewChat}
            className="flex w-full items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-3 font-medium hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
          >
            <MessageSquarePlus size={20} />
            New Chat
          </button>
        </div>

        {/* Sessions List */}
        <div className="flex-1 overflow-y-auto px-2">
          <div className="px-2 py-2 text-xs font-medium text-zinc-500 uppercase tracking-wide">
            Recent Chats
          </div>
          <nav className="space-y-1">
            {sessions.length === 0 ? (
              <p className="px-4 py-8 text-center text-sm text-zinc-500">
                No conversations yet
              </p>
            ) : (
              sessions.map((session) => (
                <Link
                  key={session.id}
                  to={`/chat/${session.id}`}
                  onClick={onClose}
                  className={cn(
                    'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors',
                    currentSessionId === session.id
                      ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white'
                      : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  )}
                >
                  <MessageCircle size={16} className="shrink-0" />
                  <span className="flex-1 truncate">{session.title}</span>
                  <button
                    onClick={(e) => handleDelete(e, session.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-zinc-300 dark:hover:bg-zinc-700 text-zinc-500 hover:text-red-500 transition-all"
                    aria-label="Delete chat"
                  >
                    <Trash2 size={14} />
                  </button>
                </Link>
              ))
            )}
          </nav>
        </div>

        {/* User Info */}
        <div className="border-t p-4">
          <div className="flex items-center gap-3 rounded-lg px-3 py-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
              <User size={18} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">Demo User</p>
              <p className="text-xs text-zinc-500 truncate">demo@example.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
