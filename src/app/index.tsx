/* 
A importação

- View: é uma caixa, o equivalente de div da web.
- Text: todo texto precisa estar dentro dele.
- FlatList: lista otimizada para rolar. Só renderiza o que está visível na tela, por isso é mais eficiente criar todos os itens de uma vez.
- StyleSheet: usado para organizar os estilos.
*/

import {View, Text, FlatList, StyleSheet} from 'react-native';

/* Dados */
const tarefas = [
  {id: 1, texto: 'Estudar React Native'},
  {id: 2, texto: 'Fazer compras'},
  {id: 3, texto: 'Treinar'},
];

/* Componente */
export default function Home() {
  return (

    /* Container */
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas</Text>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.itemTexto}>{item.texto}</Text>
          </View>
        )}
      />
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
  },
  item: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  itemTexto: {
    fontSize: 16,
  },
});