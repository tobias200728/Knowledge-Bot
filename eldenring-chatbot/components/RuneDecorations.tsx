import React, { useEffect, useRef } from 'react';
import { Animated, View, StyleSheet } from 'react-native';
import Svg, { Path, Circle, G, Polygon, Line } from 'react-native-svg';
import { Colors } from '../constants/theme';

interface RuneProps {
  size?: number;
  color?: string;
  animate?: boolean;
  style?: any;
}

export function EldenRune({ size = 48, color = Colors.gold.base, animate = false, style }: RuneProps) {
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const glowAnim = useRef(new Animated.Value(0.6)).current;

  useEffect(() => {
    if (!animate) return;
    Animated.loop(
      Animated.parallel([
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 12000,
          useNativeDriver: true,
        }),
        Animated.sequence([
          Animated.timing(glowAnim, { toValue: 1, duration: 2000, useNativeDriver: true }),
          Animated.timing(glowAnim, { toValue: 0.5, duration: 2000, useNativeDriver: true }),
        ]),
      ])
    ).start();
  }, [animate]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      style={[
        style,
        animate && { transform: [{ rotate: spin }], opacity: glowAnim },
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 100 100">
        {/* Outer ring */}
        <Circle cx="50" cy="50" r="46" stroke={color} strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
        {/* Inner ring */}
        <Circle cx="50" cy="50" r="35" stroke={color} strokeWidth="0.8" fill="none" opacity="0.6" />
        {/* Elden Ring great rune inspired shape */}
        <G opacity="0.9">
          {/* Vertical cross */}
          <Line x1="50" y1="10" x2="50" y2="90" stroke={color} strokeWidth="1.5" />
          <Line x1="10" y1="50" x2="90" y2="50" stroke={color} strokeWidth="1.5" />
          {/* Diagonal cross */}
          <Line x1="22" y1="22" x2="78" y2="78" stroke={color} strokeWidth="0.8" opacity="0.5" />
          <Line x1="78" y1="22" x2="22" y2="78" stroke={color} strokeWidth="0.8" opacity="0.5" />
          {/* Center diamond */}
          <Polygon
            points="50,36 64,50 50,64 36,50"
            stroke={color}
            strokeWidth="1.2"
            fill="none"
          />
          {/* Center dot */}
          <Circle cx="50" cy="50" r="3" fill={color} />
          {/* Ornamental dots */}
          <Circle cx="50" cy="14" r="2" fill={color} />
          <Circle cx="50" cy="86" r="2" fill={color} />
          <Circle cx="14" cy="50" r="2" fill={color} />
          <Circle cx="86" cy="50" r="2" fill={color} />
        </G>
      </Svg>
    </Animated.View>
  );
}

export function SiteOfGraceIcon({ size = 24, color = Colors.gold.base }: { size?: number; color?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M12 2 L13.5 8 L20 8 L14.5 12 L16.5 18 L12 14 L7.5 18 L9.5 12 L4 8 L10.5 8 Z"
        stroke={color}
        strokeWidth="0.8"
        fill={color}
        fillOpacity="0.2"
      />
      <Circle cx="12" cy="12" r="2" fill={color} />
    </Svg>
  );
}

export function SwordDivider({ width = 200, color = Colors.gold.dim }: { width?: number; color?: string }) {
  return (
    <Svg width={width} height={16} viewBox={`0 0 ${width} 16`}>
      <Line x1="0" y1="8" x2={width / 2 - 20} y2="8" stroke={color} strokeWidth="0.8" opacity="0.6" />
      <Circle cx={width / 2} cy="8" r="4" stroke={color} strokeWidth="0.8" fill="none" />
      <Circle cx={width / 2} cy="8" r="1.5" fill={color} opacity="0.7" />
      <Line x1={width / 2 + 20} y1="8" x2={width} y2="8" stroke={color} strokeWidth="0.8" opacity="0.6" />
      {/* Diamond ornaments */}
      <Polygon
        points={`${width / 2 - 14},8 ${width / 2 - 10},5 ${width / 2 - 6},8 ${width / 2 - 10},11`}
        stroke={color}
        strokeWidth="0.6"
        fill="none"
        opacity="0.5"
      />
      <Polygon
        points={`${width / 2 + 6},8 ${width / 2 + 10},5 ${width / 2 + 14},8 ${width / 2 + 10},11`}
        stroke={color}
        strokeWidth="0.6"
        fill="none"
        opacity="0.5"
      />
    </Svg>
  );
}

export function CornerOrnament({ size = 40, corner = 'tl', color = Colors.gold.dim }: {
  size?: number;
  corner?: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}) {
  const transforms: Record<string, string> = {
    tl: '',
    tr: `translate(${size}, 0) scale(-1, 1)`,
    bl: `translate(0, ${size}) scale(1, -1)`,
    br: `translate(${size}, ${size}) scale(-1, -1)`,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 40 40">
      <G transform={transforms[corner]} opacity="0.7">
        <Path d="M 2 2 L 18 2" stroke={color} strokeWidth="1.2" fill="none" />
        <Path d="M 2 2 L 2 18" stroke={color} strokeWidth="1.2" fill="none" />
        <Path d="M 2 2 L 12 12" stroke={color} strokeWidth="0.6" fill="none" />
        <Circle cx="2" cy="2" r="2" fill={color} />
        <Circle cx="18" cy="2" r="1" fill={color} opacity="0.5" />
        <Circle cx="2" cy="18" r="1" fill={color} opacity="0.5" />
      </G>
    </Svg>
  );
}
