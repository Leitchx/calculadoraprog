import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {

  const [valor1, setValor1] = useState("");
  const [valor2, setValor2] = useState("");
  const [resultado, setResultado] = useState(0);

  function calcular(tipo) {
    const v1 = Number(valor1);
    const v2 = Number(valor2);

    if (tipo === "somar") setResultado(v1 + v2);
    if (tipo === "subtrair") setResultado(v1 - v2);
    if (tipo === "multiplicar") setResultado(v1 * v2);
    if (tipo === "dividir") setResultado(v2 !== 0 ? v1 / v2 : "Erro");
  }

  return (
    <View style={styles.container}>
      
      <View style={styles.calculadora}>

        <Text style={styles.titulo}>CALCULADORA</Text>

        <TextInput
          style={styles.input}
          placeholder="valor 01"
          placeholderTextColor="#ff9aa2"
          keyboardType="numeric"
          value={valor1}
          onChangeText={setValor1}
        />

        <TextInput
          style={styles.input}
          placeholder="valor 02"
          placeholderTextColor="#ff9aa2"
          keyboardType="numeric"
          value={valor2}
          onChangeText={setValor2}
        />

        <View style={styles.botoes}>
          <TouchableOpacity
            style={[styles.botao, { backgroundColor: "#4CAF50", borderColor: "#2e7d32" }]}
            onPress={() => calcular("somar")}
          >
            <Text style={styles.textoBotao}>SOMAR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, { backgroundColor: "#E91E63", borderColor: "#ad1457" }]}
            onPress={() => calcular("subtrair")}
          >
            <Text style={styles.textoBotao}>SUBTRAIR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, { backgroundColor: "#8B0000", borderColor: "#5a0000" }]}
            onPress={() => calcular("multiplicar")}
          >
            <Text style={styles.textoBotao}>MULTIPLICAR</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.botao, { backgroundColor: "#1E5BFF", borderColor: "#0039cb" }]}
            onPress={() => calcular("dividir")}
          >
            <Text style={styles.textoBotao}>DIVIDIR</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.resultado}>{resultado}</Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 10,
    backgroundColor: "#fff"
  },

  calculadora: {
    borderWidth: 1,
    borderColor: "#000000",
    borderRadius: 10,
    padding: 10
  },

  titulo: {
    backgroundColor: "#bcd4f6",
    textAlign: "center",
    padding: 22,
    borderRadius: 10,
    fontSize: 30,
    marginBottom: 20,
    fontWeight: "bold",
    marginHorizontal: 20
  },

  input: {
    borderWidth: 1,
    borderColor: "#000",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    marginHorizontal: 20
  },

  botoes: {
    flexDirection: "row",
    marginBottom: 20,
    marginHorizontal: 20
  },

  botao: {
    flex: 1,
    padding: 10,
    marginHorizontal: 4,
    borderRadius: 5,
    borderWidth: 2,
    alignItems: "center"
  },

  textoBotao: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "bold"
  },

  resultado: {
    backgroundColor: "#000",
    color: "#fff",
    textAlign: "center",
    padding: 15,
    borderRadius: 8,
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20
  }
});