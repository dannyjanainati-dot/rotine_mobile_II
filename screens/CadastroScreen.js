import React, { useState } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Botao } from '../components/Botao';

export function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleCadastro() {
    if (!nome || !email || !senha) {
      return Alert.alert('Atenção', 'Preencha todos os campos.');
    }

    setCarregando(true);
    try {
      // Troque '/usuarios' se a rota de cadastro da sua API for '/register' ou '/auth/register'
      await api.post('/usuarios', { nome, email, senha });

      Alert.alert('Sucesso', 'Conta criada! Agora faça seu login.');
      navigation.goBack();
    } catch (error) {
      const mensagem = error.response?.data?.message || 'Erro ao cadastrar usuário. Verifique sua conexão.';
      Alert.alert('Erro no Cadastro', mensagem);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Input label="Nome completo" placeholder="Ex: Maria Silva" value={nome} onChangeText={setNome} />
      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
      <Input label="Senha" placeholder="Crie uma senha" value={senha} onChangeText={setSenha} secureTextEntry />

      {carregando ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginVertical: 16 }} />
      ) : (
        <Botao titulo="Criar Conta" onPress={handleCadastro} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 24, justifyContent: 'center' },
});
