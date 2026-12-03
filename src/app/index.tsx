import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  StyleSheet,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Tarefa = {
  id: string;
  texto: string;
  concluida: boolean;
};

const CHAVE = "tarefas";

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [texto, setTexto] = useState("");
  const [carregado, setCarregado] = useState(false);

  // 1) Ao abrir o app: carrega as tarefas salvas
  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        if (salvo !== null) {
          setTarefas(JSON.parse(salvo));
        }
      } catch (erro) {
        console.log("Erro ao carregar tarefas:", erro);
      } finally {
        setCarregado(true);
      }
    }
    carregar();
  }, []);

  // 2) Sempre que as tarefas mudarem: salva
  useEffect(() => {
    if (!carregado) return;

    AsyncStorage.setItem(CHAVE, JSON.stringify(tarefas)).catch((erro) =>
      console.log("Erro ao salvar tarefas:", erro)
    );
  }, [tarefas, carregado]);

  function adicionar() {
    const limpo = texto.trim();
    if (limpo === "") return;

    const nova: Tarefa = {
      id: Date.now().toString(),
      texto: limpo,
      concluida: false,
    };

    setTarefas([...tarefas, nova]);
    setTexto("");
  }

  function alternar(id: string) {
    setTarefas(
      tarefas.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  function remover(id: string) {
    setTarefas(tarefas.filter((t) => t.id !== id));
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas tarefas</Text>

      <View style={styles.linha}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma nova tarefa"
          placeholderTextColor="#888"
          value={texto}
          onChangeText={setTexto}
          onSubmitEditing={adicionar}
          returnKeyType="done"
        />
        <Pressable style={styles.botao} onPress={adicionar}>
          <Text style={styles.botaoTexto}>+</Text>
        </Pressable>
      </View>

      <FlatList
        data={tarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Pressable
              style={styles.itemConteudo}
              onPress={() => alternar(item.id)}
            >
              <Text style={styles.check}>{item.concluida ? "✅" : "⬜"}</Text>
              <Text
                style={[styles.itemTexto, item.concluida && styles.concluida]}
              >
                {item.texto}
              </Text>
            </Pressable>

            <Pressable onPress={() => remover(item.id)} hitSlop={10}>
              <Text style={styles.excluir}>✕</Text>
            </Pressable>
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
    backgroundColor: "#fff",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#111",
  },
  linha: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: "#111",
    backgroundColor: "#fff",
  },
  botao: {
    backgroundColor: "#4f46e5",
    borderRadius: 8,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  botaoTexto: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "600",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  itemConteudo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  check: {
    fontSize: 20,
  },
  itemTexto: {
    flex: 1,
    fontSize: 16,
    color: "#111",
  },
  concluida: {
    textDecorationLine: "line-through",
    color: "#999",
  },
  excluir: {
    fontSize: 18,
    color: "#d33",
    paddingHorizontal: 8,
  },
});