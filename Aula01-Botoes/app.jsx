import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  function cliquei(num) {
    alert('O valor é: ' + num);
  }
  return (
    <View style={styles.container}>
      <View style={styles.column}>
        <TouchableOpacity style = {styles.button1}
          onPress={() => {
            cliquei(10);
          }}
        >Clique Aqui</TouchableOpacity>

        <TouchableOpacity style = {styles.button2}
          onPress={() => {
            cliquei(10);
        }}
        >Clique Aqui</TouchableOpacity>
      </View>


      <View style={styles.column}>
        <TouchableOpacity style = {styles.button3}
          onPress={() => {
            cliquei(10);
          }}
        >Clique Aqui</TouchableOpacity>

        <TouchableOpacity style = {styles.button4}
          onPress={() => {
            cliquei(10);
          }}
        >Clique Aqui</TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    margin: 5,
  },
  column: {
    flex:1,
    margin: 10,
    height: '100%',
  },
  button1: {
    color: 'white',
    height: '50%',
    backgroundColor: 'red',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginBottom: 10,
  },
  button2: {
    color: 'red',
    height: '50%',
    backgroundColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
  button3: {
    color: 'yellow',
    height: '50%',
    backgroundColor: 'blue',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    marginBottom: 10,
  },
  button4: {
    color: 'brown',
    height: '50%',
    backgroundColor: 'green',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
  },
});