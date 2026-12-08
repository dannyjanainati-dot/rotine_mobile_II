import React, { useState } from 'react';
import { ScrollView, Text, View, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { api } from '../services/api';
import { Input } from '../components/Input';
import { Botao } from '../components/Botao';

const OPCOES = [
  { key: 'HIGH', label: '🔴 Alta' },
  { key: 'MEDIUM', label: '🟡 Média' },
  { key: 'LOW', label: '🟢 Baixa' },
];

export function NovaTarefaScreen({ route, navigation }) {
  const tarefaEdicao = route.params?.tarefa;

  const [title, setTitle] = useState(tarefaEdicao ? tarefaEdicao.title : '');
  const [description, setDescription] = useState(tarefaEdicao ? (tarefaEdicao.description || '') : '');
  const [dueDate, setDueDate] = useState(tarefaEdicao?.dueDate ? tarefaEdicao.dueDate.split('T')[0] : '');
  const [priority, setPriority] = useState(tarefaEdicao ? tarefaEdicao.priority : 'MEDIUM');
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  async function salvar() {
    setErro('');
    if (!title.trim()) return setErro('O título é obrigatório.');

    setSalvando(true);
    const payload = {
      title,
      description,
      priority,
      dueDate: dueDate.trim() ? dueDate.trim() : null,
    };

    try {
      if (tarefaEdicao) {
        await api.put(`/tasks/${tarefaEdicao.id}`, payload);
      } else {
        await api.post('/tasks', payload);
      }
      navigation.navigate('Home');
    } catch (error) {
      setErro(error.response?.data?.error || 'Erro ao salvar. Use data no formato AAAA-MM-DD.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Input label="Título" placeholder="Ex: Estudar React Native" value={title} onChangeText={setTitle} />
      <Input label="Descrição" placeholder="Detalhes..." value={description} onChangeText={setDescription} multiline />
      <Input label="Prazo (AAAA-MM-DD)" placeholder="Ex: 2026-12-20" value={dueDate} onChangeText={setDueDate} />

      <Text style={styles.secao}>Prioridade</Text>
      <View style={styles.chipsRow}>
        {OPCOES.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={[styles.chip, priority === item.key && styles.chipAtivo]}
            onPress={() => setPriority(item.key)}
          >
            <Text style={[styles.chipTxt, priority === item.key && styles.chipTxtAtivo]}>{item.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {erro ? <Text style={styles.erro}>{erro}</Text> : null}

      {salvando ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 16 }} />
      ) : (
        <Botao titulo={tarefaEdicao ? 'Salvar Alterações' : 'Cadastrar Tarefa'} onPress={salvar} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9', padding: 16 },
  secao: { fontSize: 14, fontWeight: '600', color: '#333', marginBottom: 8, marginTop: 6 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: 16 },
  chip: { backgroundColor: '#FFF', borderWidth: 1, borderColor: '#DDD', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 14, marginRight: 8 },
  chipAtivo: { backgroundColor: '#007BFF', borderColor: '#007BFF' },
  chipTxt: { fontSize: 13, color: '#333' },
  chipTxtAtivo: { color: '#FFF', fontWeight: 'bold' },
  erro: { color: '#DC3545', textAlign: 'center', marginBottom: 12, fontWeight: '600' },
});
