import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import axios from "axios";

const API_URL = "http://10.0.0.25:3000/produtos";

export default function EditProdutoScreen({ route, navigation }) {
  const { produto } = route.params;
  const [nome, setNome] = useState(produto.nome);
  const [quantidade, setQuantidade] = useState(produto.quantidade.toString());
  const [preco, setPreco] = useState(produto.preco.toString());
  const [imagem, setImagem] = useState(produto.imagem || "");

  const atualizarProduto = async () => {
    try {
      await axios.put(`${API_URL}/${produto.id}`, {
        ...produto,
        nome,
        quantidade: Number(quantidade),
        preco: Number(preco),
        imagem,
      });
      navigation.goBack();
    } catch (erro) {
      console.error("Erro ao atualizar produto:", erro);
      Alert.alert("Erro", "Não foi possível atualizar o produto.");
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
      <Button title="Atualizar" onPress={atualizarProduto} />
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
