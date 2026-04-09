import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Animated,
  Platform,
  KeyboardAvoidingView,
} from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { SiteOfGraceIcon } from './RuneDecorations';
import Svg, { Path, G, Polygon } from 'react-native-svg';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
  placeholder?: string;
}

function SendIcon({ color }: { color: string }) {
  return (
    <Svg width={20} height={20} viewBox="0 0 24 24">
      <Polygon
        points="2,2 22,12 2,22 6,12"
        stroke={color}
        strokeWidth="1.5"
        fill={color}
        fillOpacity="0.3"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

const SUGGESTED_QUERIES = [
  'Who is Malenia?',
  'How to defeat Radahn?',
  'What are Great Runes?',
  'Explain the Erdtree',
];

export function ChatInput({ onSend, isLoading, placeholder }: ChatInputProps) {
  const [text, setText] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const glowAnim = useRef(new Animated.Value(0)).current;
  const submitScale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (isFocused) {
      Animated.timing(glowAnim, { toValue: 1, duration: 300, useNativeDriver: false }).start();
    } else {
      Animated.timing(glowAnim, { toValue: 0, duration: 300, useNativeDriver: false }).start();
    }
  }, [isFocused]);

  const borderColor = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border.base, Colors.gold.muted],
  });

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    Animated.sequence([
      Animated.timing(submitScale, { toValue: 0.9, duration: 80, useNativeDriver: true }),
      Animated.spring(submitScale, { toValue: 1, friction: 4, useNativeDriver: true }),
    ]).start();

    onSend(trimmed);
    setText('');
  };

  const canSend = text.trim().length > 0 && !isLoading;

  return (
    <View style={styles.outerContainer}>
      {/* Suggested queries */}
      <View style={styles.suggestionsRow}>
        {SUGGESTED_QUERIES.map((q) => (
          <TouchableOpacity
            key={q}
            style={styles.suggestionChip}
            onPress={() => !isLoading && onSend(q)}
            disabled={isLoading}
          >
            <SiteOfGraceIcon size={8} color={Colors.gold.dim} />
            <Text style={styles.suggestionText}>{q}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Input row */}
      <View style={styles.inputRow}>
        <Animated.View style={[styles.inputWrapper, { borderColor }]}>
          {/* Left rune marker */}
          <View style={styles.leftIcon}>
            <Text style={styles.leftIconText}>ᚱ</Text>
          </View>

          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder={placeholder || 'Ask about the Lands Between...'}
            placeholderTextColor={Colors.text.dim}
            multiline
            maxLength={1000}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            onSubmitEditing={handleSend}
            blurOnSubmit={false}
            returnKeyType={Platform.OS === 'web' ? 'default' : 'send'}
          />
        </Animated.View>

        {/* Send button */}
        <Animated.View style={{ transform: [{ scale: submitScale }] }}>
          <TouchableOpacity
            style={[styles.sendButton, canSend && styles.sendButtonActive]}
            onPress={handleSend}
            disabled={!canSend}
          >
            <SendIcon color={canSend ? Colors.gold.bright : Colors.text.dim} />
          </TouchableOpacity>
        </Animated.View>
      </View>

      {/* Footer note */}
      <Text style={styles.footerNote}>
        ✦ Oracle of the Elden Ring · Knowledge from the Lands Between
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    paddingBottom: 16,
    backgroundColor: Colors.bg.dark,
    borderTopWidth: 1,
    borderTopColor: Colors.border.base,
  },
  suggestionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  suggestionChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.bg.surface,
    borderWidth: 1,
    borderColor: Colors.border.subtle,
    borderRadius: 2,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  suggestionText: {
    fontSize: 10,
    color: Colors.text.secondary,
    letterSpacing: 0.3,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  inputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: Colors.bg.surface,
    borderWidth: 1,
    borderRadius: 3,
    minHeight: 48,
    maxHeight: 120,
  },
  leftIcon: {
    paddingLeft: 12,
    paddingBottom: 14,
    justifyContent: 'flex-end',
  },
  leftIconText: {
    fontSize: 16,
    color: Colors.gold.dim,
    opacity: 0.7,
  },
  input: {
    flex: 1,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.text.primary,
    fontFamily: 'System',
    lineHeight: 22,
    ...(Platform.OS === 'web' ? { outline: 'none' } as any : {}),
  },
  sendButton: {
    width: 48,
    height: 48,
    borderRadius: 3,
    backgroundColor: Colors.bg.elevated,
    borderWidth: 1,
    borderColor: Colors.border.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendButtonActive: {
    backgroundColor: Colors.bg.card,
    borderColor: Colors.gold.muted,
  },
  footerNote: {
    textAlign: 'center',
    fontSize: 9,
    color: Colors.text.dim,
    marginTop: 8,
    letterSpacing: 1.5,
  },
});
