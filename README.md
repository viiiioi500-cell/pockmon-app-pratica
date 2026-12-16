
# App Caça Pokémon

Aplicativo mobile desenvolvido como avaliação prática
da disciplina Programação para Dispositivos Móveis.

## Objetivo

Desenvolver um aplicativo de captura e coleção de
Pokémon, utilizando API externa, acelerômetro e
armazenamento local.

## Tecnologias utilizadas

- React Native
- Expo
- TypeScript
- Expo Router
- PokeAPI
- Expo Sensors
- AsyncStorage

## Funcionalidades

- Listagem de até 20 Pokémon aleatórios.
- Consulta de informações pela PokeAPI.
- Visualização dos detalhes dos Pokémon.
- Captura utilizando o acelerômetro.
- Resultado aleatório de captura ou fuga.
- Cadastro de apelidos personalizados.
- Armazenamento permanente das capturas.
- Listagem e remoção de Pokémon.

## Organização

- app: telas e navegação.
- components: componentes reutilizáveis.
- services: comunicação com API e armazenamento.
- hooks: lógica de sensores.
- types: tipagem dos dados.
- constants: configurações do projeto.

## Como executar

1. Instale as dependências:

   npm install

2. Inicie o Expo:

   npx expo start

3. Abra pelo Expo Go ou emulador compatível.

## API utilizada

https://pokeapi.co/

## Armazenamento

AsyncStorage para persistência local dos Pokémon capturados.
