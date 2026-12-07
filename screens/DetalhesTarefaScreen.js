import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { api } from '../services/api';
import { Botao } from '../components/Botao';

const PRIORIDADES = { HIGH: '🔴 Alta', MEDIUM: '🟡 Média', LOW: '🟢 Baixa' };

export function DetalhesTarefaScreen({ route, navigation }) {
  const { tarefa } = route.params;
  const [processando, setProcessando] = useState(false);
  const [erro, setErro] = useState('');
  const concluida = tarefa.status === 'COMPLETED';

  async function alternarStatus() {
    setErro('');
    setProcessando(true);
    try {
      await api.put(`/tasks/${tarefa.id}`, { status: concluida ? 'PENDING' : 'COMPLETED' });
      navigation.goBack();
    } catch (error) {
      setErro(error.response?.data?.error || 'Erro ao atualizar status.');
    } finally {
      setProcessando(false);
    }
  }

  async function excluir() {
    setErro('');
    setProcessando(true);
    try {
      await api.delete(`/tasks/${tarefa.id}`);
      navigation.goBack();
    } catch (error) {
      setErro(error.response?.data?.error || 'Erro ao excluir tarefa.');
    } finally {
      setProcessando(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>{tarefa.title}</Text>
        <Text style={styles.info}>Prioridade: {PRIORIDADES[tarefa.priority] || tarefa.priority}</Text>
        <Text style={styles.info}>Prazo: {tarefa.dueDate ? tarefa.dueDate.split('T')[0] : 'Sem prazo'}</Text>
        <Text style={styles.info}>Status: {concluida ? '✅ Concluída' : '⏳ Pendente'}</Text>
        <Text style={styles.descLabel}>Descrição:</Text>
        <Text style={styles.desc}>{tarefa.description || 'Sem descrição.'}</Text>
      </View>

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {processando ? (
        <ActivityIndicator size="large" color="#007BFF" />
      ) : (
        <>
          <Botao titulo={concluida ? 'Reabrir Tarefa' : 'Marcar como Concluída'} corFundo="#28A745" onPress={alternarStatus} />
          <Botao titulo="Editar Tarefa" corFundo="#007BFF" onPress={() => navigation.navigate('NovaTarefa', { tarefa })} />
          <Botao titulo="Excluir Tarefa" corFundo="#DC3545" onPress={excluir} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 16 },
  card: { backgroundColor: '#FFF', borderRadius: 10, padding: 20, marginBottom: 20, elevation: 2 },
  titulo: { fontSize: 22, fontWeight: 'bold', color: '#333', marginBottom: 12 },
  info: { fontSize: 15, color: '#555', marginBottom: 6 },
  descLabel: { fontSize: 15, fontWeight: 'bold', color: '#333', marginTop: 14, marginBottom: 4 },
  desc: { fontSize: 15, color: '#666', lineHeight: 22 },
  erro: { color: '#DC3545', textAlign: 'center', marginBottom: 12, fontWeight: '600' },
});
