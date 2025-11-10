import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Layers } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useNavigationMenu } from '@/src/stores/useNavigationMenu';

export function FloatingMenuButton() {
  const { toggleMenu } = useNavigationMenu();
  const insets = useSafeAreaInsets();
  const bottom = Math.max(28, insets.bottom + 12);

  return (
    <TouchableOpacity
      onPress={toggleMenu}
      activeOpacity={0.9}
      style={[styles.hitArea, { bottom }]}
    >
      <LinearGradient
        colors={['rgba(15,23,42,0.95)', 'rgba(59,130,246,0.35)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.button}
      >
        <View style={styles.iconRing}>
          <Layers color="#ffffff" size={22} />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  hitArea: {
    position: 'absolute',
    bottom: 24,
    left: '50%',
    marginLeft: -34,
    width: 68,
    height: 68,
    borderRadius: 34,
    zIndex: 998,
    shadowColor: '#000000',
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
  },
  button: {
    flex: 1,
    borderRadius: 34,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconRing: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
});
