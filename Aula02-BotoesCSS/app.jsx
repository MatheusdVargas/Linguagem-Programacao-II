import { StyleSheet, View, TouchableOpacity, Text } from 'react-native';

function Botao({ corFundo, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.botao, { backgroundColor: corFundo }]}
      onPress={onPress}
    >
      <Text style={{ color: 'white' }}>Clique Aqui</Text>
    </TouchableOpacity>
  );
}

export default function App() {
  function cliquei(valor) {
    alert('Valor: ' + valor);
  }

  return (
    <View style={styles.container}>
      {/* esquerda */}
      <View style={styles.column}>
        <Botao corFundo="red" onPress={() => cliquei(10)} />
        <Botao corFundo="gray" onPress={() => cliquei(10)} />
      </View>

      {/* centro */}
      <View style={styles.center}>
        <Text style={styles.texto}>Cor</Text>
      </View>

      {/* direita */}
      <View style={styles.column}>
        <Botao corFundo="blue" onPress={() => cliquei(10)} />
        <Botao corFundo="green" onPress={() => cliquei(10)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },

  column: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
  },

  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },

  texto: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  botao: {
    height: 80,
    width: 200,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
});