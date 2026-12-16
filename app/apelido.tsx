
import { useState } from 'react';

import {
  View,
  Text,
  Image,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';

import { savePokemon } from '../services/storage';

export default function Apelido() {
  const router = useRouter();

  const { id, name, image, types } = useLocalSearchParams<{
    id: string;
    name: string;
    image: string;
    types: string;
  }>();

  const [nickname, setNickname] = useState('');
  const [saving, setSaving] = useState(false);

  async function confirmCapture() {
    if (!id || !name || !image) {
      Alert.alert('Erro', 'Dados do Pokémon incompletos.');
      return;
    }

    try {
      setSaving(true);

      const pokemon = {
        captureId: `${id}-${Date.now()}`,
        id: Number(id),
        name,
        nickname: nickname.trim() || name,
        image,
        types: types ? types.split(',') : [],
        capturedAt: new Date().toISOString(),
      };

      await savePokemon(pokemon);

      Alert.alert(
        'Captura registrada!',
        `${pokemon.nickname} foi adicionado à sua coleção.`,
        [
          {
            text: 'Ver minha coleção',
            onPress: () => router.replace('/(tabs)/capturados'),
          },
        ]
      );
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível salvar o Pokémon.'
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Pokémon capturado!
      </Text>

      <Image
        source={{ uri: image }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.name}>
        {name?.toUpperCase()}
      </Text>

      <Text style={styles.description}>
        Escolha um apelido para seu Pokémon.
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Digite um apelido"
        placeholderTextColor="#888888"
        value={nickname}
        onChangeText={setNickname}
        maxLength={30}
      />

      <Pressable
        style={styles.button}
        onPress={confirmCapture}
        disabled={saving}
      >
        {saving ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>
            CONFIRMAR CAPTURA
          </Text>
        )}
      </Pressable>

      <Text style={styles.id}>
        ID do Pokémon: {id}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
  },

  image: {
    width: 200,
    height: 200,
    marginTop: 20,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  description: {
    color: '#BBBBBB',
    marginTop: 20,
    marginBottom: 15,
  },

  input: {
    width: '100%',
    backgroundColor: '#222222',
    borderWidth: 1,
    borderColor: '#666666',
    borderRadius: 8,
    padding: 15,
    color: '#FFFFFF',
  },

  button: {
    width: '100%',
    backgroundColor: '#444444',
    padding: 16,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  id: {
    color: '#888888',
    marginTop: 20,
  },
});
