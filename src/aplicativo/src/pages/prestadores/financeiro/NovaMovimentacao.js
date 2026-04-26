import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { salvarMovimentacao } from './ServicoFinanceiro';

export default function NovaMovimentacao({ navigation, route }) {
  const movimentacao = route?.params?.movimentacao;

  const [titulo, setTitulo] = useState(movimentacao?.titulo || '');
  const [valor, setValor] = useState(movimentacao?.valor?.toString() || '');
  const [tipo, setTipo] = useState(movimentacao?.tipo || 'receber');
  const [categoria, setCategoria] = useState(movimentacao?.categoria || '');
  const [vencimento, setVencimento] = useState(movimentacao?.vencimento || '');

  async function salvar() {
    if (!titulo || !valor) {
      Alert.alert('Erro', 'Preencha descrição e valor');
      return;
    }

    const novaMov = {
      id: movimentacao ? movimentacao.id : Date.now().toString(),
      titulo,
      valor: parseFloat(valor),
      tipo,
      categoria,
      vencimento,
      status: movimentacao?.status || 'Pendente',
    };

    await salvarMovimentacao(novaMov);

    navigation.goBack();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tipo</Text>

      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.tipoBtn, tipo === 'receber' && styles.selectedReceber]}
          onPress={() => setTipo('receber')}>
          <Text>Receber</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tipoBtn, tipo === 'pagar' && styles.selectedPagar]}
          onPress={() => setTipo('pagar')}>
          <Text>Pagar</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Descrição"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        placeholder="Valor (ex: 100)"
        style={styles.input}
        keyboardType="numeric"
        value={valor}
        onChangeText={setValor}
      />

      <TextInput
        placeholder="Categoria"
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
      />

      <TextInput
        placeholder="Data de vencimento (dd/mm/aaaa)"
        style={styles.input}
        value={vencimento}
        onChangeText={setVencimento}
      />

      <TouchableOpacity
        style={{ marginBottom: 10, alignItems: 'center' }}
        onPress={() => navigation.goBack()}>
        <Text style={{ color: 'red' }}>Cancelar</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.salvarBtn} onPress={salvar}>
        <Text style={{ color: '#fff' }}>
          {movimentacao ? 'ATUALIZAR' : 'SALVAR'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },

  label: {
    fontWeight: 'bold',
    marginBottom: 5,
  },

  row: {
    flexDirection: 'row',
    marginBottom: 10,
  },

  tipoBtn: {
    flex: 1,
    padding: 10,
    backgroundColor: '#ddd',
    alignItems: 'center',
    marginRight: 5,
    borderRadius: 8,
  },

  selectedReceber: {
    backgroundColor: '#a5d6a7',
  },

  selectedPagar: {
    backgroundColor: '#ef9a9a',
  },

  input: {
    backgroundColor: '#eee',
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },

  salvarBtn: {
    backgroundColor: '#333',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
  },
});
