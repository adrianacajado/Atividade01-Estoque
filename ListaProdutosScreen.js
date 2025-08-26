import React, { useEffect, useState } from "react";
import { View, Text, FlatList, Button, Image, StyleSheet, Alert } from "react-native";
import axios from "axios";

const API_URL = "http://10.0.0.25:3000/produtos";

export default function ListaProdutosScreen({ navigation }) {
  const [produtos, setProdutos] = useState([]);

  const carregarProdutos = async () => {
    try {
      const resposta = await axios.get(API_URL);
      setProdutos(resposta.data);
    } catch (erro) {
      console.error("Erro ao carregar produtos:", erro);
      Alert.alert("Erro", "Não foi possível carregar os produtos.");
    }
  };

  const excluirProduto = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      carregarProdutos();
    } catch (erro) {
      console.error("Erro ao excluir produto:", erro);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", carregarProdutos);
    return unsubscribe;
  }, [navigation]);

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      {item.imagem ? (
        <Image source={{ uri: item.imagem }} style={styles.img} />
      ) : (
        <Image source={{ uri: "https://via.placeholder.com/80" }} style={styles.img} />
      )}
      <View style={{ flex: 1, marginLeft: 10 }}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text>Qtd: {item.quantidade}</Text>
        <Text>Preço: R$ {item.preco}</Text>
        <View style={{ flexDirection: "row", marginTop: 5 }}>
          <Button title="Editar" onPress={() => navigation.navigate("Editar", { produto: item })} />
          <View style={{ width: 10 }} />
          <Button title="Excluir" color="red" onPress={() => excluirProduto(item.id)} />
        </View>
      </View>
    </View>
  );

  return (
    <View style={{ flex: 1, padding: 10 }}>
      <Button title="Adicionar Produto" onPress={() => navigation.navigate("Adicionar")} />
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        style={{ marginTop: 10 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 10,
    marginVertical: 5,
    backgroundColor: "#fff",
    borderRadius: 8,
    elevation: 2,
  },
 img: {
    width: 80,
    height: 80,
    marginRight: 10,
    borderRadius: 6,
  },   
});
