import { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

function VersaoComEffect() {
  const [valor, setValor] = useState(0);
  const [titulo, setTitulo] = useState('Valor: 0');

  useEffect(() => {
    console.log('Novo valor:', valor);
    setTitulo('Valor: ' + valor);
  }, [valor]);

  return (
    <View style={{ alignItems: 'center', marginBottom: 40 }}>
      <Text style={{ fontSize: 20 }}>Com useEffect: {titulo}</Text>
      <Button title="Somar" onPress={() => setValor(valor + 1)} />
    </View>
  );
}

function VersaoRefatorada() {
  const [valor, setValor] = useState(0);
  const titulo = 'Valor: ' + valor;

  useEffect(() => {
    console.log('Novo valor:', valor);
  }, [valor]);

  return (
    <View style={{ alignItems: 'center' }}>
      <Text style={{ fontSize: 20 }}>Refatorado: {titulo}</Text>
      <Button title="Somar" onPress={() => setValor(valor + 1)} />
    </View>
  );
}

export default function Exercicio10() {
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <VersaoComEffect />
      <VersaoRefatorada />
    </View>
  );
}
