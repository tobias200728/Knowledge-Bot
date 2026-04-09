import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Linking } from 'react-native';
import { ChatMessage } from '../constants/types';
import { Colors, Spacing } from '../constants/theme';
import { SiteOfGraceIcon, EldenRune, SwordDivider, CornerOrnament } from './RuneDecorations';
import { StreamingText } from './StreamingIndicator';

interface MessageBubbleProps {
  message: ChatMessage;
  isStreaming?: boolean;
}

export function MessageBubble({ message, isStreaming }: MessageBubbleProps) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  const isUser = message.role === 'user';

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 350, useNativeDriver: true }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 12,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.wrapper,
        isUser ? styles.wrapperUser : styles.wrapperAssistant,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      {/* Avatar / Icon */}
      {!isUser && (
        <View style={styles.avatarCol}>
          <View style={styles.assistantAvatar}>
            <EldenRune size={26} color={Colors.gold.base} />
          </View>
        </View>
      )}

      <View style={[styles.bubbleOuter, isUser ? styles.bubbleOuterUser : styles.bubbleOuterAssistant]}>
        {/* Corner ornaments for assistant */}
        {!isUser && (
          <>
            <View style={[styles.corner, styles.cornerTL]}>
              <CornerOrnament size={18} corner="tl" color={Colors.gold.dim} />
            </View>
            <View style={[styles.corner, styles.cornerTR]}>
              <CornerOrnament size={18} corner="tr" color={Colors.gold.dim} />
            </View>
            <View style={[styles.corner, styles.cornerBL]}>
              <CornerOrnament size={18} corner="bl" color={Colors.gold.dim} />
            </View>
            <View style={[styles.corner, styles.cornerBR]}>
              <CornerOrnament size={18} corner="br" color={Colors.gold.dim} />
            </View>
          </>
        )}

        {/* Role label */}
        {!isUser && (
          <View style={styles.roleRow}>
            <SiteOfGraceIcon size={10} color={Colors.gold.muted} />
            <Text style={styles.roleLabel}>ORACLE OF THE ELDEN RING</Text>
          </View>
        )}

        {/* Message content */}
        <View style={styles.contentArea}>
          {isStreaming ? (
            <StreamingText text={message.content} />
          ) : (
            <Text style={[styles.messageText, isUser && styles.messageTextUser]}>
              {message.content}
            </Text>
          )}
        </View>

        {/* Source citation */}
        {message.source && (
          <View style={styles.sourceWrapper}>
            <View style={styles.sourceDividerRow}>
              <SwordDivider width={120} color={Colors.gold.dim} />
            </View>
            <View style={styles.sourceRow}>
              <Text style={styles.sourceLabel}>📜 SOURCE: </Text>
              <Text style={styles.sourceDoc}>{message.source.document}</Text>
              {message.source.page && (
                <Text style={styles.sourcePage}> · p.{message.source.page}</Text>
              )}
              {message.source.section && (
                <Text style={styles.sourceSection}> · {message.source.section}</Text>
              )}
            </View>
          </View>
        )}

        {/* Timestamp */}
        <Text style={[styles.timestamp, isUser && styles.timestampUser]}>
          {formatTime(message.timestamp)}
        </Text>
      </View>

      {isUser && (
        <View style={styles.avatarCol}>
          <View style={styles.userAvatar}>
            <Text style={styles.userAvatarText}>⚔</Text>
          </View>
        </View>
      )}
    </Animated.View>
  );
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    marginVertical: 8,
    paddingHorizontal: 12,
    gap: 10,
    alignItems: 'flex-start',
  },
  wrapperUser: {
    justifyContent: 'flex-end',
  },
  wrapperAssistant: {
    justifyContent: 'flex-start',
  },
  avatarCol: {
    marginTop: 4,
  },
  assistantAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.bg.elevated,
    borderWidth: 1,
    borderColor: Colors.border.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatar: {
    width: 36,
    height: 36,
    borderRadius: 4,
    backgroundColor: Colors.crimson.deep,
    borderWidth: 1,
    borderColor: Colors.crimson.base,
    alignItems: 'center',
    justifyContent: 'center',
  },
  userAvatarText: {
    fontSize: 18,
  },
  bubbleOuter: {
    flex: 1,
    maxWidth: '85%',
    padding: 14,
    position: 'relative',
  },
  bubbleOuterAssistant: {
    backgroundColor: Colors.bg.elevated,
    borderWidth: 1,
    borderColor: Colors.border.base,
    borderRadius: 2,
  },
  bubbleOuterUser: {
    backgroundColor: Colors.bg.card,
    borderWidth: 1,
    borderColor: Colors.crimson.deep,
    borderRadius: 2,
  },
  // Corner ornaments
  corner: {
    position: 'absolute',
    zIndex: 1,
  },
  cornerTL: { top: -1, left: -1 },
  cornerTR: { top: -1, right: -1 },
  cornerBL: { bottom: -1, left: -1 },
  cornerBR: { bottom: -1, right: -1 },
  // Role label
  roleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 8,
  },
  roleLabel: {
    fontSize: 9,
    color: Colors.gold.muted,
    letterSpacing: 2.5,
    fontWeight: '600',
  },
  // Content
  contentArea: {
    marginBottom: 6,
  },
  messageText: {
    fontSize: 15,
    color: Colors.text.primary,
    lineHeight: 24,
    fontFamily: 'System',
  },
  messageTextUser: {
    color: Colors.gold.white,
  },
  // Source citation
  sourceWrapper: {
    marginTop: 10,
  },
  sourceDividerRow: {
    marginBottom: 6,
  },
  sourceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  sourceLabel: {
    fontSize: 10,
    color: Colors.text.muted,
    letterSpacing: 1,
    fontWeight: '600',
  },
  sourceDoc: {
    fontSize: 10,
    color: Colors.gold.muted,
    fontStyle: 'italic',
    letterSpacing: 0.5,
  },
  sourcePage: {
    fontSize: 10,
    color: Colors.text.muted,
  },
  sourceSection: {
    fontSize: 10,
    color: Colors.text.muted,
    fontStyle: 'italic',
  },
  // Timestamp
  timestamp: {
    fontSize: 9,
    color: Colors.text.dim,
    marginTop: 4,
    letterSpacing: 0.5,
    textAlign: 'left',
  },
  timestampUser: {
    textAlign: 'right',
  },
});
