import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { FlatList, Image, Text, View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';

type Pokemon = {
  name: string;
  image: string;
};

type PokemonListItem = {
  name: string;
  url: string;
};

export default function App() {
  const [search, setsearch] = useState('');
  const [pokemons, setPokemons] = useState<Pokemon | null>(null);

  async function fetchPokemon() {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`
    );

    const data = await response.json();

    setPokemons({
      name: data.name,
      image: data.sprites.front_default,
    });
  }

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />

      <View style={styles.inputContainer}>
        <TextInput style={styles.pesquisa}
          placeholder="Digite um Pokémon"
          value={search}
          onChangeText={setsearch}
          />
      
        <TouchableOpacity style={styles.botao} onPress={fetchPokemon}>
          <Text style={styles.botaoTexto}>Buscar</Text>
        </TouchableOpacity>
      </View>

      {pokemons &&(
        <View style={styles.pokemonContainer}>
          <Image 
          source={{ uri: pokemons.image }} 
          style={{ width: 160, height: 80 }} 
          />

          <Text style={styles.nomePokemon}>
            {pokemons.name}
          </Text>
        </View>

      )}

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f2f2f2',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
  },
  pesquisa: {
    flex: 1,
    height: 45,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 10,
    paddingHorizontal: 10,
  },
  botao: {
    height: 45,
    backgroundColor: 'red',
    paddingHorizontal: 20,
    marginLeft: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  pokemonContainer: {
    marginTop: 40,
    alignItems: 'center'
  },
  image: {
    width: 160,
    height: 80,
  },  
  nomePokemon: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    textTransform: 'capitalize'
  },
})