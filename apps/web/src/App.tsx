import { Routes, Route, Navigate } from 'react-router-dom';
import { ChatLayout } from '@/components/layout/ChatLayout';
import { ChatView } from '@/components/chat/ChatView';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ChatLayout />}>
        <Route index element={<ChatView />} />
        <Route path="chat/:sessionId" element={<ChatView />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

