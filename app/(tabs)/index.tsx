
import { useEffect, useState } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

import { useRouter } from 'expo-router';

import { Pokemon } from '../../types/pokemon';
import { getRandomPokemons } from '../../services/pokemonApi';
import PokemonCard from '../../components/PokemonCard';

export default function Avistamentos() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const router = useRouter();

  async function loadPokemons() {
    try {
      setLoading(true);
      setError(false);

      const data = await getRandomPokemons();

      setPokemons(data);
    } catch (err) {
      console.log(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPokemons();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FFFFFF" />

        <Text style={styles.message}>
          Procurando Pokémon...
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.message}>
          Não foi possível carregar os Pokémon.
        </Text>

        <Pressable
          style={styles.button}
          onPress={loadPokemons}
        >
          <Text style={styles.buttonText}>
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Avistamentos
      </Text>

      <Text style={styles.subtitle}>
        Pokémon encontrados: {pokemons.length}
      </Text>

      <Pressable
        style={styles.button}
        onPress={loadPokemons}
      >
        <Text style={styles.buttonText}>
          Sortear novos Pokémon
        </Text>
      </Pressable>

      <FlatList
        data={pokemons}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            onPress={() =>
              router.push({
                pathname: '/detalhes/[id]',
                params: { id: String(item.id) },
              })
            }
          />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 12,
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

  message: {
    color: '#FFFFFF',
    fontSize: 16,
    marginTop: 15,
    textAlign: 'center',
  },

  button: {
    backgroundColor: '#333333',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#777777',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  list: {
    paddingBottom: 20,
  },
});
