import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Botao } from '../components/Botao';

export function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function handleLogin() {
    if (!email || !senha) {
      return Alert.alert('Atenção', 'Preencha e-mail e senha.');
    }

    setCarregando(true);
    try {
      const response = await api.post('/login', { email, senha });
      const { token, usuario } = response.data; // Ajuste conforme o retorno da sua API

      await AsyncStorage.setItem('@rotine:token', token);
      if (usuario) {
        await AsyncStorage.setItem('@rotine:usuario', JSON.stringify(usuario));
      }

      navigation.replace('Home');
    } catch (error) {
      const mensagem = error.response?.data?.message || 'Não foi possível conectar ao servidor.';
      Alert.alert('Erro no Login', mensagem);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>📋 Rotine Mobile</Text>
      <Text style={styles.subtitulo}>Organize suas tarefas diárias</Text>

      <Input label="E-mail" placeholder="seu@email.com" value={email} onChangeText={setEmail} />
      <Input label="Senha" placeholder="******" value={senha} onChangeText={setSenha} secureTextEntry />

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
  link: { marginTop: 16, alignItems: 'center' },
  linkTexto: { color: '#007BFF', fontSize: 15, fontWeight: '600' },
});
