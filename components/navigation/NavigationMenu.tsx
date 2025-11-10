import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { router, usePathname } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import tw from 'twrnc';

import { useNavigationMenu } from '@/src/stores/useNavigationMenu';

const LINKS = [
  { label: 'Home', href: '/(tabs)' },
  { label: 'Matches', href: '/matches' },
  { label: 'Network', href: '/network' },
  { label: 'Assessment', href: '/assessment' },
  { label: 'Profile Setup', href: '/onboarding/profile-setup' },
  { label: 'Guidelines', href: '/onboarding/guidelines' },
];

export function NavigationMenu() {
  const { isOpen, closeMenu } = useNavigationMenu();
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <View style={styles.overlay} pointerEvents="box-none">
      <TouchableOpacity style={StyleSheet.absoluteFill} onPress={closeMenu} />

      <View style={styles.panelContainer} pointerEvents="box-none">
        <LinearGradient
          colors={['rgba(3,6,17,0.95)', 'rgba(12,19,38,0.95)']}
          style={styles.panel}
        >
          <Text style={tw`text-white/60 text-xs uppercase tracking-widest mb-4`}>
            Navigate
          </Text>

          {LINKS.map((link) => {
            const active =
              pathname === link.href ||
              (pathname?.startsWith(link.href) && link.href !== '/(tabs)');
            return (
            <TouchableOpacity
              key={link.href}
              style={[
                tw`py-3 rounded-2xl`,
                active && tw`bg-white/10 border border-white/15`,
              ]}
              onPress={() => {
                closeMenu();
                router.push(link.href as never);
              }}
            >
              <Text
                style={tw`${active ? 'text-white' : 'text-white/80'} text-lg font-semibold`}
              >
                {link.label}
              </Text>
            </TouchableOpacity>
            );
          })}
        </LinearGradient>
      </View>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 999,
  },
  panelContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 36,
  },
  panel: {
    width: width * 0.85,
    maxWidth: 420,
    borderRadius: 36,
    paddingHorizontal: 26,
    paddingVertical: 28,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 18 },
    shadowRadius: 32,
  },
});
