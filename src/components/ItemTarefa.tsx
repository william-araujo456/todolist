import { View, Text, Pressable, StyleSheet } from "react-native";
import { Tarefa } from "../types";

type Props = {
  tarefa: Tarefa;
  aoAlternar: (id: string) => void;
  aoRemover: (id: string) => void;
};

export default function ItemTarefa({ tarefa, aoAlternar, aoRemover }: Props) {
  return (
    <View style={styles.item}>
      <Pressable
        style={styles.conteudo}
        onPress={() => aoAlternar(tarefa.id)}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: tarefa.concluida }}
      >
        <View style={[styles.checkbox, tarefa.concluida && styles.checkboxMarcado]}>
          {tarefa.concluida && <Text style={styles.marca}>✓</Text>}
        </View>

        <Text style={[styles.texto, tarefa.concluida && styles.concluida]}>
          {tarefa.texto}
        </Text>
      </Pressable>

      <Pressable onPress={() => aoRemover(tarefa.id)} hitSlop={10}>
        <Text style={styles.excluir}>✕</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  conteudo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  checkbox: {
    width: 25,
    height: 25,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxMarcado: {
    backgroundColor: "#4f46e5",
  },
  marca: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
    lineHeight: 18,
  },
  texto: {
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