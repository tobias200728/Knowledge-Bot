import { ChatMessage, MessageSource } from '../constants/types';

// ============================================================
// BACKEND PLACEHOLDER - Replace with your actual API endpoint
// ============================================================
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

export interface StreamChunk {
  text?: string;
  source?: MessageSource;
  done?: boolean;
  error?: string;
}

/**
 * Sends a message to the Elden Ring RAG backend and streams the response.
 * 
 * Expected backend endpoint: POST /api/chat
 * Request body: { message: string, history: ChatMessage[] }
 * Response: Server-Sent Events (SSE) stream or chunked JSON
 * 
 * Each chunk should be JSON: { text?: string, source?: MessageSource, done?: boolean }
 */
export async function sendMessage(
  message: string,
  history: ChatMessage[],
  onChunk: (chunk: StreamChunk) => void
): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add auth headers here if needed:
        // 'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({
        message,
        history: history.map(m => ({
          role: m.role,
          content: m.content,
        })),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    // Handle streaming response (SSE or chunked transfer)
    const reader = response.body?.getReader();
    if (!reader) throw new Error('No response body');

    const decoder = new TextDecoder();
    let buffer = '';

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed || trimmed === 'data: [DONE]') continue;

        // Handle SSE format: "data: {...}"
        const jsonStr = trimmed.startsWith('data: ')
          ? trimmed.slice(6)
          : trimmed;

        try {
          const chunk: StreamChunk = JSON.parse(jsonStr);
          onChunk(chunk);
          if (chunk.done) return;
        } catch {
          // Not JSON, treat as raw text chunk
          onChunk({ text: trimmed });
        }
      }
    }

    onChunk({ done: true });
  } catch (error: any) {
    console.error('API Error:', error);
    onChunk({ error: error.message || 'Connection failed', done: true });
    throw error;
  }
}

/**
 * Simple non-streaming fallback (for backends that don't stream)
 */
export async function sendMessageSimple(
  message: string,
  history: ChatMessage[]
): Promise<{ text: string; source?: MessageSource }> {
  const response = await fetch(`${API_BASE_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      history: history.map(m => ({ role: m.role, content: m.content })),
    }),
  });

  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const data = await response.json();
  return { text: data.text || data.content || data.answer, source: data.source };
}
