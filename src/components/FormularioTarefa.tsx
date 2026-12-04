import { useState } from "react";
import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";

type Props = {
  aoAdicionar: (texto: string) => void;
};

export default function FormularioTarefa({ aoAdicionar }: Props) {
  const [texto, setTexto] = useState("");

  function enviar() {
    const limpo = texto.trim();
    if (limpo === "") return;

    aoAdicionar(limpo);
    setTexto("");
  }

  return (
    <View style={styles.linha}>
      <TextInput
        style={styles.input}
        placeholder="Digite uma nova tarefa"
        placeholderTextColor="#888"
        value={texto}
        onChangeText={setTexto}
        onSubmitEditing={enviar}
        returnKeyType="done"
      />
      <Pressable style={styles.botao} onPress={enviar}>
        <Text style={styles.botaoTexto}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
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
});