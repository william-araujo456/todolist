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

type Filtro = "todas" | "pendentes" | "concluidas";

const CHAVE = "tarefas";

const FILTROS: { valor: Filtro; rotulo: string }[] = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "concluidas", rotulo: "Concluídas" },
];

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [texto, setTexto] = useState("");
  const [filtro, setFiltro] = useState<Filtro>("todas");
  const [carregado, setCarregado] = useState(false);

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

  // Dados derivados: calculados a cada renderização, sem estado próprio
  const pendentes = tarefas.filter((t) => !t.concluida).length;

  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes") return !t.concluida;
    if (filtro === "concluidas") return t.concluida;
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minhas tarefas</Text>
      <Text style={styles.contador}>
        {pendentes === 1 ? "1 pendente" : `${pendentes} pendentes`}
      </Text>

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

      <View style={styles.filtros}>
        {FILTROS.map((f) => (
          <Pressable
            key={f.valor}
            style={[
              styles.filtroBotao,
              filtro === f.valor && styles.filtroAtivo,
            ]}
            onPress={() => setFiltro(f.valor)}
          >
            <Text
              style={[
                styles.filtroTexto,
                filtro === f.valor && styles.filtroTextoAtivo,
              ]}
            >
              {f.rotulo}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma tarefa por aqui 🎉</Text>
        }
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
    color: "#111",
  },
  contador: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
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
  filtros: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  filtroBotao: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  filtroAtivo: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  filtroTexto: {
    fontSize: 14,
    color: "#333",
  },
  filtroTextoAtivo: {
    color: "#fff",
    fontWeight: "600",
  },
  vazio: {
    textAlign: "center",
    color: "#888",
    marginTop: 32,
    fontSize: 16,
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