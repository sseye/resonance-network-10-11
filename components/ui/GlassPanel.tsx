import React from 'react';
import { View, ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import tw from 'twrnc';

interface GlassPanelProps {
  children: React.ReactNode;
  intensity?: number;
  tint?: 'light' | 'dark' | 'default';
  className?: string; // content class
  containerClassName?: string;
  contentClassName?: string;
  style?: ViewStyle;
  contentStyle?: ViewStyle;
  frosted?: boolean;
}

export function GlassPanel({
  children,
  intensity = 30,
  tint = 'default',
  className = '',
  containerClassName,
  contentClassName,
  style,
  contentStyle,
  frosted = true,
}: GlassPanelProps) {
  const outerTw = containerClassName ? tw`${containerClassName}` : undefined;
  const contentTw = contentClassName
    ? tw`${contentClassName}`
    : className
    ? tw`${className}`
    : undefined;

  return (
    <BlurView
      intensity={intensity}
      tint={tint}
      style={[
        tw`rounded-3xl overflow-hidden border border-white/20`,
        frosted ? tw`bg-white/10` : null,
        outerTw,
        style,
      ]}
    >
      <View style={[tw`px-5 py-4`, contentTw, contentStyle]}>{children}</View>
    </BlurView>
  );
}
