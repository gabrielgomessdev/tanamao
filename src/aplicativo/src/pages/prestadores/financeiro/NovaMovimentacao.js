import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  ScrollView,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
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
      ...(movimentacao ? { id: movimentacao.id } : {}),
      id_prestador: movimentacao?.id_prestador,
      id_usuario: movimentacao?.id_usuario,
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
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {movimentacao ? 'Editar movimentacao' : 'Nova movimentacao'}
        </Text>

        <View style={styles.headerButton} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Dados financeiros</Text>
          <Text style={styles.infoDescription}>
            Registre entradas e saidas para acompanhar saldo, pendencias e
            vencimentos.
          </Text>
        </View>

        <Text style={styles.label}>Tipo</Text>

        <View style={styles.tipoGroup}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              styles.tipoBtn,
              tipo === 'receber' && styles.selectedReceber,
            ]}
            onPress={() => setTipo('receber')}
          >
            <Ionicons
              name="trending-up"
              size={18}
              color={tipo === 'receber' ? '#FFFFFF' : '#16A34A'}
            />
            <Text
              style={[
                styles.tipoText,
                tipo === 'receber' && styles.tipoTextSelected,
              ]}
            >
              Receber
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[styles.tipoBtn, tipo === 'pagar' && styles.selectedPagar]}
            onPress={() => setTipo('pagar')}
          >
            <Ionicons
              name="trending-down"
              size={18}
              color={tipo === 'pagar' ? '#FFFFFF' : '#DC2626'}
            />
            <Text
              style={[
                styles.tipoText,
                tipo === 'pagar' && styles.tipoTextSelected,
              ]}
            >
              Pagar
            </Text>
          </TouchableOpacity>
        </View>

        <Campo label="Descricao">
          <TextInput
            placeholder="Ex: Venda de bolo personalizado"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={titulo}
            onChangeText={setTitulo}
          />
        </Campo>

        <Campo label="Valor">
          <TextInput
            placeholder="Ex: 100,50"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            keyboardType="decimal-pad"
            value={valor}
            onChangeText={setValor}
          />
        </Campo>

        <Campo label="Categoria">
          <TextInput
            placeholder="Ex: Fornecedor, venda, taxa"
            placeholderTextColor="#94A3B8"
            style={styles.input}
            value={categoria}
            onChangeText={setCategoria}
          />
        </Campo>

        <Campo label="Vencimento">
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.dateInput}
            onPress={() => setMostrarPicker(true)}
          >
            <Text style={styles.dateText}>
              {data ? data.toLocaleDateString('pt-BR') : 'Selecionar data'}
            </Text>
            <Ionicons name="calendar-outline" size={19} color="#1976D2" />
          </TouchableOpacity>
        </Campo>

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

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.cancelarBtn}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.cancelarText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.salvarBtn}
            onPress={salvar}
          >
            <Ionicons name="checkmark" size={18} color="#FFFFFF" />
            <Text style={styles.salvarText}>
              {movimentacao ? 'Atualizar' : 'Salvar'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

function Campo({ label, children }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    backgroundColor: '#093A6B',
    paddingTop: 48,
    paddingBottom: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  headerButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },

  content: {
    padding: 20,
    paddingBottom: 34,
  },

  infoCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    padding: 18,
    marginBottom: 22,
  },

  infoTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1D1D1D',
    marginBottom: 4,
  },

  infoDescription: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 20,
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1E293B',
    fontSize: 14,
  },

  tipoGroup: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },

  tipoBtn: {
    flex: 1,
    height: 50,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    flexDirection: 'row',
    gap: 8,
  },

  selectedReceber: {
    backgroundColor: '#16A34A',
    borderColor: '#16A34A',
  },

  selectedPagar: {
    backgroundColor: '#DC2626',
    borderColor: '#DC2626',
  },

  tipoText: {
    color: '#334155',
    fontWeight: '700',
  },

  tipoTextSelected: {
    color: '#FFFFFF',
  },

  field: {
    marginBottom: 14,
  },

  input: {
    height: 52,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    borderRadius: 14,
    color: '#1E293B',
  },

  dateInput: {
    height: 52,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  dateText: {
    color: '#1E293B',
    fontWeight: '600',
  },

  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },

  cancelarBtn: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },

  cancelarText: {
    color: '#475569',
    fontWeight: '700',
  },

  salvarBtn: {
    flex: 1,
    height: 52,
    backgroundColor: '#1976D2',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
    flexDirection: 'row',
    gap: 8,
  },

  salvarText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
