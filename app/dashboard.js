import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import Header from '../src/components/Header';
import { topics, updatesForCentre } from '../src/content';
import { useUser } from '../src/UserContext';
import { colors, shadow } from '../src/theme';

/** Topic grid — port of the #dashboard section of dashboard.html. */
export default function DashboardScreen() {
  const router = useRouter();
  const { name, centre } = useUser();
  const updateCount = updatesForCentre(centre).length;

  return (
    <View style={styles.container}>
      <Header />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.welcome}>
          <Text style={styles.welcomeTitle}>
            {name ? `Welcome, ${name}!` : 'Welcome!'}
          </Text>
          <Text style={styles.welcomeText}>
            {centre ? `${centre} · Choose a learning topic below.` : 'Choose a learning topic below.'}
          </Text>
        </View>

        <View style={styles.menu}>
          {topics.map((topic) => (
            <TopicCard
              key={topic.id}
              topic={topic}
              badge={topic.id === 'centres' && updateCount > 0 ? updateCount : null}
              onPress={() => router.push(topic.route ?? `/topic/${topic.id}`)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function TopicCard({ topic, onPress, badge }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      {({ pressed }) => (
        <>
          {badge ? (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{badge}</Text>
            </View>
          ) : null}
          <Text style={styles.cardIcon}>{topic.icon}</Text>
          <Text style={[styles.cardLabel, pressed && styles.cardLabelPressed]}>
            {topic.label}
          </Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scroll: {
    paddingBottom: 40,
  },
  welcome: {
    padding: 25,
    alignItems: 'center',
  },
  welcomeTitle: {
    color: colors.primary,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  welcomeText: {
    color: '#555',
    textAlign: 'center',
  },
  menu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 15,
  },
  card: {
    // Two columns: half the row minus half of the 15px gap.
    width: '47.5%',
    flexGrow: 1,
    backgroundColor: colors.card,
    borderRadius: 20,
    paddingVertical: 25,
    paddingHorizontal: 15,
    alignItems: 'center',
    ...shadow.card,
  },
  cardPressed: {
    backgroundColor: colors.primary,
    transform: [{ translateY: -5 }],
  },
  badge: {
    position: 'absolute',
    top: 10,
    right: 10,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    paddingHorizontal: 6,
    backgroundColor: '#D64541',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardIcon: {
    fontSize: 35,
  },
  cardLabel: {
    marginTop: 12,
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
    textAlign: 'center',
  },
  cardLabelPressed: {
    color: colors.white,
  },
});
