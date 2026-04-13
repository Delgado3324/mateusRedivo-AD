// Aluno(os):
// Rafael Sant' Anna dos Santos
//Bernardo Soares Zacharias 

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';

export default function CartaoPerfil(props) {
  const { nome, profissao, cidade, email } = props;

  const enviarEmail = () => {
    Alert.alert('Aviso', `E-mail enviado para: ${email}`);
  };

  return (
    <View style={styles.card}>
      <Text style={styles.nome}>{nome}</Text>
      <Text style={styles.profissao}>{profissao}</Text>
      <Text style={styles.cidade}>{cidade}</Text>
      <Text style={styles.email}>{email}</Text>

      <TouchableOpacity style={styles.botao} onPress={enviarEmail}>
        <Text style={styles.textoBotao}>Enviar E-mail</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  card: {
    width: 300,
    backgroundColor: '#fff',
    borderRadius: 5,
    padding: 35,
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 2,
  },

  profissao: {
    fontSize: 16,
    marginBottom: 3,
    color: '#333',
  },

  cidade: {
    fontSize: 15,
    marginBottom: 3,
    color: '#333',
  },

  email: {
    fontSize: 14,
    marginBottom: 15,
    color: '#333',
  },

  botao: {
    backgroundColor: 'red',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
  },

  textoBotao: {
    color: '#fff',
    fontSize: 20,
  },
});