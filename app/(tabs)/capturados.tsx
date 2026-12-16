
import { useCallback, useState } from 'react';

import {
  View,
  Text,
  Image,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';

import { useFocusEffect } from 'expo-router';

import { CapturedPokemon } from '../../types/pokemon';

import {
  getCapturedPokemons,
  removePokemon,
} from '../../services/storage';

export default function Capturados() {
  const [pokemons, setPokemons] = useState<CapturedPokemon[]>([]);
  const [loading, setLoading] = useState(true);

  // Atualiza a coleção quando a tela é aberta
  useFocusEffect(
    useCallback(() => {
      loadPokemons();
    }, [])
  );

  async function loadPokemons() {
    try {
      setLoading(true);

      const data = await getCapturedPokemons();

      setPokemons(data);
    } catch (error) {
      console.log(error);

      Alert.alert(
        'Erro',
        'Não foi possível carregar sua coleção.'
      );
    } finally {
      setLoading(false);
    }
  }

  function confirmRelease(pokemon: CapturedPokemon) {
    Alert.alert(
      'Libertar Pokémon',
      `Deseja libertar ${pokemon.nickname}?`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Libertar',
          style: 'destructive',
          onPress: async () => {
            try {
              await removePokemon(pokemon.captureId);
              await loadPokemons();
            } catch (error) {
              console.log(error);

              Alert.alert(
                'Erro',
                'Não foi possível libertar o Pokémon.'
              );
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          Carregando coleção...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Meus Pokémon
      </Text>

      <Text style={styles.subtitle}>
        Total capturado: {pokemons.length}
      </Text>

      {pokemons.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.emptyTitle}>
            Nenhum Pokémon capturado
          </Text>

          <Text style={styles.text}>
            Explore os avistamentos e comece sua coleção!
          </Text>
        </View>
      ) : (
        <FlatList
          data={pokemons}
          keyExtractor={(item) => item.captureId}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image
                source={{ uri: item.image }}
                style={styles.image}
                resizeMode="contain"
              />

              <View style={styles.details}>
                <Text style={styles.nickname}>
                  {item.nickname}
                </Text>

                <Text style={styles.name}>
                  Original: {item.name}
                </Text>

                <Text style={styles.info}>
                  #{item.id} | {item.types.join(' / ')}
                </Text>

                <Text style={styles.info}>
                  Capturado em: {new Date(item.capturedAt).toLocaleString('pt-BR')}
                </Text>

                <Pressable
                  style={styles.releaseButton}
                  onPress={() => confirmRelease(item)}
                >
                  <Text style={styles.releaseText}>
                    LIBERTAR
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 15,
  },

  center: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    marginTop: 10,
  },

  subtitle: {
    color: '#AAAAAA',
    marginTop: 8,
    marginBottom: 15,
  },

  card: {
    flexDirection: 'row',
    backgroundColor: '#222222',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#444444',
    alignItems: 'center',
  },

  image: {
    width: 110,
    height: 110,
  },

  details: {
    flex: 1,
    marginLeft: 12,
  },

  nickname: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
  },

  name: {
    color: '#BBBBBB',
    marginTop: 5,
  },

  info: {
    color: '#999999',
    fontSize: 11,
    marginTop: 5,
  },

  releaseButton: {
    backgroundColor: '#444444',
    padding: 10,
    borderRadius: 6,
    marginTop: 10,
    alignItems: 'center',
  },

  releaseText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },

  text: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 10,
  },
});
