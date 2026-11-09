import { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';

export default function Exercicio8() {
  const [dados, setDados] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Falha na requisição');
        return resposta.json();
      })
      .then((json) => {
        setDados(json);
        setCarregando(false);
      })
      .catch(() => {
        setErro('Não foi possível carregar os dados.');
        setCarregando(false);
      });
  }, []);

  if (carregando) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (erro) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>{erro}</Text>
      </View>
    );
  }

  return (
    <FlatList
      style={{ paddingTop: 60, paddingHorizontal: 20 }}
      data={dados}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Text style={{ fontSize: 18, marginBottom: 10 }}>{item.name}</Text>
      )}
    />
  );
}
