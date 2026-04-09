import React, { useState, useRef, useCallback, useEffect } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  ImageBackground,
} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';
import { ChatMessage } from '../constants/types';
import { sendMessage } from '../constants/api';
import { MessageBubble } from '../components/MessageBubble';
import { ChatInput } from '../components/ChatInput';
import { AppHeader } from '../components/AppHeader';
import { StreamingIndicator } from '../components/StreamingIndicator';
import { WelcomeScreen } from '../components/WelcomeScreen';
import { MessageSource } from '../constants/types';

let messageIdCounter = 0;
const genId = () => `msg_${++messageIdCounter}_${Date.now()}`;

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [streamingId, setStreamingId] = useState<string | null>(null);

  const flatListRef = useRef<FlatList>(null);

  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, []);

  const handleSend = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: genId(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);
    setStreamingText('');
    scrollToBottom();

    const assistantId = genId();
    setStreamingId(assistantId);

    let fullText = '';
    let finalSource: MessageSource | undefined = undefined;

    try {
      await sendMessage(text.trim(), messages, (chunk) => {
        if (chunk.error) {
          // Error state - show fallback message
          const errorMsg: ChatMessage = {
            id: assistantId,
            role: 'assistant',
            content: `The Elden Ring remains silent... (${chunk.error})\n\nEnsure the backend is running and accessible.`,
            timestamp: new Date(),
          };
          setMessages(prev => [...prev, errorMsg]);
          setStreamingText('');
          setStreamingId(null);
          setIsLoading(false);
          return;
        }

        if (chunk.source) {
          finalSource = chunk.source;
        }

        if (chunk.text) {
          fullText += chunk.text;
          setStreamingText(fullText);
          scrollToBottom();
        }

        if (chunk.done) {
          // Commit final message
          const assistantMsg: ChatMessage = {
            id: assistantId,
            role: 'assistant',
            content: fullText || 'The oracle has spoken.',
            timestamp: new Date(),
            source: finalSource,
          };
          setMessages(prev => [...prev, assistantMsg]);
          setStreamingText('');
          setStreamingId(null);
          setIsLoading(false);
          scrollToBottom();
        }
      });
    } catch (err: any) {
      // Connection failed
      const errMsg: ChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: `Failed to reach the oracle: ${err.message || 'Unknown error'}.\n\nMake sure your backend server is running.`,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errMsg]);
      setStreamingText('');
      setStreamingId(null);
      setIsLoading(false);
    }
  }, [messages, isLoading]);

  const renderItem = useCallback(({ item }: { item: ChatMessage }) => (
    <MessageBubble
      message={
        streamingId === item.id
          ? { ...item, content: streamingText }
          : item
      }
      isStreaming={streamingId === item.id}
    />
  ), [streamingId, streamingText]);

  const renderEmpty = useCallback(() => <WelcomeScreen />, []);

  const renderFooter = useCallback(() => {
    if (!isLoading || streamingId) return null;
    return <StreamingIndicator />;
  }, [isLoading, streamingId]);

  const keyExtractor = useCallback((item: ChatMessage) => item.id, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" backgroundColor={Colors.bg.deep} />
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.rootContainer}>
          {/* Background gradient */}
          <LinearGradient
            colors={[Colors.bg.deep, '#0e0b06', Colors.bg.deep]}
            style={StyleSheet.absoluteFill}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          />

          {/* Subtle grid texture overlay */}
          <View style={styles.gridOverlay} pointerEvents="none" />

          {/* Header */}
          <AppHeader />

          {/* Chat list */}
          <KeyboardAvoidingView
            style={styles.flex}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}
          >
            <FlatList
              ref={flatListRef}
              data={messages}
              renderItem={renderItem}
              keyExtractor={keyExtractor}
              ListEmptyComponent={renderEmpty}
              ListFooterComponent={renderFooter}
              contentContainerStyle={[
                styles.listContent,
                messages.length === 0 && styles.listContentEmpty,
              ]}
              showsVerticalScrollIndicator={false}
              onContentSizeChange={scrollToBottom}
            />

            {/* Input */}
            <ChatInput
              onSend={handleSend}
              isLoading={isLoading}
            />
          </KeyboardAvoidingView>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.bg.deep,
  },
  rootContainer: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  flex: {
    flex: 1,
  },
  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.03,
    // Simple dot grid via border
    borderWidth: 0,
  },
  listContent: {
    paddingTop: 8,
    paddingBottom: 12,
  },
  listContentEmpty: {
    flexGrow: 1,
  },
});
