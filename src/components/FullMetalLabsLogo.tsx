import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, {
  Path, Circle, Line, Polyline,
  Defs, LinearGradient, Stop,
} from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  Easing,
} from 'react-native-reanimated';

const GEAR_PATH =
  'M 186,42 L 214,42 L 219,70 A 132,132 0 0,1 251,79 L 269,57 L 293,71 L 284,98' +
  ' A 132,132 0 0,1 307,121 L 334,112 L 348,136 L 326,154 A 132,132 0 0,1 335,186' +
  ' L 363,191 L 363,219 L 335,224 A 132,132 0 0,1 326,256 L 348,274 L 334,298' +
  ' L 307,289 A 132,132 0 0,1 284,312 L 293,339 L 269,353 L 251,331 A 132,132 0 0,1 219,340' +
  ' L 214,368 L 186,368 L 181,340 A 132,132 0 0,1 149,331 L 131,353 L 107,339' +
  ' L 116,312 A 132,132 0 0,1 93,289 L 66,298 L 52,274 L 74,256 A 132,132 0 0,1 65,224' +
  ' L 37,219 L 37,191 L 65,186 A 132,132 0 0,1 74,154 L 52,136 L 66,112 L 93,121' +
  ' A 132,132 0 0,1 116,98 L 107,71 L 131,57 L 149,79 A 132,132 0 0,1 181,70 Z' +
  ' M 200,102 A 98,98 0 1,0 200,298 A 98,98 0 1,0 200,102 Z';

interface Props {
  size?: number;
  spin?: boolean;
}

export function FullMetalLabsLogo({ size = 200, spin = true }: Props) {
  const rotation = useSharedValue(0);

  useEffect(() => {
    if (spin) {
      rotation.value = withRepeat(
        withTiming(360, { duration: 12000, easing: Easing.linear }),
        -1,
        false,
      );
    }
  }, [spin, rotation]);

  const gearStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <View style={{ width: size, height: size }}>

      {/* Gear — rotates via Animated.View (avoids react-native-svg transform parsing) */}
      <Animated.View style={[StyleSheet.absoluteFill, gearStyle]}>
        <Svg viewBox="0 0 400 400" width={size} height={size}>
          <Defs>
            <LinearGradient id="gear-metal" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%"   stopColor="#E2E8F0" />
              <Stop offset="35%"  stopColor="#94A3B8" />
              <Stop offset="65%"  stopColor="#CBD5E1" />
              <Stop offset="100%" stopColor="#475569" />
            </LinearGradient>
          </Defs>
          <Path fill="url(#gear-metal)" stroke="#1E293B" strokeWidth={3} d={GEAR_PATH} />
        </Svg>
      </Animated.View>

      {/* Flask + rings — static layer on top */}
      <Svg viewBox="0 0 400 400" width={size} height={size} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="flask-dark" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%"   stopColor="#334155" />
            <Stop offset="100%" stopColor="#0F172A" />
          </LinearGradient>
          <LinearGradient id="flask-metal" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%"   stopColor="#E2E8F0" />
            <Stop offset="100%" stopColor="#475569" />
          </LinearGradient>
        </Defs>

        {/* Inner rings */}
        <Circle cx={200} cy={200} r={95} fill="none" stroke="#0F172A" strokeWidth={10} />
        <Circle cx={200} cy={200} r={95} fill="none" stroke="#38BDF8"  strokeWidth={4}  />

        {/* Flask body */}
        <Path
          d="M 172,92 L 228,92 C 234,92 234,104 226,106 L 226,158 L 284,254 C 292,268 282,284 266,284 L 134,284 C 118,284 108,268 116,254 L 174,158 L 174,106 C 166,104 166,92 172,92 Z"
          fill="url(#flask-dark)"
          stroke="url(#flask-metal)"
          strokeWidth={6}
          strokeLinejoin="round"
        />

        {/* Flask liquid */}
        <Path
          d="M 163,196 L 237,196 L 270,252 C 274,259 269,268 261,268 L 139,268 C 131,268 126,259 130,252 Z"
          fill="#0B1324"
          stroke="#38BDF8"
          strokeWidth={1.5}
          strokeOpacity={0.5}
        />

        {/* </> symbol */}
        <Polyline
          points="178,218 156,234 178,250"
          fill="none" stroke="#38BDF8" strokeWidth={7}
          strokeLinecap="round" strokeLinejoin="round"
        />
        <Line
          x1={206} y1={214} x2={194} y2={254}
          stroke="#38BDF8" strokeWidth={7} strokeLinecap="round"
        />
        <Polyline
          points="222,218 244,234 222,250"
          fill="none" stroke="#38BDF8" strokeWidth={7}
          strokeLinecap="round" strokeLinejoin="round"
        />
      </Svg>
    </View>
  );
}
