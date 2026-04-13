import React from 'react';
import { View, StyleSheet, SafeAreaView } from 'react-native';
import CartaoUsuario from './components/CartaoPerfil';

// Mudança: Uso de const e SafeAreaView para uma estrutura mais moderna
const App = () => {
  const dadosUsuario = {
    nome: "Mateus Redivo",
    cargo: "Professor",
    local: "São Paulo, SP",
    contato: "mateus.redivo@email.com"
  };

  return (
    <SafeAreaView style={styles.wrapper}>
      <CartaoUsuario
        nome={dadosUsuario.nome}
        profissao={dadosUsuario.cargo}
        cidade={dadosUsuario.local}
        email={dadosUsuario.contato}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#dee2e6',
  },
});

export default App;