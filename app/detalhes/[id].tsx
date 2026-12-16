
import { useEffect, useRef, useState } from 'react';

import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  ScrollView,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';
import { Accelerometer } from 'expo-sensors';

import { Pokemon } from '../../types/pokemon';

export default function Detalhes() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [message, setMessage] = useState('');

  const subscription = useRef<{ remove: () => void } | null>(null);

  // Busca os detalhes do Pokémon
  useEffect(() => {
    async function loadDetails() {
      try {
        setLoading(true);
        setError(false);

        const response = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );

        if (!response.ok) {
          throw new Error('Erro ao buscar Pokémon');
        }

        const data = await response.json();

        setPokemon({
          id: data.id,
          name: data.name,
          image:
            data.sprites.other?.['official-artwork']?.front_default ||
            data.sprites.front_default,
          types: data.types.map(
            (item: any) => item.type.name
          ),
          height: data.height,
          weight: data.weight,
        });
      } catch (err) {
        console.log(err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadDetails();
  }, [id]);

  // Limpa o sensor quando sair da tela
  useEffect(() => {
    return () => {
      subscription.current?.remove();
      subscription.current = null;
    };
  }, []);

  function stopSensor() {
    subscription.current?.remove();
    subscription.current = null;
    setCapturing(false);
  }

  // Inicia a tentativa de captura
  async function startCapture() {
    try {
      setMessage('');

      const available = await Accelerometer.isAvailableAsync();

      if (!available) {
        setMessage('Acelerômetro não disponível neste aparelho.');
        return;
      }

      stopSensor();

      setCapturing(true);

      let previous: { x: number; y: number; z: number } | null = null;

      Accelerometer.setUpdateInterval(100);

      subscription.current = Accelerometer.addListener(
        ({ x, y, z }) => {
          if (previous !== null) {
            const movement = Math.sqrt(
              Math.pow(x - previous.x, 2) +
              Math.pow(y - previous.y, 2) +
              Math.pow(z - previous.z, 2)
            );

            // Detecta movimento acima do limite
            if (movement > 0.8) {
              stopSensor();

              const success = Math.random() < 0.7;

              if (success && pokemon) {
                router.push({
                  pathname: '/apelido',
                  params: {
                    id: String(pokemon.id),
                    name: pokemon.name,
                    image: pokemon.image,
                    types: pokemon.types.join(','),
                  },
                });
              } else {
                setMessage(
                  'O Pokémon escapou! Tente novamente.'
                );
              }
            }
          }

          previous = { x, y, z };
        }
      );
    } catch (err) {
      console.log(err);
      stopSensor();
      setMessage('Não foi possível iniciar o acelerômetro.');
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FFFFFF" />
        <Text style={styles.text}>Carregando Pokémon...</Text>
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>
          Não foi possível carregar os detalhes.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Voltar</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>
        Detalhes do Pokémon
      </Text>

      <Image
        source={{ uri: pokemon.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.name}>
        {pokemon.name.toUpperCase()}
      </Text>

      <Text style={styles.id}>
        Número: #{pokemon.id}
      </Text>

      <Text style={styles.info}>
        Tipos: {pokemon.types.join(' / ')}
      </Text>

      <Text style={styles.info}>
        Altura: {pokemon.height / 10} m
      </Text>

      <Text style={styles.info}>
        Peso: {pokemon.weight / 10} kg
      </Text>

      {capturing && (
        <Text style={styles.message}>
          Agite o celular para arremessar a Pokébola!
        </Text>
      )}

      {message !== '' && (
        <Text style={styles.message}>
          {message}
        </Text>
      )}

      {!capturing ? (
        <Pressable
          style={styles.button}
          onPress={startCapture}
        >
          <Text style={styles.buttonText}>
            CAPTURAR
          </Text>
        </Pressable>
      ) : (
        <Pressable
          style={styles.cancelButton}
          onPress={() => {
            stopSensor();
            setMessage('Tentativa cancelada.');
          }}
        >
          <Text style={styles.buttonText}>
            CANCELAR CAPTURA
          </Text>
        </Pressable>
      )}

      <Pressable
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.buttonText}>VOLTAR</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
    padding: 20,
  },

  center: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },

  image: {
    width: 230,
    height: 230,
    alignSelf: 'center',
    marginTop: 20,
  },

  name: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  id: {
    color: '#AAAAAA',
    textAlign: 'center',
    marginTop: 8,
  },

  text: {
    color: '#FFFFFF',
    marginTop: 15,
  },

  info: {
    color: '#DDDDDD',
    fontSize: 17,
    marginTop: 12,
    textAlign: 'center',
  },

  message: {
    color: '#FFFFFF',
    textAlign: 'center',
    marginTop: 25,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#333333',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },

  cancelButton: {
    backgroundColor: '#555555',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 30,
  },

  backButton: {
    borderWidth: 1,
    borderColor: '#777777',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 30,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
