import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../theme';

/** Rounded blue button, replaces the .btn / .back styles from the CSS. */
export default function PrimaryButton({ label, onPress, style, pill = false, disabled = false }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        pill && styles.pill,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 30,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pill: {
    borderRadius: 40,
    paddingHorizontal: 55,
  },
  pressed: {
    backgroundColor: colors.primaryDark,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
