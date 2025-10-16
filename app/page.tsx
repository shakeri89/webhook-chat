'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

type ChatMessage = {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
};

export default function Page() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || isSending) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text
    };

    const typingMsg: ChatMessage = {
      id: 'typing',
      role: 'assistant',
      content: 'typing...'
    };

    setIsSending(true);
    setMessages((prev) => [...prev, userMsg, typingMsg]);
    setInput('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text })
      });

      if (!res.ok) {
        throw new Error('Failed to send');
      }

      const data = (await res.json()) as { reply: string };

      setMessages((prev) =>
        prev.map((m) => (m.id === 'typing' ? { ...m, id: crypto.randomUUID(), content: data.reply } : m))
      );
    } catch (err: unknown) {
      const errorText = err instanceof Error ? err.message : 'Unknown error';
      setMessages((prev) =>
        prev.map((m) => (m.id === 'typing' ? { ...m, id: crypto.randomUUID(), content: `Error: ${errorText}` } : m))
      );
    } finally {
      setIsSending(false);
    }
  }, [input, isSending]);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        void sendMessage();
      }
    },
    [sendMessage]
  );

  return (
    <div className="container">
      <div className="messages">
        {messages.map((m) => (
          <div key={m.id} className={`message ${m.role === 'user' ? 'fromUser' : 'fromBot'} ${m.id === 'typing' ? 'typing' : ''}`}>
            {m.content}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div className="composer">
        <textarea
          className="textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Type your message..."
          disabled={isSending}
        />
        <button className="button" onClick={() => void sendMessage()} disabled={isSending || !input.trim()}>
          Send
        </button>
      </div>
    </div>
  );
}


