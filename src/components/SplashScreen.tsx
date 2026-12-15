import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { StyleSheet, Text, View } from 'react-native';
import { useEffect } from 'react';
import { FullMetalLabsLogo } from './FullMetalLabsLogo';

interface SplashScreenProps {
  visible: boolean;
  onHidden: () => void;
}

export function SplashScreen({ visible, onHidden }: SplashScreenProps) {
  const opacity = useSharedValue(0);

  // Fade in on mount
  useEffect(() => {
    opacity.value = withTiming(1, { duration: 600 });
  }, [opacity]);

  // Fade out when app is ready
  useEffect(() => {
    if (!visible) {
      opacity.value = withTiming(0, { duration: 500 }, (finished) => {
        if (finished) runOnJS(onHidden)();
      });
    }
  }, [visible, opacity, onHidden]);

  const animStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View style={[styles.container, animStyle]} pointerEvents="none">
      <View style={styles.content}>
        <FullMetalLabsLogo size={180} spin />

        <View style={styles.wordmark}>
          <Text style={styles.name}>FULL METAL LABS</Text>
          <Text style={styles.sub}>SOFTWARE ENGINEERING</Text>
        </View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: '#0F172A',
    justifyContent:  'center',
    alignItems:      'center',
    zIndex:          999,
  },
  content: {
    alignItems: 'center',
    gap:        24,
  },
  wordmark: {
    alignItems: 'center',
    gap:        4,
  },
  name: {
    fontSize:      22,
    fontWeight:    '800',
    color:         '#CBD5E1',
    letterSpacing: 3,
  },
  sub: {
    fontSize:      11,
    fontWeight:    '500',
    color:         '#475569',
    letterSpacing: 5,
  },
});
