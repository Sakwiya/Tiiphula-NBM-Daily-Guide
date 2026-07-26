import { useEffect, useRef } from 'react';
import {
  Animated,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import PrimaryButton from '../src/components/PrimaryButton';
import { colors } from '../src/theme';

/** Splash screen — port of index.html. */
export default function SplashScreen() {
  const router = useRouter();
  const { height } = useWindowDimensions();

  // Shorter devices get tighter type and spacing so the button always fits.
  const compact = height < 700;

  // Replaces the CSS "pop" keyframe animation on the logo.
  const scale = useRef(new Animated.Value(0.4)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 900, useNativeDriver: true }),
    ]).start();
  }, [opacity, scale]);

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* flex:1 lets the logo absorb leftover space and shrink when there
            isn't any, instead of pushing the button off-screen. */}
        <Animated.View style={[styles.logoWrap, { opacity, transform: [{ scale }] }]}>
          <Image
            source={require('../assets/images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="Tiiphula Logo"
          />
        </Animated.View>

        <View style={styles.textBlock}>
          <Text style={[styles.title, compact && styles.titleCompact]}>
            NBM Tiiphula Daily Guide!
          </Text>
          <Text style={[styles.subtitle, compact && styles.subtitleCompact]}>
            Our Culture Blueprint.
          </Text>
        </View>

        <PrimaryButton pill label="Continue" onPress={() => router.push('/details')} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 32,
  },
  logoWrap: {
    flex: 1,
    width: '100%',
    minHeight: 100,
    maxHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    flex: 1,
    width: '100%',
    maxWidth: 260,
  },
  textBlock: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  title: {
    color: colors.primary,
    fontSize: 32,
    lineHeight: 39,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 12,
  },
  titleCompact: {
    fontSize: 25,
    lineHeight: 31,
  },
  subtitle: {
    color: colors.primary,
    fontSize: 18,
    textAlign: 'center',
  },
  subtitleCompact: {
    fontSize: 15,
  },
});
