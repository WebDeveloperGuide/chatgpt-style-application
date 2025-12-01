import { useState } from 'react';
import { Outlet, useParams } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { useChat } from '@/hooks/useChat';

export function ChatLayout() {
  const { sessionId } = useParams();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const chat = useChat(sessionId);

  return (
    <div className="flex h-dvh overflow-hidden">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        sessions={chat.sessions}
        currentSessionId={chat.currentSessionId}
        onNewChat={chat.startNewChat}
        onDeleteSession={chat.deleteSession}
      />
      <div className="flex flex-1 flex-col min-w-0">
        <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} sidebarOpen={sidebarOpen} />
        <main className="flex-1 overflow-hidden">
          <Outlet context={chat} />
        </main>
      </div>
    </div>
  );
}

