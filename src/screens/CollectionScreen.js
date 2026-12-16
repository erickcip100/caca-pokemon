import { useCallback, useState } from 'react';
import { View, Text, Image, FlatList, Alert, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import Button from '../components/Button';
import Feedback from '../components/Feedback';
import TypeBadges from '../components/TypeBadges';
import { getCaptures, removeCapture } from '../services/storage';
import { formatName, formatNumber } from '../models/pokemon';
import { colors } from '../theme';

export default function CollectionScreen({ navigation }) {
  const [captures, setCaptures] = useState(null);
  const [error, setError] = useState(false);

  const load = useCallback(() => {
    setError(false);
    getCaptures().then(setCaptures).catch(() => setError(true));
  }, []);

  // Recarrega sempre que a aba ganha foco
  useFocusEffect(load);

  const release = (item) => {
    Alert.alert('Libertar Pokémon', `Deseja mesmo libertar ${item.nickname}?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Libertar',
        style: 'destructive',
        onPress: () => removeCapture(item.captureId).then(setCaptures).catch(() => Alert.alert('Erro', 'Não foi possível libertar.')),
      },
    ]);
  };

  if (error) return <Feedback message="Não foi possível ler sua coleção." actionTitle="Tentar novamente" onAction={load} />;
  if (!captures) return <Feedback loading message="Abrindo sua coleção..." />;
  if (captures.length === 0) {
    return <Feedback message="Nenhum Pokémon capturado ainda." actionTitle="Ir caçar" onAction={() => navigation.navigate('Encontros')} />;
  }

  return (
    <FlatList
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 12, gap: 12 }}
      data={captures}
      keyExtractor={(item) => item.captureId}
      ListHeaderComponent={<Text style={styles.total}>Capturados: {captures.length}</Text>}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <View style={styles.row}>
            <Image source={{ uri: item.sprite }} style={styles.image} />
            <View style={{ flex: 1 }}>
              <Text style={styles.nickname}>{item.nickname}</Text>
              <Text style={styles.info}>{formatName(item.originalName)} {formatNumber(item.pokemonId)}</Text>
              <TypeBadges types={item.types} />
              <Text style={styles.info}>Capturado em {new Date(item.capturedAt).toLocaleString('pt-BR')}</Text>
            </View>
          </View>
          <Button title="Libertar" secondary onPress={() => release(item)} />
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  total: { fontSize: 18, fontWeight: '800', color: colors.dark },
  card: { backgroundColor: colors.card, borderRadius: 16, padding: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  image: { width: 90, height: 90 },
  nickname: { fontSize: 20, fontWeight: '800', color: colors.dark },
  info: { color: colors.muted },
});
