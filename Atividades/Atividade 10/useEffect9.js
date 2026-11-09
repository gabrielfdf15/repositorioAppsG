import { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList } from 'react-native';

export default function Exercicio9() {
  const [texto, setTexto] = useState('');
  const [resultados, setResultados] = useState([]);

  useEffect(() => {
    const t = setTimeout(() => {
      buscar(texto);
    }, 500);

    return () => clearTimeout(t);
  }, [texto]);

  function buscar(termo) {
    if (termo.trim() === '') {
      setResultados([]);
      return;
    }

    fetch('https://jsonplaceholder.typicode.com/users')
      .then((resposta) => resposta.json())
      .then((json) => {
        const filtrados = json.filter((u) =>
          u.name.toLowerCase().includes(termo.toLowerCase())
        );
        setResultados(filtrados);
      })
      .catch(() => setResultados([]));
  }

  return (
    <View style={{ flex: 1, padding: 20, paddingTop: 60 }}>
      <TextInput
        placeholder="Buscar usuário"
        value={texto}
        onChangeText={setTexto}
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />
      <FlatList
        data={resultados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={{ fontSize: 18, marginBottom: 10 }}>{item.name}</Text>
        )}
      />
    </View>
  );
}
