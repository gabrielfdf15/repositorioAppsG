import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function Exercicio3() {
  const [visivel, setVisivel] = useState(false);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button title="Mostrar / Esconder" onPress={() => setVisivel(!visivel)} />
      {visivel && (
        <Text style={{ marginTop: 20, fontSize: 20 }}>
          Você encontrou o segredo!
        </Text>
      )}
    </View>
  );
}
