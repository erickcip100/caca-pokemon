import { useRef, useState } from 'react';
import { ScrollView, Text, TextInput, Image, Alert, StyleSheet } from 'react-native';
import Button from '../components/Button';
import { createCapture, formatName } from '../models/pokemon';
import { saveCapture } from '../services/storage';
import { colors } from '../theme';

export default function NicknameScreen({ route, navigation }) {
  const { pokemon } = route.params;
  const [nickname, setNickname] = useState('');
  const [saving, setSaving] = useState(false);
  const locked = useRef(false); // impede salvar duas vezes com toque duplo

  const confirm = async () => {
    if (locked.current) return;
    locked.current = true;
    setSaving(true);
    try {
      await saveCapture(createCapture(pokemon, nickname));
      navigation.popTo('Inicio', { screen: 'MeusPokemon' });
    } catch {
      locked.current = false;
      setSaving(false);
      Alert.alert('Erro', 'Não foi possível salvar. Tente novamente.');
    }
  };

  return (
    <ScrollView style={{ backgroundColor: colors.background }} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Gotcha! Você capturou {formatName(pokemon.name)}!</Text>
      <Image source={{ uri: pokemon.sprite }} style={styles.image} />
      <TextInput
        style={styles.input}
        placeholder={`Apelido (ou deixe ${formatName(pokemon.name)})`}
        placeholderTextColor={colors.muted}
        value={nickname}
        onChangeText={setNickname}
        maxLength={20}
      />
      <Button title={saving ? 'Salvando...' : 'Salvar Pokémon'} onPress={confirm} disabled={saving} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 24 },
  title: { fontSize: 22, fontWeight: '800', color: colors.dark, textAlign: 'center' },
  image: { width: 220, height: 220, alignSelf: 'center' },
  input: { backgroundColor: colors.card, color: colors.dark, borderRadius: 12, padding: 14, fontSize: 16, marginBottom: 12, borderWidth: 2, borderColor: colors.accent },
});
