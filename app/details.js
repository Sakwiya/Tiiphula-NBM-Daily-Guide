import { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import CentreSelect from '../src/components/CentreSelect';
import PrimaryButton from '../src/components/PrimaryButton';
import { useUser } from '../src/UserContext';
import { colors } from '../src/theme';

/** User details form — port of details.html. */
export default function DetailsScreen() {
  const router = useRouter();
  const { setUser } = useUser();
  const { height } = useWindowDimensions();
  const compact = height < 700;

  const [fullName, setFullName] = useState('');
  const [centre, setCentre] = useState('');
  const [error, setError] = useState('');

  function handleContinue() {
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!centre) {
      setError('Please select your service centre.');
      return;
    }

    setError('');
    setUser({ name: fullName.trim(), centre });
    router.push('/dashboard');
  }

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Logo sits in a flexible box so it gives up space first. */}
          <View style={[styles.logoWrap, compact && styles.logoWrapCompact]}>
            <Image
              source={require('../assets/images/logo.png')}
              style={styles.logo}
              resizeMode="contain"
            />
          </View>

          <Text style={styles.title}>Welcome to Tiiphula</Text>
          <Text style={styles.subtitle}>Please enter your details to continue.</Text>

          <View style={styles.form}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your full name"
              placeholderTextColor="#999"
              value={fullName}
              onChangeText={(text) => {
                setFullName(text);
                setError('');
              }}
              autoCapitalize="words"
              returnKeyType="done"
            />

            <Text style={styles.label}>Service Centre</Text>
            <CentreSelect
              value={centre}
              onChange={(value) => {
                setCentre(value);
                setError('');
              }}
            />

            {error ? <Text style={styles.error}>{error}</Text> : null}
          </View>

          <PrimaryButton pill label="Continue" onPress={handleContinue} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 24,
  },
  logoWrap: {
    flex: 1,
    minHeight: 70,
    maxHeight: 150,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoWrapCompact: {
    maxHeight: 100,
  },
  logo: {
    flex: 1,
    width: '100%',
    maxWidth: 140,
  },
  title: {
    color: colors.primary,
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 8,
  },
  subtitle: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: 6,
    fontSize: 14,
  },
  form: {
    marginTop: 16,
  },
  label: {
    color: colors.primary,
    fontWeight: 'bold',
    marginTop: 14,
    marginBottom: 8,
  },
  input: {
    height: 52,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
    color: colors.body,
  },
  error: {
    color: '#C0392B',
    marginTop: 12,
    fontSize: 14,
  },
});
