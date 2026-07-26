import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

import Header from '../src/components/Header';
import PrimaryButton from '../src/components/PrimaryButton';
import { centreUpdates, getTopic, updatesForCentre } from '../src/content';
import { useUser } from '../src/UserContext';
import { colors, shadow } from '../src/theme';

/**
 * Service Centres — shows updates for the centre chosen on the details
 * screen, with the option to see updates from every centre.
 */
export default function CentresScreen() {
  const router = useRouter();
  const { centre } = useUser();
  const [showAll, setShowAll] = useState(false);

  const mine = updatesForCentre(centre);
  const all = [...centreUpdates].sort((a, b) => b.sort.localeCompare(a.sort));
  const data = showAll || !centre ? all : mine;

  const services = getTopic('centres')?.slides ?? [];

  return (
    <View style={styles.container}>
      <Header />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>Service Centres</Text>

            {centre ? (
              <View style={styles.centreBanner}>
                <Text style={styles.centreLabel}>YOUR SERVICE CENTRE</Text>
                <Text style={styles.centreName}>{centre}</Text>
              </View>
            ) : null}

            <View style={styles.services}>
              {services.map((service) => (
                <View key={service.title} style={styles.serviceRow}>
                  <Text style={styles.serviceName}>{service.title}</Text>
                  <Text style={styles.serviceText}>{service.text}</Text>
                </View>
              ))}
            </View>

            <View style={styles.updatesHead}>
              <Text style={styles.updatesTitle}>Updates</Text>
              {centre ? (
                <Pressable onPress={() => setShowAll((value) => !value)}>
                  <Text style={styles.toggle}>
                    {showAll ? 'My centre' : 'All centres'}
                  </Text>
                </Pressable>
              ) : null}
            </View>
          </View>
        }
        renderItem={({ item }) => <UpdateCard update={item} />}
        ListEmptyComponent={
          <Text style={styles.empty}>No updates for your centre right now.</Text>
        }
        ListFooterComponent={
          <PrimaryButton
            label="⬅ Back"
            onPress={() => router.back()}
            style={styles.back}
          />
        }
      />
    </View>
  );
}

function UpdateCard({ update }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <Text style={styles.tag}>{update.tag}</Text>
        <Text style={styles.date}>{update.date}</Text>
      </View>
      <Text style={styles.cardTitle}>{update.title}</Text>
      <Text style={styles.cardBody}>{update.body}</Text>
      <Text style={styles.cardCentre}>📍 {update.centre}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    textAlign: 'center',
    color: colors.primary,
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10,
  },
  centreBanner: {
    backgroundColor: colors.primary,
    borderRadius: 20,
    padding: 18,
    marginTop: 18,
  },
  centreLabel: {
    color: colors.white,
    opacity: 0.75,
    fontSize: 11,
    letterSpacing: 1,
    fontWeight: 'bold',
  },
  centreName: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 4,
  },
  services: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 18,
    marginTop: 15,
    ...shadow.card,
  },
  serviceRow: {
    marginBottom: 12,
  },
  serviceName: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 2,
  },
  serviceText: {
    color: colors.body,
    fontSize: 14,
    lineHeight: 20,
  },
  updatesHead: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 25,
    marginBottom: 5,
  },
  updatesTitle: {
    color: colors.primary,
    fontSize: 20,
    fontWeight: 'bold',
  },
  toggle: {
    color: colors.primary,
    fontWeight: 'bold',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 18,
    marginTop: 15,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    ...shadow.card,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  tag: {
    backgroundColor: '#E8F0F9',
    color: colors.primary,
    fontSize: 11,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: 'hidden',
  },
  date: {
    color: colors.muted,
    fontSize: 12,
  },
  cardTitle: {
    color: '#003366',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  cardBody: {
    color: colors.body,
    fontSize: 14,
    lineHeight: 21,
  },
  cardCentre: {
    marginTop: 10,
    color: colors.muted,
    fontSize: 12,
  },
  empty: {
    textAlign: 'center',
    color: colors.muted,
    marginTop: 25,
  },
  back: {
    marginTop: 30,
  },
});
