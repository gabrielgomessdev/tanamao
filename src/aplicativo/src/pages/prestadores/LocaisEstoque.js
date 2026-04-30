import React, { useState } from 'react';
import {
  StyleSheet,
  FlatList,
  View,
  Modal,
  TouchableWithoutFeedback,
} from 'react-native';
import { Text, IconButton, List, Button, TextInput } from 'react-native-paper';

import Titulo from '../../components/Titulo';
import Header from '../../components/Header';

const LocalEstoque = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [editando, setEditando] = useState(false);
  const [itemEditando, setItemEditando] = useState(null);

  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [observacao, setObservacao] = useState('');

  const [locais, setLocais] = useState([
    {
      id: 1,
      nome: 'Loja - Centro',
      estoque: 254,
      endereco: '',
      observacao: '',
    },
    { id: 2, nome: 'Online', estoque: 1145, endereco: '', observacao: '' },
    { id: 3, nome: 'CD - Contagem', estoque: 0, endereco: '', observacao: '' },
    { id: 4, nome: 'Não definido', estoque: 6, endereco: '', observacao: '' },
  ]);

  const handleEditar = (item) => {
    setNome(item.nome);
    setEndereco(item.endereco || '');
    setObservacao(item.observacao || '');

    setItemEditando(item);
    setEditando(true);
    setModalVisible(true);
  };

  const handleSalvar = () => {
    if (!nome) return;

    if (editando) {
      const atualizados = locais.map((l) =>
        l.id === itemEditando.id ? { ...l, nome, endereco, observacao } : l
      );

      setLocais(atualizados);
    } else {
      const novo = {
        id: Date.now(),
        nome,
        estoque: 0,
        endereco,
        observacao,
      };

      setLocais([novo, ...locais]);
    }

    setNome('');
    setEndereco('');
    setObservacao('');
    setEditando(false);
    setItemEditando(null);
    setModalVisible(false);
  };

  const handleDelete = (id) => {
    const filtrados = locais.filter((l) => l.id !== id);
    setLocais(filtrados);
  };

  const renderItem = ({ item }) => (
    <List.Item
      title={item.nome}
      titleStyle={{ color: '#000' }}
      description={
        'Produtos em estoque: ' + item.estoque.toLocaleString('pt-BR')
      }
      descriptionStyle={{ color: '#555' }}
      left={() => <IconButton icon="map-marker" color="#000" size={20} />}
      right={() => (
        <View style={{ flexDirection: 'row' }}>
          <IconButton
            icon="pencil"
            color="#000"
            size={20}
            onPress={() => handleEditar(item)}
          />

          {item.estoque === 0 && (
            <IconButton
              icon="delete"
              color="#000"
              size={20}
              onPress={() => handleDelete(item.id)}
            />
          )}
        </View>
      )}
    />
  );

  return (
    <View style={{ flex: 1 }}>
      <Header mostrarVoltar />
      <Titulo title="Locais de estoque" />
      <View style={styles.container}>
        <FlatList
          data={[...locais].sort((a, b) => b.estoque - a.estoque)}
          renderItem={renderItem}
          keyExtractor={(item) => item.id.toString()}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />

        <Button
          style={styles.add}
          icon="plus-circle"
          onPress={() => {
            setEditando(false);
            setItemEditando(null);
            setNome('');
            setEndereco('');
            setObservacao('');
            setModalVisible(true);
          }}
          mode="contained"
          buttonColor="#000"
          textColor="#fff">
          Adicionar
        </Button>

        <Modal
          visible={modalVisible}
          transparent
          animationType="fade"
          onRequestClose={() => setModalVisible(false)}>
          <TouchableWithoutFeedback onPress={() => setModalVisible(false)}>
            <View style={styles.overlay}>
              <TouchableWithoutFeedback>
                <View style={styles.modalContainer}>
                  <IconButton
                    icon="close"
                    size={26}
                    color="#000"
                    onPress={() => setModalVisible(false)}
                    style={styles.botaoFechar}
                  />

                  <Text style={styles.titulo}>
                    {editando ? 'Editar local' : 'Adicionar local'}
                  </Text>

                  <TextInput
                    label="Nome do estoque"
                    value={nome}
                    onChangeText={setNome}
                    mode="contained"
                    style={styles.input}
                    textColor="#000"
                    theme={{
                      colors: {
                        primary: '#000',
                        text: '#000',
                        placeholder: '#777',
                      },
                    }}
                  />

                  <TextInput
                    label="Endereço"
                    value={endereco}
                    onChangeText={setEndereco}
                    mode="contained"
                    style={styles.input}
                    textColor="#000"
                    theme={{
                      colors: {
                        primary: '#000',
                        text: '#000',
                        placeholder: '#777',
                      },
                    }}
                  />

                  <TextInput
                    label="Observação"
                    value={observacao}
                    onChangeText={setObservacao}
                    mode="contained"
                    multiline
                    numberOfLines={2}
                    style={styles.input}
                    textColor="#000"
                    theme={{
                      colors: {
                        primary: '#000',
                        text: '#000',
                        placeholder: '#777',
                      },
                    }}
                  />

                  <Button
                    mode="contained"
                    onPress={handleSalvar}
                    style={styles.botaoAdicionar}>
                    {editando ? 'Salvar alterações' : 'Adicionar'}
                  </Button>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </View>
    </View>
  );
};

export default LocalEstoque;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000',
  },

  separator: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 10,
  },

  add: {
    marginTop: 10,
    backgroundColor: '#ccc',
    borderRadius: 14,
    alignSelf: 'center',
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalContainer: {
    width: '90%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 12,
  },

  botaoFechar: {
    position: 'absolute',
    top: 0,
    right: 0,
  },

  input: {
    marginTop: 10,
    backgroundColor: '#eee',
  },

  botaoAdicionar: {
    backgroundColor: '#ccc',
    marginTop: 15,
    borderRadius: 10,
  },
});
