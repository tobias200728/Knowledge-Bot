import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '../constants/theme';
import { EldenRune, SwordDivider, SiteOfGraceIcon } from './RuneDecorations';

export function AppHeader() {
  const insets = useSafeAreaInsets();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(-20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
      Animated.spring(titleSlide, {
        toValue: 0,
        tension: 60,
        friction: 10,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={[styles.outerWrapper, { paddingTop: Platform.OS === 'web' ? 0 : insets.top }]}>
      <LinearGradient
        colors={[Colors.bg.deep, Colors.bg.dark, 'transparent']}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Background texture lines */}
      <View style={styles.bgLines}>
        {Array.from({ length: 6 }).map((_, i) => (
          <View key={i} style={[styles.bgLine, { opacity: 0.05 + i * 0.01 }]} />
        ))}
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: titleSlide }] }]}>
        {/* Top decoration */}
        <View style={styles.topRow}>
          <View style={styles.dividerLine} />
          <SiteOfGraceIcon size={10} color={Colors.gold.dim} />
          <View style={styles.dividerLine} />
        </View>

        {/* Main title row */}
        <View style={styles.titleRow}>
          <EldenRune size={38} color={Colors.gold.base} animate />
          <View style={styles.titleTextCol}>
            <Text style={styles.titleMain}>ELDEN RING</Text>
            <Text style={styles.titleSub}>ORACLE · KNOWLEDGE KEEPER</Text>
          </View>
          <EldenRune size={38} color={Colors.gold.base} animate />
        </View>

        {/* Divider */}
        <View style={styles.dividerRow}>
          <SwordDivider width={240} color={Colors.gold.dim} />
        </View>

        {/* Subtitle */}
        <Text style={styles.subtitle}>
          Seek wisdom from the Lands Between
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerWrapper: {
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border.base,
    overflow: 'hidden',
  },
  bgLines: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'space-around',
  },
  bgLine: {
    height: 1,
    backgroundColor: Colors.gold.base,
  },
  content: {
    alignItems: 'center',
    paddingTop: 16,
    paddingHorizontal: 20,
    gap: 6,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    width: '100%',
    justifyContent: 'center',
  },
  dividerLine: {
    flex: 1,
    height: 0.5,
    backgroundColor: Colors.gold.dim,
    maxWidth: 80,
    opacity: 0.5,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 4,
  },
  titleTextCol: {
    alignItems: 'center',
    gap: 2,
  },
  titleMain: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.gold.bright,
    letterSpacing: 8,
    textShadowColor: Colors.gold.glow,
    textShadowRadius: 12,
    textShadowOffset: { width: 0, height: 0 },
    fontFamily: 'System', // Will use Cinzel when loaded
  },
  titleSub: {
    fontSize: 9,
    color: Colors.gold.muted,
    letterSpacing: 4,
    fontWeight: '600',
  },
  dividerRow: {
    alignItems: 'center',
    marginTop: 4,
  },
  subtitle: {
    fontSize: 11,
    color: Colors.text.secondary,
    letterSpacing: 2,
    fontStyle: 'italic',
    marginBottom: 4,
  },
});
