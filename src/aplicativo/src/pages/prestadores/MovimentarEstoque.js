import React, { useEffect, useState } from 'react';

import { listarLocaisEstoque } from '../../services/locaisEstoqueService';
import { registrarMovimentacao } from '../../services/movimentacoesService';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
  Pressable,
  Alert,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import HomeHeader from '../../components/home/HomeHeader';

const Select = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.selectInput}
        onPress={() => setOpen(true)}
      >
        <Text
          style={[
            styles.selectText,
            !value && styles.selectPlaceholder,
          ]}
        >
          {value || 'Selecionar'}
        </Text>

        <Ionicons
          name={open ? 'chevron-up' : 'chevron-down'}
          size={18}
          color="#64748B"
        />
      </TouchableOpacity>

      <Modal
        transparent
        visible={open}
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.overlay} onPress={() => setOpen(false)}>
          <Pressable style={styles.modal}>
            {options.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.8}
                style={[
                  styles.option,
                  index === options.length - 1 && {
                    borderBottomWidth: 0,
                  },
                ]}
                onPress={() => {
                  onChange(item.label);
                  setOpen(false);
                }}
              >
                <Text style={styles.optionText}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
};

const MovimentarEstoque = ({ route, navigation }) => {
  const { produto } = route.params || {};

  const [tipo, setTipo] = useState('');
  const [data, setData] = useState(new Date());
  const [showDate, setShowDate] = useState(false);

  const [estoque, setEstoque] = useState('');
  const [obs, setObs] = useState('');
  const [local, setLocal] = useState('');
  const [situacao, setSituacao] = useState('');
  const [locais, setLocais] = useState([]);

  const nome = produto?.nome || '';
  const codigo =
    produto?.codigo?.toString() ||
    produto?.id?.toString() ||
    '';
  const marca = produto?.marca || '';
  const embalagem = produto?.embalagem || '';
  const peso = produto?.peso?.toString() || '';
  const classificacao = 'Produto';

  const valorFormatado = Number(
    produto?.preco || produto?.valor || 0
  ).toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
  });

  useEffect(() => {
    if (produto) {
      setSituacao(produto.disponivel_venda ? 'Ativo' : 'Inativo');
      setLocal(produto.local || '');
    }
  }, [produto]);

  useEffect(() => {
    carregarLocais();
  }, []);

  const carregarLocais = async () => {
    try {
      const dados = await listarLocaisEstoque();
      setLocais(dados);
    } catch (error) {
      console.log(error);
    }
  };

  const handleMovimentar = async () => {
    if (!tipo || !nome || !local || !estoque) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha os campos obrigatórios para continuar.'
      );
      return;
    }

    try {
      const quantidadeMovimentada = Number(estoque);

      const estoqueAtual = Number(
        produto?.estoque || produto?.quantidade || 0
      );

      let novoEstoque = estoqueAtual;

      if (tipo === 'Entrada') {
        novoEstoque = estoqueAtual + quantidadeMovimentada;
      }

      if (tipo === 'Saída') {
        novoEstoque = estoqueAtual - quantidadeMovimentada;

        if (novoEstoque < 0) {
          Alert.alert('Erro', 'Estoque insuficiente.');
          return;
        }
      }

      const precoFormatado = Number(
        produto?.preco || produto?.valor || 0
      );

      const dataFormatada = data.toLocaleDateString('pt-BR');

      const produtoAtualizado = {
        ...produto,
        marca,
        embalagem,
        peso,
        quantidade: novoEstoque,
        estoque: novoEstoque,
      };

      const response = await fetch(
        `http://pmv-ads-2026-1-e3-proj-mov-t1-t1grupo4.onrender.com/produtos/${
          produto.originalId || produto.id
        }`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(produtoAtualizado),
        }
      );

      if (!response.ok) {
        const erro = await response.text();
        console.log('ERRO BACKEND:', erro);
        throw new Error('Erro ao atualizar produto');
      }

      await registrarMovimentacao({
        tipo,
        produto: nome,
        produto_id: produto.originalId || produto.id,
        codigo,
        preco: precoFormatado,
        marca,
        embalagem,
        peso,
        classificacao,
        disponivel_venda: situacao === 'Ativo',
        quantidade: quantidadeMovimentada,
        estoque_anterior: estoqueAtual,
        estoque_atual: novoEstoque,
        local,
        observacao: obs,
        data: dataFormatada,
      });

      Alert.alert('Sucesso', 'Movimentação registrada com sucesso.', [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    } catch (error) {
      console.log(error);
      Alert.alert('Erro', 'Não foi possível registrar a movimentação.');
    }
  };

  return (
    <View style={styles.page}>
      <View style={styles.fixedHeader}>
        <View style={styles.headerContent}>
          <HomeHeader />
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.title}>Movimentar estoque</Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>
            Movimentação de estoque
          </Text>

          <Text style={styles.infoDescription}>
            Registre entradas ou saídas do estoque de seus produtos para manter um controle preciso e atualizado.
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.formCard}>
          <View style={styles.row}>
            <Select
              label="Entrada ou saída"
              value={tipo}
              onChange={setTipo}
              options={[{ label: 'Entrada' }, { label: 'Saída' }]}
            />

            <View style={[styles.field, { marginRight: 0 }]}>
              <Text style={styles.label}>Data</Text>

              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.input}
                onPress={() => setShowDate(true)}
              >
                <Text style={styles.inputText}>
                  {data.toLocaleDateString('pt-BR')}
                </Text>

                <Ionicons
                  name="calendar-outline"
                  size={18}
                  color="#64748B"
                />
              </TouchableOpacity>

              {Platform.OS !== 'web' && showDate && (
                <DateTimePicker
                  value={data}
                  mode="date"
                  display="default"
                  onChange={(event, selectedDate) => {
                    setShowDate(false);
                    if (selectedDate) setData(selectedDate);
                  }}
                />
              )}
            </View>
          </View>

          <View style={styles.fieldFull}>
            <Text style={styles.label}>Nome do produto</Text>
            <TextInput
              style={[styles.input, styles.inputDisabled]}
              value={nome}
              editable={false}
            />
          </View>

          <View style={styles.row}>
            <View style={styles.field}>
              <Text style={styles.label}>Código</Text>
              <TextInput
                style={[styles.input, styles.inputDisabled]}
                value={codigo}
                editable={false}
              />
            </View>

            <View style={[styles.field, { marginRight: 0 }]}>
              <Text style={styles.label}>Marca</Text>
              <TextInput
                style={[styles.input, styles.inputDisabled]}
                value={marca}
                editable={false}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.field}>
              <Text style={styles.label}>Valor</Text>
              <TextInput
                style={[styles.input, styles.inputDisabled]}
                value={valorFormatado}
                editable={false}
              />
            </View>

            <Select
              label="Embalagem"
              value={embalagem}
              onChange={() => {}}
              options={[
                { label: 'Unidade' },
                { label: 'Caixa' },
                { label: 'Pacote' },
              ]}
            />

            <View style={[styles.field, { marginRight: 0 }]}>
              <Text style={styles.label}>Peso</Text>
              <TextInput
                style={styles.input}
                value={peso}
                onChangeText={() => {}}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.row}>
            <Select
              label="Classificação"
              value={classificacao}
              onChange={() => {}}
              options={[{ label: 'Produto' }]}
            />

            <Select
              label="Situação"
              value={situacao}
              onChange={setSituacao}
              options={[{ label: 'Ativo' }, { label: 'Inativo' }]}
            />
          </View>

          <View style={styles.row}>
            <View style={styles.field}>
              <Select
                label="Local"
                value={local}
                onChange={setLocal}
                options={locais.map((item) => ({
                  label: item.nome,
                }))}
              />
            </View>

            <View style={[styles.field, { marginRight: 0 }]}>
              <Text style={styles.label}>Estoque</Text>

              <TextInput
                style={styles.input}
                value={estoque}
                onChangeText={setEstoque}
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.fieldFull}>
            <Text style={styles.label}>Observação</Text>

            <TextInput
              style={styles.textArea}
              multiline
              value={obs}
              onChangeText={setObs}
            />
          </View>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.btnCancel}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.btnCancelText}>Cancelar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.btnOk} onPress={handleMovimentar}>
            <Ionicons name="swap-horizontal" size={18} color="#fff" />
            <Text style={styles.btnOkText}>Movimentar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default MovimentarEstoque;

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  page: { flex: 1, backgroundColor: '#FFFFFF' },
  fixedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
    backgroundColor: '#FFFFFF',
  },
  headerContent: {
    paddingHorizontal: 24,
    paddingTop: 42,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  titleContainer: {
    width: '100%',
    backgroundColor: '#00A2AD',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: 'bold',
  },
  container: {
    paddingTop: 200,
    paddingHorizontal: 10,
    paddingBottom: 30,
  },
  infoCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    padding: 18,
    marginTop: 6,
  },
  infoTitle: { fontSize: 15, fontWeight: 'bold', color: '#1D1D1D', marginBottom: 4 },
  infoDescription: { fontSize: 14, color: '#64748B', lineHeight: 21 },
  divider: {
    height: 1,
    width: '82%',
    alignSelf: 'center',
    backgroundColor: '#E2E8F0',
    marginTop: 12,
    marginBottom: 14,
  },
  formCard: { backgroundColor: '#fff', borderRadius: 18 },
  row: { flexDirection: 'row', marginBottom: 14 },
  field: { flex: 1, marginRight: 10 },
  fieldFull: { marginBottom: 14 },
  label: { fontSize: 13, fontWeight: '700', color: '#334155', marginBottom: 6 },
  input: {
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    fontSize: 14,
    color: '#1E293B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  inputText: { color: '#1E293B', fontSize: 14 },
  inputDisabled: {
    backgroundColor: '#E2E8F0',
    borderColor: '#CBD5E1',
  },
  selectInput: {
    height: 50,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  selectText: { color: '#1E293B', fontSize: 14 },
  selectPlaceholder: { color: '#94A3B8' },
  textArea: {
    minHeight: 110,
    backgroundColor: '#F8FAFC',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#DCE5F0',
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
    color: '#1E293B',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginTop: 26,
  },
  btnCancel: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#DCE5F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  btnCancelText: { color: '#475569', fontSize: 14, fontWeight: 'bold' },
  btnOk: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    backgroundColor: '#1976D2',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  btnOkText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15,23,42,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modal: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 18,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  option: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  optionText: { fontSize: 14, color: '#1E293B' },
});