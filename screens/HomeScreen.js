import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../services/api';
import { Cartao } from '../components/Cartao';
import { Botao } from '../components/Botao';

const PRIORIDADES = { HIGH: '🔴 Alta', MEDIUM: '🟡 Média', LOW: '🟢 Baixa' };

export function HomeScreen({ navigation }) {
  const [tarefas, setTarefas] = useState([]);
  const [filtro, setFiltro] = useState('ALL');
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  async function carregarTarefas() {
    setCarregando(true);
    setErro('');
    try {
      const response = await api.get('/tasks');
      setTarefas(response.data);
    } catch (error) {
      setErro(error.response?.data?.error || 'Erro ao carregar tarefas.');
    } finally {
      setCarregando(false);
    }
  }

  useFocusEffect(
    useCallback(() => {
      carregarTarefas();
    }, [])
  );

  const filtradas = tarefas.filter((t) => {
    if (filtro === 'PENDING') return t.status !== 'COMPLETED';
    if (filtro === 'COMPLETED') return t.status === 'COMPLETED';
    return true;
  });

  const pendentes = tarefas.filter((t) => t.status !== 'COMPLETED').length;
  const concluidas = tarefas.filter((t) => t.status === 'COMPLETED').length;

  return (
    <View style={styles.container}>
      <View style={styles.resumoRow}>
        <View style={styles.resumoCard}>
          <Text style={styles.numero}>{pendentes}</Text>
          <Text style={styles.label}>Pendentes</Text>
        </View>
        <View style={styles.resumoCard}>
          <Text style={[styles.numero, { color: '#28A745' }]}>{concluidas}</Text>
          <Text style={styles.label}>Concluídas</Text>
        </View>
      </View>

      <View style={styles.filtrosRow}>
        {[
          { key: 'ALL', label: 'TODAS' },
          { key: 'PENDING', label: 'PENDENTES' },
          { key: 'COMPLETED', label: 'CONCLUÍDAS' },
        ].map((f) => (
          <TouchableOpacity
            key={f.key}
            style={[styles.filtroBtn, filtro === f.key && styles.filtroAtivo]}
            onPress={() => setFiltro(f.key)}
          >
            <Text style={[styles.filtroTxt, filtro === f.key && styles.filtroTxtAtivo]}>{f.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {carregando ? (
        <View style={styles.centro}>
          <ActivityIndicator size="large" color="#007BFF" />
        </View>
      ) : erro ? (
        <View style={styles.centro}>
          <Text style={styles.erro}>{erro}</Text>
          <Botao titulo="Tentar Novamente" onPress={carregarTarefas} />
        </View>
      ) : (
        <FlatList
          data={filtradas}
          keyExtractor={(item) => String(item.id)}
          ListEmptyComponent={<Text style={styles.vazio}>Nenhuma tarefa encontrada.</Text>}
          renderItem={({ item }) => (
            <Cartao
              titulo={`${item.status === 'COMPLETED' ? '✅ ' : ''}${item.title}`}
              subtitulo={`${PRIORIDADES[item.priority] || item.priority} • Prazo: ${item.dueDate ? item.dueDate.split('T')[0] : 'Sem prazo'}`}
              onPress={() => navigation.navigate('DetalhesTarefa', { tarefa: item })}
            />
          )}
        />
      )}

      <Botao titulo="+ Nova Tarefa" onPress={() => navigation.navigate('NovaTarefa')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 16 },
  centro: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  vazio: { textAlign: 'center', color: '#666', marginTop: 30, fontSize: 15 },
  erro: { color: '#DC3545', marginBottom: 12, textAlign: 'center', fontWeight: '600' },
  resumoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  resumoCard: { flex: 1, backgroundColor: '#FFF', padding: 16, borderRadius: 10, alignItems: 'center', marginHorizontal: 4, elevation: 2 },
  numero: { fontSize: 22, fontWeight: 'bold', color: '#007BFF' },
  label: { fontSize: 13, color: '#666', marginTop: 4 },
  filtrosRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 16 },
  filtroBtn: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: '#E0E0E0' },
  filtroAtivo: { backgroundColor: '#007BFF' },
  filtroTxt: { fontSize: 12, fontWeight: 'bold', color: '#333' },
  filtroTxtAtivo: { color: '#FFF' },
});
