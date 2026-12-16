import { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, Text, Image, Animated, Vibration, StyleSheet } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import Button from '../components/Button';
import Feedback from '../components/Feedback';
import TypeBadges from '../components/TypeBadges';
import useShake from '../hooks/useShake';
import { fetchPokemonDetails } from '../services/pokeApi';
import { formatName, formatNumber } from '../models/pokemon';
import { colors } from '../theme';

const CAPTURE_CHANCE = 0.6;

const MESSAGES = {
  idle: 'Toque em Capturar para preparar a Pokébola.',
  waiting: 'Agite o celular para arremessar!',
  escaped: 'Ah, não! O Pokémon escapou.',
  unavailable: 'Acelerômetro indisponível neste aparelho.',
};

export default function DetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const [pokemon, setPokemon] = useState(null);
  const [error, setError] = useState(false);
  const [status, setStatus] = useState('idle');
  const isFocused = useIsFocused();
  const shake = useRef(new Animated.Value(0)).current;

  const load = useCallback(async () => {
    setError(false);
    try {
      setPokemon(await fetchPokemonDetails(id));
    } catch {
      setError(true);
    }
  }, [id]);

  useEffect(() => { load(); }, [load]);

  const throwBall = () => {
    Vibration.vibrate(200);
    if (Math.random() < CAPTURE_CHANCE) {
      setStatus('idle');
      navigation.replace('Apelido', { pokemon });
      return;
    }
    setStatus('escaped');
    Animated.sequence(
      [20, -20, 12, -12, 0].map((toValue) => Animated.timing(shake, { toValue, duration: 70, useNativeDriver: true }))
    ).start();
  };

  useShake(status === 'waiting' && isFocused, throwBall, () => setStatus('unavailable'));

  if (error) return <Feedback message="Não foi possível carregar os detalhes." actionTitle="Tentar novamente" onAction={load} />;
  if (!pokemon) return <Feedback loading message="Carregando..." />;

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content}>
      <Animated.Image source={{ uri: pokemon.sprite }} style={[styles.image, { transform: [{ translateX: shake }] }]} />
      <Text style={styles.name}>{formatName(pokemon.name)}</Text>
      <Text style={styles.info}>{formatNumber(pokemon.id)}</Text>
      <TypeBadges types={pokemon.types} />
      <Text style={styles.info}>Altura: {pokemon.height} m    Peso: {pokemon.weight} kg</Text>
      <Text style={styles.message}>{MESSAGES[status]}</Text>
      {status === 'waiting' ? (
        <Button title="Cancelar" secondary onPress={() => setStatus('idle')} />
      ) : (
        <Button title={status === 'idle' ? 'Capturar' : 'Tentar novamente'} onPress={() => setStatus('waiting')} />
      )}
      <Button title="Voltar" secondary onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { alignItems: 'center', padding: 24 },
  image: { width: 240, height: 240 },
  name: { fontSize: 30, fontWeight: '800', color: colors.dark },
  info: { fontSize: 16, color: colors.muted },
  message: { fontSize: 18, fontWeight: '700', color: colors.dark, textAlign: 'center', marginVertical: 20 },
});
