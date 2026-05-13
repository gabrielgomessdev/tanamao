import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Modal,
  ScrollView,
  Platform,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';
import { Button } from 'react-native-paper';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

const Select = ({ label, value, options, onChange }) => {
  const [open, setOpen] = useState(false);

  return (
    <View style={[styles.field, { justifyContent: 'flex-end' }]}>
      <Text style={styles.label}>{label}</Text>

      <TouchableOpacity style={styles.input} onPress={() => setOpen(true)}>
        <Text style={{ color: value ? '#000' : '#777' }}>
          {value || 'Selecionar'}
        </Text>
      </TouchableOpacity>

      <Modal transparent visible={open} animationType="fade">
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPressOut={() => setOpen(false)}
        >
          <View style={styles.modal}>
            {options.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.option}
                onPress={() => {
                  onChange(item.label);
                  setOpen(false);
                }}
              >
                <Text>{item.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const MovimentarEstoque = ({ route, navigation }) => {
  const { produto } = route.params || {};

  const [tipo, setTipo] = useState('');
  const [data, setData] = useState(new Date());
  const [showDate, setShowDate] = useState(false);

  const [nome, setNome] = useState(produto?.nome || '');
  const [codigo, setCodigo] = useState(produto?.codigo || '');
  const [marca, setMarca] = useState('');
  const [valor, setValor] = useState(produto?.valor?.toString() || '');
  const [unidade, setUnidade] = useState('');
  const [peso, setPeso] = useState('');
  const [classificacao, setClassificacao] = useState('');
  const [situacao, setSituacao] = useState('');
  const [local, setLocal] = useState('');
  const [estoque, setEstoque] = useState(produto?.estoque?.toString() || '');
  const [obs, setObs] = useState('');

  const formatarMoeda = (valor) => {
    const numero = valor.replace(/\D/g, '');
    return (Number(numero) / 100).toLocaleString('pt-BR', {
      minimumFractionDigits: 2,
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <Header mostrarVoltar />
      <Titulo title="Movimentar estoque" />

      <ScrollView
        contentContainerStyle={[styles.container, { flexGrow: 1 }]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.subtitle}>
          Registre a movimentação do estoque:
        </Text>
      <View style={{ backgroundColor: '#f9f9f9', padding: 15, borderRadius: 10 }}>
        <View style={styles.row}>
          <Select
            label="Entrada ou Saída"
            value={tipo}
            onChange={setTipo}
            options={[{ label: 'Entrada' }, { label: 'Saída' }]}
          />

          <View style={[styles.field, { marginRight: 0 }]}>
            <Text style={styles.label}>Data</Text>

            <TouchableOpacity
              style={styles.input}
              onPress={() => setShowDate(true)}
            >
              <Text>{data.toLocaleDateString('pt-BR')}</Text>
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
          <TextInput style={styles.input} value={nome} onChangeText={setNome} />
        </View>

        <View style={styles.row}>
          <View style={styles.field}>
            <Text style={styles.label}>Código</Text>
            <TextInput
              style={styles.input}
              value={codigo}
              onChangeText={setCodigo}
              keyboardType="numeric"
            />
          </View>

          <View style={[styles.field, { marginRight: 0 }]}>
            <Text style={styles.label}>Marca</Text>
            <TextInput
              style={styles.input}
              value={marca}
              onChangeText={setMarca}
            />
          </View>
        </View>

        <View style={styles.row}>
          <View style={styles.field}>
            <Text style={styles.label}>Valor</Text>
            <TextInput
              style={styles.input}
              value={valor}
              onChangeText={(text) => setValor(formatarMoeda(text))}
              keyboardType="numeric"
            />
          </View>

          <Select
            label="Unidade"
            value={unidade}
            onChange={setUnidade}
            options={[
              { label: 'Unidade' },
              { label: 'Kg' },
              { label: 'Litro' },
            ]}
          />

          <View style={[styles.field, { marginRight: 0 }]}>
            <Text style={styles.label}>Peso</Text>
            <TextInput
              style={styles.input}
              value={peso}
              onChangeText={setPeso}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.row}>
          <Select
            label="Produto ou Serviço"
            value={classificacao}
            onChange={setClassificacao}
            options={[{ label: 'Produto' }, { label: 'Serviço' }]}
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
            <Text style={styles.label}>Local</Text>
            <TextInput
              style={styles.input}
              value={local}
              onChangeText={setLocal}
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
          <Button
            mode="contained"
            style={styles.btnCancel}
            contentStyle={{ height: 45 }}
            labelStyle={{ color: '#000', fontWeight: 'bold' }}
            onPress={() => navigation.goBack()}
          >
            Cancelar
          </Button>

          <Button
            mode="contained"
            style={styles.btnOk}
            contentStyle={{ height: 45 }}
            labelStyle={{ color: '#fff', fontWeight: 'bold' }}
          >
            Movimentar
          </Button>
        </View>
      </ScrollView>
    </View>
  );
};

export default MovimentarEstoque;

const styles = StyleSheet.create({
  container: {
    padding: 15,
    paddingBottom: 40,
  },

  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    paddingVertical: 15,
    padding: 35,
    paddingBottom: 35

  },

  row: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'center',
  },

  field: {
    flex: 1,
    marginRight: 10,
  },

  fieldFull: {
    marginBottom: 10,
  },

  label: {
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  input: {
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
    paddingHorizontal: 10,
    height: 45,
    justifyContent: 'center',
  },

  textArea: {
    backgroundColor: '#D9D9D9',
    borderRadius: 10,
    padding: 10,
    height: 100,
  },

  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 20,
  },

  btnCancel: {
    backgroundColor: '#ccc',
    width: '48%',
    borderRadius: 10,
  },

  btnOk: {
    backgroundColor: '#006fcc',
    width: '48%',
    borderRadius: 10,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modal: {
    backgroundColor: '#fff',
    borderRadius: 12,
    width: '80%',
    padding: 10,
  },

  option: {
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#eee',
  },
});