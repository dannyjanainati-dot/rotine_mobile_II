import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Botao } from '../components/Botao';

export function CadastroScreen({ navigation }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function handleCadastro() {
    setErro('');
    if (!name || !email || !password) {
      return setErro('Preencha todos os campos.');
    }

    setCarregando(true);
    try {
      await api.post('/auth/register', { name, email, password });
      navigation.goBack();
    } catch (error) {
      const msg = error.response?.data?.error || error.response?.data?.message || 'Erro ao cadastrar usuário.';
      setErro(msg);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Input label="Nome completo" placeholder="Ex: Maria Silva" value={name} onChangeText={setName} />
      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
      <Input label="Senha" placeholder="Crie uma senha" value={password} onChangeText={setPassword} secureTextEntry />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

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
  erro: { color: '#DC3545', textAlign: 'center', marginBottom: 12, fontWeight: '600' },
});
