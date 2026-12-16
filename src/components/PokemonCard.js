import { Pressable, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../theme';
import { formatName, formatNumber } from '../models/pokemon';

export default function PokemonCard({ pokemon, onPress }) {
  return (
    <Pressable style={({ pressed }) => [styles.card, pressed && { opacity: 0.6 }]} onPress={onPress}>
      <Image source={{ uri: pokemon.sprite }} style={styles.image} />
      <Text style={styles.name} numberOfLines={1}>{formatName(pokemon.name)}</Text>
      <Text style={styles.number}>{formatNumber(pokemon.id)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, maxWidth: '48%', backgroundColor: colors.card, borderRadius: 16, padding: 12, alignItems: 'center', borderBottomWidth: 4, borderBottomColor: colors.primary },
  image: { width: 110, height: 110 },
  name: { fontSize: 16, fontWeight: '700', color: colors.dark },
  number: { color: colors.muted },
});
