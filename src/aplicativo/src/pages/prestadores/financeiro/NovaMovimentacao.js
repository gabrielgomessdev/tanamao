import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';
import { salvarMovimentacao } from './ServicoFinanceiro';
import { normalizarValor, STATUS } from './utilsFinanceiro';

export default function NovaMovimentacao({ navigation, route }) {
  const movimentacao = route?.params?.movimentacao;

  const [titulo, setTitulo] = useState(movimentacao?.titulo || '');
  const [valor, setValor] = useState(movimentacao?.valor?.toString() || '');
  const [tipo, setTipo] = useState(movimentacao?.tipo || 'receber');
  const [categoria, setCategoria] = useState(movimentacao?.categoria || '');

  const [data, setData] = useState(
    movimentacao?.vencimento ? new Date(movimentacao.vencimento) : new Date()
  );

  const [mostrarPicker, setMostrarPicker] = useState(false);

  async function salvar() {
    const tituloTratado = titulo.trim();
    const categoriaTratada = categoria.trim();
    const valorNumerico = normalizarValor(valor);

    if (!tituloTratado || !valor) {
      Alert.alert('Erro', 'Preencha descricao e valor');
      return;
    }

    if (!Number.isFinite(valorNumerico) || valorNumerico <= 0) {
      Alert.alert('Erro', 'Informe um valor valido maior que zero');
      return;
    }

    const novaMov = {
      id: movimentacao ? movimentacao.id : Date.now().toString(),
      titulo: tituloTratado,
      valor: valorNumerico,
      tipo,
      categoria: categoriaTratada || 'Sem categoria',
      vencimento: data.toISOString(),
      status: movimentacao?.status || STATUS.PENDENTE,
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
          onPress={() => setTipo('receber')}
        >
          <Text>Receber</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.tipoBtn, tipo === 'pagar' && styles.selectedPagar]}
          onPress={() => setTipo('pagar')}
        >
          <Text>Pagar</Text>
        </TouchableOpacity>
      </View>

      <TextInput
        placeholder="Descricao"
        style={styles.input}
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        placeholder="Valor (ex: 100,50)"
        style={styles.input}
        keyboardType="decimal-pad"
        value={valor}
        onChangeText={setValor}
      />

      <TextInput
        placeholder="Categoria"
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
      />

      <TouchableOpacity style={styles.input} onPress={() => setMostrarPicker(true)}>
        <Text>{data ? data.toLocaleDateString('pt-BR') : 'Selecionar data'}</Text>
      </TouchableOpacity>

      {mostrarPicker && (
        <DateTimePicker
          value={data}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setMostrarPicker(false);
            if (selectedDate) {
              setData(selectedDate);
            }
          }}
        />
      )}

      <TouchableOpacity
        style={{ marginBottom: 10, alignItems: 'center' }}
        onPress={() => navigation.goBack()}
      >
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
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: 'center',
  },

  salvarBtn: {
    backgroundColor: '#093a6b',
    padding: 15,
    alignItems: 'center',
    borderRadius: 10,
  },
});
