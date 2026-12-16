import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import Button from './Button';
import { colors } from '../theme';

export default function Feedback({ loading, message, actionTitle, onAction }) {
  return (
    <View style={styles.container}>
      {loading && <ActivityIndicator size="large" color={colors.primary} />}
      <Text style={styles.text}>{message}</Text>
      {onAction && <Button title={actionTitle} onPress={onAction} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  text: { fontSize: 16, color: colors.muted, textAlign: 'center', marginVertical: 16 },
});
