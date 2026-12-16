import { Pressable, Text, StyleSheet } from 'react-native';
import { colors } from '../theme';

export default function Button({ title, onPress, secondary, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, secondary && styles.secondary, (pressed || disabled) && { opacity: 0.6 }]}
    >
      <Text style={[styles.text, secondary && { color: colors.dark }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { backgroundColor: colors.primary, paddingVertical: 14, paddingHorizontal: 24, borderRadius: 30, alignItems: 'center', marginVertical: 6 },
  secondary: { backgroundColor: 'transparent', borderWidth: 2, borderColor: colors.dark },
  text: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
