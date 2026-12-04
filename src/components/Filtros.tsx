import { View, Text, Pressable, StyleSheet } from "react-native";
import { Filtro } from "../types";

type Props = {
  filtroAtual: Filtro;
  aoMudar: (filtro: Filtro) => void;
};

const OPCOES: { valor: Filtro; rotulo: string }[] = [
  { valor: "todas", rotulo: "Todas" },
  { valor: "pendentes", rotulo: "Pendentes" },
  { valor: "concluidas", rotulo: "Concluídas" },
];

export default function Filtros({ filtroAtual, aoMudar }: Props) {
  return (
    <View style={styles.container}>
      {OPCOES.map((o) => (
        <Pressable
          key={o.valor}
          style={[styles.botao, filtroAtual === o.valor && styles.ativo]}
          onPress={() => aoMudar(o.valor)}
        >
          <Text
            style={[styles.texto, filtroAtual === o.valor && styles.textoAtivo]}
          >
            {o.rotulo}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  botao: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
  },
  ativo: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  texto: {
    fontSize: 14,
    color: "#333",
  },
  textoAtivo: {
    color: "#fff",
    fontWeight: "600",
  },
});