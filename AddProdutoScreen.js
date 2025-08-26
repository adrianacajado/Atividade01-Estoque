import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import axios from "axios";

const API_URL = "http://10.0.0.25:3000/produtos";

export default function AddProdutoScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState("");

  const salvarProduto = async () => {
    if (!nome || !quantidade || !preco) {
      Alert.alert("Erro", "Preencha todos os campos obrigatórios.");
      return;
    }

    try {
      await axios.post(API_URL, {
        id: Date.now(),
        nome,
        quantidade: Number(quantidade),
        preco: Number(preco),
        imagem,
      });
      navigation.goBack();
    } catch (erro) {
      console.error("Erro ao salvar produto:", erro);
      Alert.alert("Erro", "Não foi possível salvar o produto.");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nome"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <TextInput
        placeholder="Quantidade"
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        placeholder="Preço"
        value={preco}
        onChangeText={setPreco}
        keyboardType="numeric"
        style={styles.input}
      />
      <TextInput
        placeholder="URL da Imagem"
        value={imagem}
        onChangeText={setImagem}
        style={styles.input}
      />
      <Button title="Salvar" onPress={salvarProduto} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
