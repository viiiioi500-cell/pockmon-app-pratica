
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
} from 'react-native';

import { Pokemon } from '../types/pokemon';

interface Props {
  pokemon: Pokemon;
  onPress: () => void;
}

export default function PokemonCard({
  pokemon,
  onPress,
}: Props) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Image
        source={{ uri: pokemon.image }}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.id}>
        #{String(pokemon.id).padStart(3, '0')}
      </Text>

      <Text style={styles.name}>
        {pokemon.name.toUpperCase()}
      </Text>

      <Text style={styles.type}>
        {pokemon.types.join(' / ')}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: '#222222',
    margin: 6,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#444444',
  },

  image: {
    width: 110,
    height: 110,
  },

  id: {
    color: '#999999',
    fontSize: 12,
  },

  name: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 5,
  },

  type: {
    color: '#BBBBBB',
    fontSize: 12,
    marginTop: 5,
  },
});
