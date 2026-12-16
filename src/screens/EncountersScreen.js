import { useCallback, useEffect, useState } from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import Button from '../components/Button';
import Feedback from '../components/Feedback';
import PokemonCard from '../components/PokemonCard';
import { fetchRandomPokemon } from '../services/pokeApi';
import { colors } from '../theme';

export default function EncountersScreen({ navigation }) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setPokemons(await fetchRandomPokemon(20));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (loading) return <Feedback loading message="Procurando Pokémon no mato alto..." />;
  if (error) return <Feedback message="Não foi possível buscar os Pokémon. Verifique sua internet." actionTitle="Tentar novamente" onAction={load} />;

  return (
    <View style={styles.container}>
      <FlatList
        data={pokemons}
        numColumns={2}
        keyExtractor={(item) => String(item.id)}
        columnWrapperStyle={{ gap: 12 }}
        contentContainerStyle={{ padding: 12, gap: 12 }}
        renderItem={({ item }) => (
          <PokemonCard pokemon={item} onPress={() => navigation.navigate('Detalhes', { id: item.id })} />
        )}
      />
      <View style={{ paddingHorizontal: 16 }}>
        <Button title="Sortear novos Pokémon" onPress={load} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, backgroundColor: colors.background } });
