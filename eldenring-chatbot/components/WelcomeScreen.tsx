import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { Colors } from '../constants/theme';
import { EldenRune, SwordDivider } from './RuneDecorations';

const LORE_TEXT = `In the age before the Shattering, the Elden Ring governed all life from within the Erdtree. Ask what you wish to know of the demigods, the lands, the lore, and the legacy of this shattered world.`;

export function WelcomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
      Animated.spring(scaleAnim, { toValue: 1, tension: 50, friction: 8, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }]}>
      {/* Large central rune */}
      <View style={styles.runeWrapper}>
        <EldenRune size={100} color={Colors.gold.base} animate />
        {/* Outer glow ring */}
        <View style={styles.glowRing} />
      </View>

      <View style={styles.textBlock}>
        <SwordDivider width={180} color={Colors.gold.dim} />
        <Text style={styles.welcomeTitle}>WELCOME, TARNISHED</Text>
        <SwordDivider width={180} color={Colors.gold.dim} />
      </View>

      <Text style={styles.loreText}>{LORE_TEXT}</Text>

      {/* Capabilities list */}
      <View style={styles.capsList}>
        {[
          { icon: '⚔', label: 'Bosses & Enemies' },
          { icon: '🏰', label: 'Locations & Maps' },
          { icon: '📜', label: 'Story & Lore' },
          { icon: '⚗', label: 'Items & Builds' },
        ].map((item) => (
          <View key={item.label} style={styles.capsItem}>
            <Text style={styles.capsIcon}>{item.icon}</Text>
            <Text style={styles.capsLabel}>{item.label}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.hint}>Begin by asking a question below</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingVertical: 20,
    gap: 16,
  },
  runeWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  glowRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: Colors.gold.dim,
    opacity: 0.2,
  },
  textBlock: {
    alignItems: 'center',
    gap: 8,
  },
  welcomeTitle: {
    fontSize: 14,
    color: Colors.gold.base,
    letterSpacing: 6,
    fontWeight: '700',
    textAlign: 'center',
    textShadowColor: Colors.gold.glow,
    textShadowRadius: 8,
    textShadowOffset: { width: 0, height: 0 },
  },
  loreText: {
    fontSize: 13,
    color: Colors.text.secondary,
    textAlign: 'center',
    lineHeight: 22,
    fontStyle: 'italic',
    maxWidth: 320,
  },
  capsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    marginTop: 4,
  },
  capsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: Colors.bg.elevated,
    borderWidth: 1,
    borderColor: Colors.border.base,
    borderRadius: 3,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  capsIcon: {
    fontSize: 13,
  },
  capsLabel: {
    fontSize: 11,
    color: Colors.text.secondary,
    letterSpacing: 0.5,
  },
  hint: {
    fontSize: 10,
    color: Colors.text.muted,
    letterSpacing: 2,
    fontStyle: 'italic',
    marginTop: 8,
  },
});
