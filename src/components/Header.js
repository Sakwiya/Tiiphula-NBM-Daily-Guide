import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors } from '../theme';

/** Blue app bar used on the dashboard and topic screens. */
export default function Header() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.header, { paddingTop: insets.top + 20 }]}>
      <Text style={styles.title}>Tiiphula</Text>
      <Text style={styles.tagline}>Arise &amp; Serve</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 25,
    paddingBottom: 25,
    alignItems: 'center',
  },
  title: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
  },
  tagline: {
    color: colors.white,
    marginTop: 5,
    opacity: 0.9,
    fontSize: 15,
  },
});
