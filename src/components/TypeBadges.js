import { View, Text, StyleSheet } from 'react-native';
import { typeColors } from '../theme';

export default function TypeBadges({ types }) {
  return (
    <View style={styles.row}>
      {types.map((type) => (
        <Text key={type} style={[styles.badge, { backgroundColor: typeColors[type] || '#666' }]}>{type}</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 6 },
  badge: { color: '#fff', fontWeight: '700', paddingHorizontal: 12, paddingVertical: 3, borderRadius: 12, overflow: 'hidden', textTransform: 'capitalize' },
});
