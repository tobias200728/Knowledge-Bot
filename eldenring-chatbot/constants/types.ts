export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  source?: MessageSource;
}

export interface MessageSource {
  document: string;
  page?: number;
  section?: string;
}

export interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;
  streamingText: string;
}
