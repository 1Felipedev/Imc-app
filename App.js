import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

export default function App() {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [imc, setImc] = useState(null);
  const [classe, setClasse] = useState('');

  const calcularIMC = () => {
    if (!peso || !altura) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos!');
      return;
    }

    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
      Alert.alert('Erro', 'Insira valores válidos!');
      return;
    }

    const resultado = pesoNum / (alturaNum * alturaNum);
    const imcFixado = resultado.toFixed(2);
    setImc(imcFixado);

    let classificacao = '';
    if (resultado < 18.5) classificacao = 'Abaixo do peso';
    else if (resultado < 25) classificacao = 'Peso normal';
    else if (resultado < 30) classificacao = 'Sobrepeso';
    else if (resultado < 35) classificacao = 'ObesidadeI';
    else if (resultado < 40) classificacao = 'ObesidadeII';
    else classificacao = 'ObesidadeIII';

    setClasse(classificacao);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de IMC</Text>

      <TextInput
        style={styles.input}
        placeholder="Peso (kg) ex:70"
        value={peso}
        onChangeText={setPeso}
        
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Altura (m) ex:1.75"
        value={altura}
        onChangeText={setAltura}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.botao} onPress={calcularIMC}>
        <Text style={styles.botaoTexto}>Calcular IMC</Text>
      </TouchableOpacity>

      {imc && (
        <View style={styles.resultadoContainer}>
          <Text style={styles.resultadoTexto}>Seu IMC: {imc}</Text>
          <Text style={styles.classeTexto}>{classe}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    paddingHorizontal: 10,
    height: 40,
    marginBottom: 15,
  },
  botao: {
    backgroundColor: '#007AFF',
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: 'center',
  },
  botaoTexto: {
    color: '#fff',
    fontSize: 18,
  },
  resultadoContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
    alignItems: 'center',
  },
  resultadoTexto: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  classeTexto: {
  fontSize: 16,
  marginTop: 5,
  fontStyle: 'italic',
  flexWrap: 'wrap',      
  textAlign: 'center',   
  },
});
