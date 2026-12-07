import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Botao } from '../components/Botao';

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function handleLogin() {
    setErro('');
    if (!email || !password) {
      return setErro('Preencha e-mail e senha.');
    }

    setCarregando(true);
    try {
      const response = await api.post('/auth/login', { email, password });
      const { token } = response.data;

      await AsyncStorage.setItem('@rotine:token', token);
      navigation.replace('Home');
    } catch (error) {
      setErro(error.response?.data?.error || error.response?.data?.message || 'E-mail ou senha inválidos.');
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>📋 Rotine Mobile</Text>
      <Text style={styles.subtitulo}>Organize suas tarefas diárias</Text>

      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
      <Input label="Senha" placeholder="******" value={password} onChangeText={setPassword} secureTextEntry />

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {carregando ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginVertical: 16 }} />
      ) : (
        <Botao titulo="Entrar" onPress={handleLogin} />
      )}

      <TouchableOpacity onPress={() => navigation.navigate('Cadastro')} style={styles.link}>
        <Text style={styles.linkTexto}>Não tem conta? Cadastre-se</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 24, justifyContent: 'center' },
  logo: { fontSize: 28, fontWeight: 'bold', color: '#007BFF', textAlign: 'center', marginBottom: 8 },
  subtitulo: { fontSize: 15, color: '#666', textAlign: 'center', marginBottom: 32 },
  erro: { color: '#DC3545', textAlign: 'center', marginBottom: 12, fontWeight: '600' },
  link: { marginTop: 16, alignItems: 'center' },
  linkTexto: { color: '#007BFF', fontSize: 15, fontWeight: '600' },
});
