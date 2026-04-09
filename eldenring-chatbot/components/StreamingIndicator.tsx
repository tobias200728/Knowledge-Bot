import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors, Fonts } from '../constants/theme';
import { EldenRune, SiteOfGraceIcon } from './RuneDecorations';

export function StreamingIndicator() {
  const dot1 = useRef(new Animated.Value(0.2)).current;
  const dot2 = useRef(new Animated.Value(0.2)).current;
  const dot3 = useRef(new Animated.Value(0.2)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const delay = (ms: number) =>
      new Promise(res => setTimeout(res, ms));

    const animateDots = async () => {
      while (true) {
        await Promise.all([
          Animated.timing(dot1, { toValue: 1, duration: 350, useNativeDriver: true }).start,
        ]);
        Animated.sequence([
          Animated.timing(dot1, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot1, { toValue: 0.2, duration: 300, useNativeDriver: true }),
        ]).start();
        await delay(150);
        Animated.sequence([
          Animated.timing(dot2, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot2, { toValue: 0.2, duration: 300, useNativeDriver: true }),
        ]).start();
        await delay(150);
        Animated.sequence([
          Animated.timing(dot3, { toValue: 1, duration: 300, useNativeDriver: true }),
          Animated.timing(dot3, { toValue: 0.2, duration: 300, useNativeDriver: true }),
        ]).start();
        await delay(600);
      }
    };

    animateDots();

    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
        Animated.timing(glowAnim, { toValue: 0, duration: 1500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.bubble}>
        {/* Rune icon */}
        <View style={styles.runeWrapper}>
          <EldenRune size={22} color={Colors.gold.base} animate />
        </View>

        <View style={styles.textRow}>
          <Animated.Text style={[styles.incantLabel]}>
            Consulting the Elden Ring...
          </Animated.Text>
          <View style={styles.dotsRow}>
            <Animated.View style={[styles.dot, { opacity: dot1 }]} />
            <Animated.View style={[styles.dot, { opacity: dot2 }]} />
            <Animated.View style={[styles.dot, { opacity: dot3 }]} />
          </View>
        </View>
      </View>
    </View>
  );
}

export function StreamingText({ text }: { text: string }) {
  const cursorOpacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(cursorOpacity, { toValue: 0, duration: 500, useNativeDriver: true }),
        Animated.timing(cursorOpacity, { toValue: 1, duration: 500, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.streamingContainer}>
      <Text style={styles.streamingText}>
        {text}
        <Animated.Text style={{ opacity: cursorOpacity, color: Colors.gold.bright }}>▌</Animated.Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  bubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bg.elevated,
    borderWidth: 1,
    borderColor: Colors.border.base,
    borderRadius: 4,
    paddingHorizontal: 14,
    paddingVertical: 12,
    maxWidth: '80%',
    gap: 10,
  },
  runeWrapper: {
    opacity: 0.9,
  },
  textRow: {
    flexDirection: 'column',
    gap: 4,
  },
  incantLabel: {
    fontSize: 11,
    color: Colors.gold.muted,
    fontStyle: 'italic',
    letterSpacing: 1,
  },
  dotsRow: {
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center',
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.gold.base,
  },
  streamingContainer: {},
  streamingText: {
    fontSize: 15,
    color: Colors.text.primary,
    lineHeight: 24,
    fontFamily: 'System',
  },
});
