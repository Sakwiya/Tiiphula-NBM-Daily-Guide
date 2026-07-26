import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

import Header from '../../src/components/Header';
import PrimaryButton from '../../src/components/PrimaryButton';
import { getTopic } from '../../src/content';
import { colors, shadow } from '../../src/theme';

/** Slide viewer — port of the #information section of dashboard.html. */
export default function TopicScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const topic = getTopic(id);

  const [index, setIndex] = useState(0);

  // Replaces the CSS "slide" keyframe: fade + slide in on each slide change.
  const anim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    anim.setValue(0);
    Animated.timing(anim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [anim, index]);

  if (!topic) {
    return (
      <View style={styles.container}>
        <Header />
        <View style={styles.body}>
          <Text style={styles.title}>Topic not found</Text>
          <PrimaryButton label="⬅ Back" onPress={() => router.back()} style={styles.back} />
        </View>
      </View>
    );
  }

  const slide = topic.slides[index];
  const isFirst = index === 0;
  const isLast = index === topic.slides.length - 1;

  const animatedStyle = {
    opacity: anim,
    transform: [
      {
        translateX: anim.interpolate({ inputRange: [0, 1], outputRange: [50, 0] }),
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.body}>
        <Text style={styles.title}>{topic.title}</Text>

        <Animated.View style={[styles.contentCard, animatedStyle]}>
          <Text style={styles.bookIcon}>📘</Text>
          <Text style={styles.slideTitle}>{slide.title}</Text>
          <Text style={styles.slideText}>{slide.text}</Text>
        </Animated.View>

        <View style={styles.dots}>
          {topic.slides.map((_, i) => (
            <View key={i} style={[styles.dot, i === index && styles.dotActive]} />
          ))}
        </View>

        <View style={styles.controls}>
          <NavButton
            label="⬅ Previous"
            disabled={isFirst}
            onPress={() => setIndex((current) => Math.max(0, current - 1))}
          />
          <NavButton
            label="Next ➡"
            disabled={isLast}
            onPress={() =>
              setIndex((current) => Math.min(topic.slides.length - 1, current + 1))
            }
          />
        </View>

        <PrimaryButton
          label="⬅ Back"
          onPress={() => router.back()}
          style={styles.back}
        />
      </ScrollView>
    </View>
  );
}

function NavButton({ label, onPress, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.navButton,
        pressed && styles.navButtonPressed,
        disabled && styles.navButtonDisabled,
      ]}
    >
      <Text style={styles.navLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  body: {
    padding: 25,
    paddingBottom: 40,
  },
  title: {
    textAlign: 'center',
    color: colors.primary,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 15,
  },
  contentCard: {
    backgroundColor: colors.card,
    padding: 25,
    marginTop: 25,
    borderRadius: 25,
    ...shadow.content,
  },
  bookIcon: {
    textAlign: 'center',
    fontSize: 45,
    marginBottom: 15,
  },
  slideTitle: {
    color: '#003366',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  slideText: {
    fontSize: 16,
    lineHeight: 27,
    color: colors.body,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 20,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#C7D3E0',
  },
  dotActive: {
    backgroundColor: colors.primary,
    width: 20,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  navButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    backgroundColor: '#005BAC',
  },
  navButtonPressed: {
    backgroundColor: '#003F80',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navLabel: {
    color: colors.white,
    fontSize: 15,
    fontWeight: '600',
  },
  back: {
    marginTop: 30,
  },
});
