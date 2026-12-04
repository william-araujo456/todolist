import { useState, useEffect } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Tarefa, Filtro } from "../types";
import FormularioTarefa from "../components/FormularioTarefa";
import Filtros from "../components/Filtros";
import ItemTarefa from "../components/ItemTarefa";

const CHAVE = "tarefas";

export default function Home() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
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

  function adicionar(texto: string) {
    const nova: Tarefa = {
      id: Date.now().toString(),
      texto,
      concluida: false,
    };
    setTarefas([...tarefas, nova]);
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

      <FormularioTarefa aoAdicionar={adicionar} />
      <Filtros filtroAtual={filtro} aoMudar={setFiltro} />

      <FlatList
        data={tarefasFiltradas}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={
          <Text style={styles.vazio}>Nenhuma tarefa por aqui 🎉</Text>
        }
        renderItem={({ item }) => (
          <ItemTarefa
            tarefa={item}
            aoAlternar={alternar}
            aoRemover={remover}
          />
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
  vazio: {
    textAlign: "center",
    color: "#888",
    marginTop: 32,
    fontSize: 16,
  },
});